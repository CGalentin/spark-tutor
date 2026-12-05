// POST /api/tts — ElevenLabs text-to-speech for mascot replies.
// Auth, parent voice opt-in, and rate limit run before the body is read.
// Voice IDs come from character constants — never from the client.
// ELEVENLABS_API_KEY stays server-side; the response is streamed audio/mpeg only.
//
// Request body: { text, characterId }
// Response:     audio/mpeg stream (or ApiResult JSON on error)

import { type NextRequest } from 'next/server';
import { getCharacterById } from '@/constants/characters';
import { adminDb, verifyAuthToken } from '@/lib/firebase/admin';
import { ttsRatelimit } from '@/lib/upstash/ratelimit';
import type { ApiResult, TtsRequest } from '@/types';

const MAX_TTS_CHARS = 500;
const ELEVENLABS_TTS_URL = 'https://api.elevenlabs.io/v1/text-to-speech';

/** Path: users/{parentUID}/settings/voice */
function voiceSettingsRef(parentUID: string) {
  return adminDb.collection('users').doc(parentUID).collection('settings').doc('voice');
}

/**
 * Strips HTML tags and common markdown symbols, then caps length.
 * Keeps spoken text plain so ElevenLabs does not read markup aloud.
 */
function sanitizeTtsText(raw: string): string {
  const withoutHtml = raw.replace(/<[^>]*>/g, ' ');
  const withoutMarkdown = withoutHtml.replace(/[*_~`#>|[\]()!\\]/g, ' ');
  const collapsed = withoutMarkdown.replace(/\s+/g, ' ').trim();
  return collapsed.slice(0, MAX_TTS_CHARS);
}

export async function POST(request: NextRequest): Promise<Response> {
  // ── 1. Verify Firebase Auth token (before body) ──────────────────────────
  let parentUID: string;
  try {
    parentUID = await verifyAuthToken(request.headers.get('Authorization'));
  } catch (err) {
    return Response.json(
      { success: false, error: (err as Error).message } satisfies ApiResult<never>,
      { status: 401 },
    );
  }

  // ── 2. Server-side voice opt-in — never trust client store alone ─────────
  try {
    const voiceSnap = await voiceSettingsRef(parentUID).get();
    const voiceEnabled = voiceSnap.exists && voiceSnap.data()?.voiceEnabled === true;
    if (!voiceEnabled) {
      return Response.json(
        {
          success: false,
          error: 'Voice mode is off. A parent must enable it in settings first.',
        } satisfies ApiResult<never>,
        { status: 403 },
      );
    }
  } catch {
    return Response.json(
      {
        success: false,
        error: 'Could not verify voice settings. Please try again.',
      } satisfies ApiResult<never>,
      { status: 500 },
    );
  }

  // ── 3. Rate limit — 60 requests per user per hour ────────────────────────
  if (ttsRatelimit !== null) {
    try {
      const { success } = await ttsRatelimit.limit(parentUID);
      if (!success) {
        return Response.json(
          {
            success: false,
            error: 'Too many voice requests. Please wait before trying again.',
          } satisfies ApiResult<never>,
          { status: 429 },
        );
      }
    } catch {
      // Upstash connection error — fail open so local/dev is not blocked.
    }
  }

  // ── 4. Parse and validate request body ───────────────────────────────────
  let body: TtsRequest;
  try {
    body = (await request.json()) as TtsRequest;
  } catch {
    return Response.json(
      { success: false, error: 'Request body must be valid JSON.' } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  const { text, characterId } = body;

  if (typeof text !== 'string' || text.trim().length === 0) {
    return Response.json(
      { success: false, error: 'text must be a non-empty string.' } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  if (typeof characterId !== 'string' || characterId.trim().length === 0) {
    return Response.json(
      {
        success: false,
        error: 'characterId must be a non-empty string.',
      } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  const character = getCharacterById(characterId.trim());
  if (!character) {
    return Response.json(
      { success: false, error: 'Unknown character.' } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  const voiceId = character.elevenlabsVoiceId;
  if (!voiceId) {
    return Response.json(
      {
        success: false,
        error: 'This character does not have a voice assigned yet.',
      } satisfies ApiResult<never>,
      { status: 500 },
    );
  }

  const sanitizedText = sanitizeTtsText(text);
  if (sanitizedText.length === 0) {
    return Response.json(
      {
        success: false,
        error: 'text had no speakable content after cleaning.',
      } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (apiKey === undefined || apiKey === '') {
    return Response.json(
      {
        success: false,
        error: 'Voice is not configured on the server yet.',
      } satisfies ApiResult<never>,
      { status: 500 },
    );
  }

  // ── 5. Call ElevenLabs and stream audio/mpeg back ────────────────────────
  let elevenResponse: Response;
  try {
    elevenResponse = await fetch(`${ELEVENLABS_TTS_URL}/${voiceId}/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify({
        text: sanitizedText,
        model_id: 'eleven_multilingual_v2',
      }),
    });
  } catch {
    return Response.json(
      {
        success: false,
        error: 'Could not reach the voice service. Please try again.',
      } satisfies ApiResult<never>,
      { status: 502 },
    );
  }

  if (!elevenResponse.ok || elevenResponse.body === null) {
    return Response.json(
      {
        success: false,
        error: 'Voice service could not create audio. Please try again.',
      } satisfies ApiResult<never>,
      { status: 502 },
    );
  }

  // Forward the audio stream only — never echo the API key or ElevenLabs error body.
  return new Response(elevenResponse.body, {
    status: 200,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'no-store',
    },
  });
}
