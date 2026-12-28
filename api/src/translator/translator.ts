export type TranslateTradeProperty = { id: string; description: string };

export abstract class Translator {
  abstract readonly model: string;
  abstract bulkTranslate(
    data: TranslateTradeProperty[],
  ): Promise<TranslateTradeProperty[]>;
}
