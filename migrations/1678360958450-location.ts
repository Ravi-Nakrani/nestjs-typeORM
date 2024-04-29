import { MigrationInterface, QueryRunner } from "typeorm"

export class location1678360958450 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "ALTER TABLE `user` ADD COLUMN location POINT"
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "ALTER TABLE `user` DROP COLUMN location"
        )
    }

}
