// VoiceSettingsCard — parent opt-in for voice mode with a COPPA disclosure modal.
// Off by default. Turning on opens a dialog before anything is saved. Turning off
// saves immediately and clears consent. Mic/TTS UI is a later Sprint 4 PR.

'use client';

import { useState } from 'react';
import { auth } from '@/lib/firebase/config';
import { useChildStore } from '@/store/useChildStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import type { ApiResult, VoiceSettingsRequest, VoiceSettingsResponse } from '@/types';

const DISCLOSURE_BODY =
  "Voice input uses your browser's built-in speech recognition (provided by your browser, e.g. Google Chrome or Apple Safari). Audio is processed by your browser's provider and is not recorded or stored by Spark Tutor. No voice data reaches our servers.";

/** Posts an authenticated voice settings update and unwraps ApiResult. */
async function postVoiceSettings(body: VoiceSettingsRequest): Promise<VoiceSettingsResponse> {
  const token = await auth.currentUser?.getIdToken();
  if (token === undefined || token === '') {
    throw new Error('Please sign in again, then try that switch.');
  }

  let response: Response;
  try {
    response = await fetch('/api/settings/voice', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('We could not save your voice setting. Please try again.');
  }

  let result: ApiResult<VoiceSettingsResponse>;
  try {
    result = (await response.json()) as ApiResult<VoiceSettingsResponse>;
  } catch {
    throw new Error('We could not save your voice setting. Please try again.');
  }

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

/** Parent dashboard card: voice mode switch + COPPA disclosure before enabling. */
export function VoiceSettingsCard() {
  const voiceEnabled = useChildStore((s) => s.voiceEnabled);
  const setVoiceEnabled = useChildStore((s) => s.setVoiceEnabled);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Switch looks on while the disclosure is open; Cancel snaps it back off.
  const switchChecked = voiceEnabled || dialogOpen;

  /** Switch ON opens the disclosure first; Switch OFF saves immediately. */
  function handleSwitchChange(checked: boolean) {
    setError(null);

    if (checked) {
      setDialogOpen(true);
      return;
    }

    // Closing the pending dialog via the switch, or turning an enabled voice off.
    if (dialogOpen) {
      setDialogOpen(false);
      return;
    }

    void disableVoice();
  }

  /** Cancel closes the modal and reverts the switch to off. */
  function handleCancel() {
    setDialogOpen(false);
    setError(null);
  }

  /** Confirm saves consent + enabled, then updates the store. */
  async function handleEnable() {
    setIsSaving(true);
    setError(null);

    try {
      const data = await postVoiceSettings({
        voiceEnabled: true,
        consentTimestamp: new Date().toISOString(),
      });
      setVoiceEnabled(data.voiceEnabled);
      setDialogOpen(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSaving(false);
    }
  }

  /** Turn voice off right away — no modal, consent cleared on the server. */
  async function disableVoice() {
    setIsSaving(true);
    setError(null);

    try {
      const data = await postVoiceSettings({ voiceEnabled: false });
      setVoiceEnabled(data.voiceEnabled);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSaving(false);
    }
  }

  /** Closing the dialog without enabling must leave the switch off. */
  function handleDialogOpenChange(open: boolean) {
    if (!open && !voiceEnabled) {
      setDialogOpen(false);
      setError(null);
      return;
    }
    setDialogOpen(open);
  }

  const statusText = voiceEnabled ? 'Voice is on — tap the mic to speak' : 'Voice is off';

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Voice mode</CardTitle>
          <CardDescription className="text-base text-slate-600">
            Let your child speak instead of typing. Off until you opt in.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="voice-mode-switch" className="text-sm font-medium text-slate-800">
              Voice mode
            </label>
            <Switch
              id="voice-mode-switch"
              checked={switchChecked}
              disabled={isSaving}
              onCheckedChange={handleSwitchChange}
            />
          </div>
          <p className="text-sm text-slate-600">{statusText}</p>
          {error !== null && <p className="text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
        <DialogContent showCloseButton={false} className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>About voice mode</DialogTitle>
            <DialogDescription>{DISCLOSURE_BODY}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" disabled={isSaving} onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="button" disabled={isSaving} onClick={() => void handleEnable()}>
              Enable voice mode
            </Button>
          </DialogFooter>
          {error !== null && <p className="text-sm text-red-500">{error}</p>}
        </DialogContent>
      </Dialog>
    </>
  );
}
