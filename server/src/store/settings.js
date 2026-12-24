import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Setting from '../models/Setting.js';
import { isDBConnected } from '../config/db.js';

// Settings are saved in MongoDB when it is connected,
// otherwise in server/data/settings.json.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(__dirname, '../../data/settings.json');

async function readFile() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch {
    return {};
  }
}

export async function getSetting(key) {
  if (isDBConnected()) {
    const doc = await Setting.findOne({ key }).lean();
    return doc?.value ?? null;
  }
  const data = await readFile();
  return data[key] ?? null;
}

export async function setSetting(key, value) {
  if (isDBConnected()) {
    await Setting.findOneAndUpdate({ key }, { value }, { upsert: true });
    return;
  }
  const data = await readFile();
  data[key] = value;
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2));
}
