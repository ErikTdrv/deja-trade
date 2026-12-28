import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { zodTextFormat } from 'openai/helpers/zod';
import { z } from 'zod';
import { TranslateTradeProperty, Translator } from './translator';

const TranslationsSchema = z.object({
  translations: z.array(
    z.object({
      id: z.string(),
      description: z.string(),
    }),
  ),
});

const DATA_LIMIT_COUNT = 10;

const INSTRUCTIONS =
  'You receive a JSON array of trading journal entries, each with an id and a description. ' +
  'Translate every description to English. If it is already English, return it unchanged. ' +
  'Keep trading terms and abbreviations (e.g. FVG, BOS, R) as they are. ' +
  'Return exactly one item per input, with the same id.';

@Injectable()
export class OpenAITranslator implements Translator {
  readonly model = 'gpt-5.4-mini';
  private client = new OpenAI();

  async bulkTranslate(
    data: TranslateTradeProperty[],
  ): Promise<TranslateTradeProperty[]> {
    const results: TranslateTradeProperty[] = [];

    for (let i = 0; i < data.length; i += DATA_LIMIT_COUNT) {
      const chunk = data.slice(i, i + DATA_LIMIT_COUNT);
      const response = await this.client.responses.parse({
        model: this.model,
        temperature: 0,
        instructions: INSTRUCTIONS,
        input: JSON.stringify(chunk),
        text: { format: zodTextFormat(TranslationsSchema, 'translations') },
      });

      const translations = response.output_parsed?.translations;
      if (!translations) {
        throw new Error('Translator returned no parsed output');
      }
      results.push(...translations);
    }

    const returnedIds = new Set(results.map((r) => r.id));
    const missing = data.filter((d) => !returnedIds.has(d.id));
    if (missing.length || results.length !== data.length) {
      throw new Error(
        `Translator mismatch: missing ids [${missing.map((m) => m.id).join(', ')}]`,
      );
    }

    return results;
  }
}
