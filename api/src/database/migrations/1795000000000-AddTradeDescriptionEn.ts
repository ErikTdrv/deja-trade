import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTradeDescriptionEn1795000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE trades ADD COLUMN description_en text NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE trades DROP COLUMN description_en`);
  }
}
