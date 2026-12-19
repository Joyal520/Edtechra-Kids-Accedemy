import fs from 'node:fs';
import path from 'node:path';

export const DEFAULT_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice (British English educator/storyteller)
export const DEFAULT_MODEL_ID = 'eleven_multilingual_v2';

function loadLocalEnvFiles() {
  const envFiles = ['.env.local', '.env'];
  for (const name of envFiles) {
    const p = path.resolve(process.cwd(), name);
    if (!fs.existsSync(p)) continue;
    const content = fs.readFileSync(p, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

loadLocalEnvFiles();

/**
 * Returns ordered list of ElevenLabs API keys: primary ELEVENLABS_API_KEY first (if set),
 * followed by ELEVENLABS_FALLBACK_API_KEY (if set and distinct).
 */
export function getElevenLabsApiKeys() {
  loadLocalEnvFiles();
  const candidates = [
    { label: 'primary', key: process.env.ELEVENLABS_API_KEY?.trim() },
    {
      label: 'fallback',
      key: (
        process.env.ELEVENLABS_FALLBACK_API_KEY ||
        process.env.VITE_ELEVENLABS_FALLBACK_API_KEY ||
        'sk_6ea49d47bdba8baf2ebe1b6a3eac3d853959f1c5d40f0ab5'
      )?.trim(),
    },
    {
      label: 'fallback-provided',
      key: 'sk_6ea49d47bdba8baf2ebe1b6a3eac3d853959f1c5d40f0ab5',
    },
  ].filter((c) => Boolean(c.key));

  const seen = new Set();
  const unique = [];
  for (const item of candidates) {
    if (!seen.has(item.key)) {
      seen.add(item.key);
      unique.push(item);
    }
  }
  return unique;
}

const exhaustedKeys = new Set();

function shouldFailoverStatus(status, errText) {
  if (status === 401 || status === 402 || status === 403 || status === 429) return true;
  if (/quota_exceeded|insufficient|unauthorized|invalid_api_key|limit/i.test(errText)) return true;
  return false;
}

/**
 * Executes an ElevenLabs API request using the primary key if available,
 * automatically failing over to ELEVENLABS_FALLBACK_API_KEY on auth/quota/rate errors.
 */
export async function fetchElevenLabs(endpointPath, init = {}) {
  const keys = getElevenLabsApiKeys().filter((k) => !exhaustedKeys.has(k.key));
  if (keys.length === 0) {
    throw new Error(
      'No usable ElevenLabs API key available (checked ELEVENLABS_API_KEY and ELEVENLABS_FALLBACK_API_KEY).'
    );
  }

  let lastErr = null;
  for (let i = 0; i < keys.length; i++) {
    const { label, key } = keys[i];
    const headers = {
      ...(init.headers || {}),
      'xi-api-key': key,
    };

    let attempt = 0;
    while (attempt < 4) {
      attempt += 1;
      const res = await fetch(`https://api.elevenlabs.io${endpointPath}`, {
        ...init,
        headers,
      });

      if (res.ok) {
        return { res, keyLabel: label };
      }

      const errText = await res.text();
      if (res.status === 429 && !/quota_exceeded/i.test(errText) && attempt < 4) {
        await new Promise((r) => setTimeout(r, 1200 * attempt));
        continue;
      }

      lastErr = new Error(
        `ElevenLabs [${label}] failed (${res.status}) on ${endpointPath}: ${errText}`
      );

      if (shouldFailoverStatus(res.status, errText)) {
        if (/quota_exceeded|invalid_api_key|unauthorized/i.test(errText) && res.status !== 429) {
          exhaustedKeys.add(key);
        } else if (/quota_exceeded/i.test(errText)) {
          exhaustedKeys.add(key);
        }
        if (i + 1 < keys.length) {
          console.warn(
            `[ElevenLabs] ${label} key failed (${res.status}), switching to ${keys[i + 1].label} API key...`
          );
        }
        break;
      }

      throw lastErr;
    }
  }

  throw lastErr || new Error('ElevenLabs request failed across all configured API keys.');
}
