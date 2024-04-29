import { HttpException, HttpStatus } from '@nestjs/common';
import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { validateOrReject, ValidationSchema } from 'class-validator';


@Injectable()
export class classValidatorPipe implements PipeTransform {
    constructor(private schema){}

    async transform(value: any, metadata: ArgumentMetadata) {
        const data = new this.schema()
        Object.assign(data, value)
        async function validate(data) {
            try {
                await validateOrReject(data)
                return data;
            } catch (error) {
                throw new HttpException({success : false, error : error, status : HttpStatus.OK}, HttpStatus.OK)
            }
        }
        return await validate(data);
    }
}