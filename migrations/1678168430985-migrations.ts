import { MigrationInterface, QueryRunner } from "typeorm"

export class migrations1678168430985 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        try {
            await queryRunner.query(
                'ALTER TABLE `user` RENAME COLUMN count TO total'
            )
        } catch (error) {
            console.log(error)
        }
        
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            'ALTER TABLE `user` RENAME COLUMN total TO count'
        )
    }

}