import { MigrationInterface, QueryRunner } from "typeorm"

export class insertLocation1678363827705 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "UPDATE `user` SET location=POINT(74.5678,87.6458) WHERE id = 7"
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
