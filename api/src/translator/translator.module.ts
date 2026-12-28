import { Module } from '@nestjs/common';
import { OpenAITranslator } from './openai-translator';
import { Translator } from './translator';

@Module({
  imports: [],
  providers: [
    {
      provide: Translator,
      useClass: OpenAITranslator,
    },
  ],
  exports: [Translator],
})
export class TranslatorModule {}
