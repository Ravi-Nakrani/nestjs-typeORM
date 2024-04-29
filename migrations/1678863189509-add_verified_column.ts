import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class addVerifiedColumn1678863189509 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn('user', new TableColumn({
            name : 'verified',
            type : 'BOOL',
            default : false,
        }))
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn('user', 'verified')
    }

}
