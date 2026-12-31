import { NestFactory } from '@nestjs/core';
import { loadEnvFiles } from '../src/config/env';
import { Translator } from '../src/translator/translator';
import { TranslatorModule } from '../src/translator/translator.module';

async function main() {
  loadEnvFiles();
  console.log(process.argv[0], process.argv[1])
  const text =
    process.argv[2] ?? 'Взех ликвидността под Азия, BOS на M5, вход от FVG.';

  const app = await NestFactory.createApplicationContext(TranslatorModule);
  const translator = app.get(Translator);
  console.log(await translator.bulkTranslate([{ id: '1', description: text }]));
  await app.close();
}

void main();
