'use client';

/**
 * Safe client-side bridge to the local PC Media Bridge (`bridge/server.js`).
 *
 * The bridge only exists on the developer's machine: on Vercel or mobile it
 * is unreachable, so every call fails silently and returns `false`. It must
 * never throw or block the UI — the session keeps working without it.
 */

const BRIDGE_URL = 'http://localhost:3001/toggle-media';
const TIMEOUT_MS = 800;

/**
 * Ask the local bridge to toggle Windows Media Play/Pause.
 *
 * @returns `true` when the bridge confirmed the toggle, `false` whenever the
 *          bridge is missing, offline, or the request fails/times out.
 */
export async function toggleMediaPlayback(): Promise<boolean> {
  try {
    const response = await fetch(BRIDGE_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok;
  } catch {
    // Unreachable bridge (Vercel, mobile, bridge not running): fail silently.
    return false;
  }
}