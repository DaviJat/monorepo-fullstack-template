import { MigrationInterface, QueryRunner } from 'typeorm'

export class CreateItems1797984000000 implements MigrationInterface {
  name = 'CreateItems1797984000000'

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "items" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" character varying NOT NULL,
        "description" text,
        "createdAt" timestamptz NOT NULL DEFAULT now()
      )
    `)
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE "items"')
  }
}
