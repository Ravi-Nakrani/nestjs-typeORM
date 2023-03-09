import { MigrationInterface, QueryRunner } from "typeorm"

export class alterIsActiveToVerified1678351369654 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "ALTER TABLE `user` RENAME COLUMN isActive TO verified"
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "ALTER TABLE `user` RENAME COLUMN verified TO isActive"
        )
    }

}
