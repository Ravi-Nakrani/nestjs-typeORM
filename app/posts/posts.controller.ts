import { Body, Controller, Get, HttpException, Param, Post, Query } from "@nestjs/common";
import { PostsService } from "./posts.service";

@Controller('posts')
export class PostsController {
    constructor(public readonly postsService: PostsService){}

    @Get('all')
    async getAllPosts() {
        return await this.postsService.getAllPosts();
    }

    @Get('all-by-userId')
    async getAllPostsByUserId(@Query("userId") userId : string){
        return await this.postsService.getAllPostsByUserId(userId)
    }

    @Post('create/:userId')
    async createPost(@Body() postsData, @Param('userId') userId){
        if (!userId) throw new HttpException({success : true, error : "Provide userId as param", status : 200},200);
        return await this.postsService.createPosts(postsData, userId)
    }
}