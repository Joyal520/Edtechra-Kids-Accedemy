import fs from 'node:fs/promises';
import path from 'node:path';
import { DEFAULT_VOICE_ID, fetchElevenLabs } from './elevenlabs-client.mjs';

const OUT_DIR = path.resolve(process.cwd(), 'scripts/audio/elevenlabs-phoneme-test');

const TEST_PHONEMES = [
  // Short vowels
  { id: 'a-short', category: 'short-vowel', ipa: 'æ', textPrompt: 'a...', ipaText: '<phoneme alphabet="ipa" ph="æ">a</phoneme>', existingFile: 'a-pure.mp3' },
  { id: 'e-short', category: 'short-vowel', ipa: 'e', textPrompt: 'eh', ipaText: '<phoneme alphabet="ipa" ph="e">e</phoneme>', existingFile: 'e-pure.mp3' },
  { id: 'i-short', category: 'short-vowel', ipa: 'ɪ', textPrompt: 'ih', ipaText: '<phoneme alphabet="ipa" ph="ɪ">i</phoneme>', existingFile: 'i-pure.mp3' },
  { id: 'o-short', category: 'short-vowel', ipa: 'ɒ', textPrompt: 'aw', ipaText: '<phoneme alphabet="ipa" ph="ɒ">o</phoneme>', existingFile: 'o-pure.mp3' },
  { id: 'u-short', category: 'short-vowel', ipa: 'ʌ', textPrompt: 'uh', ipaText: '<phoneme alphabet="ipa" ph="ʌ">u</phoneme>', existingFile: 'u-pure.mp3' },

  // Long vowels
  { id: 'ee', category: 'long-vowel', ipa: 'iː', textPrompt: 'eee', ipaText: '<phoneme alphabet="ipa" ph="iː">ee</phoneme>', existingFile: 'ee-pure.mp3' },
  { id: 'ar', category: 'long-vowel', ipa: 'ɑː', textPrompt: 'ahh', ipaText: '<phoneme alphabet="ipa" ph="ɑː">ar</phoneme>', existingFile: 'ar-pure.mp3' },
  { id: 'or', category: 'long-vowel', ipa: 'ɔː', textPrompt: 'aww', ipaText: '<phoneme alphabet="ipa" ph="ɔː">or</phoneme>', existingFile: 'or-pure.mp3' },
  { id: 'oo-long', category: 'long-vowel', ipa: 'uː', textPrompt: 'ooo', ipaText: '<phoneme alphabet="ipa" ph="uː">oo</phoneme>', existingFile: 'oo-pure.mp3' },

  // Continuant consonants
  { id: 's', category: 'continuant', ipa: 's', textPrompt: 'ssss', ipaText: '<phoneme alphabet="ipa" ph="sː">s</phoneme>', existingFile: 's-pure.mp3' },
  { id: 'm', category: 'continuant', ipa: 'm', textPrompt: 'mmmm', ipaText: '<phoneme alphabet="ipa" ph="mː">m</phoneme>', existingFile: 'm-pure.mp3' },
  { id: 'f', category: 'continuant', ipa: 'f', textPrompt: 'ffff', ipaText: '<phoneme alphabet="ipa" ph="fː">f</phoneme>', existingFile: 'f-pure.mp3' },
  { id: 'n', category: 'continuant', ipa: 'n', textPrompt: 'nnnn', ipaText: '<phoneme alphabet="ipa" ph="nː">n</phoneme>', existingFile: 'n-pure.mp3' },
  { id: 'r', category: 'continuant', ipa: 'r', textPrompt: 'rrrr', ipaText: '<phoneme alphabet="ipa" ph="ɹː">r</phoneme>', existingFile: 'r-pure.mp3' },

  // Difficult stop consonants
  { id: 'p', category: 'stop', ipa: 'p', textPrompt: 'p', ipaText: '<phoneme alphabet="ipa" ph="p">p</phoneme>', existingFile: 'p-pure.mp3' },
  { id: 't', category: 'stop', ipa: 't', textPrompt: 't', ipaText: '<phoneme alphabet="ipa" ph="t">t</phoneme>', existingFile: 't-pure.mp3' },
  { id: 'k', category: 'stop', ipa: 'k', textPrompt: 'k', ipaText: '<phoneme alphabet="ipa" ph="k">k</phoneme>', existingFile: 'k-pure.mp3' },
  { id: 'b', category: 'stop', ipa: 'b', textPrompt: 'b', ipaText: '<phoneme alphabet="ipa" ph="b">b</phoneme>', existingFile: 'b-pure.mp3' },
  { id: 'd', category: 'stop', ipa: 'd', textPrompt: 'd', ipaText: '<phoneme alphabet="ipa" ph="d">d</phoneme>', existingFile: 'd-pure.mp3' },
  { id: 'g', category: 'stop', ipa: 'ɡ', textPrompt: 'g', ipaText: '<phoneme alphabet="ipa" ph="ɡ">g</phoneme>', existingFile: 'g-pure.mp3' },

  // Digraphs
  { id: 'sh', category: 'digraph', ipa: 'ʃ', textPrompt: 'shhh', ipaText: '<phoneme alphabet="ipa" ph="ʃː">sh</phoneme>', existingFile: 'sh-pure.mp3' },
  { id: 'ch', category: 'digraph', ipa: 'tʃ', textPrompt: 'ch', ipaText: '<phoneme alphabet="ipa" ph="tʃ">ch</phoneme>', existingFile: 'ch-pure.mp3' },
  { id: 'th-unvoiced', category: 'digraph', ipa: 'θ', textPrompt: 'thhh', ipaText: '<phoneme alphabet="ipa" ph="θː">th</phoneme>', existingFile: 'th-pure.mp3' },
  { id: 'th-voiced', category: 'digraph', ipa: 'ð', textPrompt: 'thh', ipaText: '<phoneme alphabet="ipa" ph="ðː">th</phoneme>', existingFile: 'th-pure.mp3' },
  { id: 'ng', category: 'digraph', ipa: 'ŋ', textPrompt: 'nggg', ipaText: '<phoneme alphabet="ipa" ph="ŋː">ng</phoneme>', existingFile: 'ng-pure.mp3' },
];

