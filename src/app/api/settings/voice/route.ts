// POST /api/settings/voice — Parent toggles voice mode with COPPA consent.
// Auth and rate limit run before the body is read. Enabling requires consentTimestamp
// so the disclosure modal must have been shown. Writes use the Admin SDK.
//
// Request body: { voiceEnabled, consentTimestamp? }
// Response:     { success: true, data: { voiceEnabled } }

import { type NextRequest } from 'next/server';
import { Timestamp as AdminTimestamp } from 'firebase-admin/firestore';
import { adminDb, verifyAuthToken } from '@/lib/firebase/admin';
import { voiceSettingsRatelimit } from '@/lib/upstash/ratelimit';
import type { ApiResult, VoiceSettingsRequest, VoiceSettingsResponse } from '@/types';

/** Path: users/{parentUID}/settings/voice */
function voiceSettingsRef(parentUID: string) {
  return adminDb.collection('users').doc(parentUID).collection('settings').doc('voice');
}

export async function POST(request: NextRequest): Promise<Response> {
  // ── 1. Verify Firebase Auth token ────────────────────────────────────────
  let parentUID: string;
  try {
    parentUID = await verifyAuthToken(request.headers.get('Authorization'));
  } catch (err) {
    return Response.json(
      { success: false, error: (err as Error).message } satisfies ApiResult<never>,
      { status: 401 },
    );
  }

  // ── 2. Rate limit — 20 requests per user per hour ────────────────────────
  if (voiceSettingsRatelimit !== null) {
    try {
      const { success } = await voiceSettingsRatelimit.limit(parentUID);
      if (!success) {
        return Response.json(
          {
            success: false,
            error: 'Too many voice setting changes. Please wait before trying again.',
          } satisfies ApiResult<never>,
          { status: 429 },
        );
      }
    } catch {
      // Upstash connection error — fail open so local/dev is not blocked.
    }
  }

  // ── 3. Parse and validate request body ───────────────────────────────────
  let body: VoiceSettingsRequest;
  try {
    body = (await request.json()) as VoiceSettingsRequest;
  } catch {
    return Response.json(
      { success: false, error: 'Request body must be valid JSON.' } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  const { voiceEnabled, consentTimestamp } = body;

  if (typeof voiceEnabled !== 'boolean') {
    return Response.json(
      {
        success: false,
        error: 'voiceEnabled must be true or false.',
      } satisfies ApiResult<never>,
      { status: 400 },
    );
  }

  // Enabling requires proof the COPPA disclosure modal was confirmed.
  if (voiceEnabled) {
    if (typeof consentTimestamp !== 'string' || consentTimestamp.trim().length === 0) {
      return Response.json(
        {
          success: false,
          error: 'consentTimestamp is required when enabling voice mode.',
        } satisfies ApiResult<never>,
        { status: 400 },
      );
    }

    const consentMillis = Date.parse(consentTimestamp);
    if (Number.isNaN(consentMillis)) {
      return Response.json(
        {
          success: false,
          error: 'consentTimestamp must be a valid date string.',
        } satisfies ApiResult<never>,
        { status: 400 },
      );
    }

    try {
      await voiceSettingsRef(parentUID).set(
        {
          voiceEnabled: true,
          voiceConsentAt: AdminTimestamp.fromMillis(consentMillis),
        },
        { merge: true },
      );
    } catch {
      return Response.json(
        { success: false, error: 'Failed to save voice settings.' } satisfies ApiResult<never>,
        { status: 500 },
      );
    }
  } else {
    // Turning off clears consent so a later enable must show the modal again.
    try {
      await voiceSettingsRef(parentUID).set(
        {
          voiceEnabled: false,
          voiceConsentAt: null,
        },
        { merge: true },
      );
    } catch {
      return Response.json(
        { success: false, error: 'Failed to save voice settings.' } satisfies ApiResult<never>,
        { status: 500 },
      );
    }
  }

  const responseData: VoiceSettingsResponse = { voiceEnabled };

  return Response.json({
    success: true,
    data: responseData,
  } satisfies ApiResult<VoiceSettingsResponse>);
}
