export abstract class EmbeddingProvider {
  abstract readonly model: string;
  abstract bulkEmbed(data: string[]): Promise<number[][]>;
}