async function synth(text, modelId, outPath) {
  const { res, keyLabel } = await fetchElevenLabs(`/v1/text-to-speech/${DEFAULT_VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: {
        stability: 0.85,
        similarity_boost: 0.80,
        style: 0.05,
        use_speaker_boost: true,
        speed: 0.85,
      },
    }),
  });
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(outPath, buf);
  return { bytes: buf.length, keyLabel };
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const results = [];

  // Probe SSML IPA tag support once on /s/ and /p/ with eleven_flash_v2 / eleven_turbo_v2
  let ipaModel = null;
  for (const candidateModel of ['eleven_flash_v2', 'eleven_turbo_v2']) {
    try {
      const probePath = path.join(OUT_DIR, `_probe_${candidateModel}.mp3`);
      const r = await synth('<phoneme alphabet="ipa" ph="p">p</phoneme>', candidateModel, probePath);
      console.log(`SSML IPA probe succeeded with ${candidateModel} (${r.bytes} bytes)`);
      ipaModel = candidateModel;
      break;
    } catch (err) {
      console.warn(`SSML IPA probe failed on ${candidateModel}: ${String(err).slice(0, 140)}`);
    }
  }

  for (const item of TEST_PHONEMES) {
    const ml2Path = path.join(OUT_DIR, `${item.id}__ml2.mp3`);
    const r1 = await synth(item.textPrompt, 'eleven_multilingual_v2', ml2Path);
    let ipaPath = null;
    let r2 = null;
    if (ipaModel) {
      ipaPath = path.join(OUT_DIR, `${item.id}__ipa.mp3`);
      try {
        r2 = await synth(item.ipaText, ipaModel, ipaPath);
      } catch (err) {
        console.warn(`IPA synth failed for ${item.id}: ${String(err).slice(0, 120)}`);
        ipaPath = null;
      }
    }
    results.push({
      ...item,
      ml2Path,
      ml2Bytes: r1.bytes,
      ipaModel,
      ipaPath,
      ipaBytes: r2?.bytes ?? null,
    });
    console.log(
      `[TestBatch] ${item.category.padEnd(11)} ${item.id.padEnd(12)} ml2=${r1.bytes}B` +
        (r2 ? ` ipa(${ipaModel})=${r2.bytes}B` : '')
    );
  }

  await fs.writeFile(
    path.join(OUT_DIR, 'test-batch-manifest.json'),
    JSON.stringify({ ipaModel, items: results }, null, 2),
    'utf8'
  );
  console.log(`Generated ${results.length} test phonemes in ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
