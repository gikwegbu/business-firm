import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

    // Dependency injection of UsersService
    constructor(private readonly userService: UsersService) { } 

    // Define your endpoints and methods here
    @Get()
    findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        return this.userService.findAll(role);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.userService.findOne(id);
    }

    @Get('interns')
    findInterns() {
        return this.userService.findInterns();
    }

    @Post()
    createUser(@Body() user: { name: string; email: string; role: 'INTERN' | 'ENGINEER' | 'ADMIN' }) {
        return this.userService.createUser(user);
    }

    @Patch(':id')
    updateUser(@Param('id') id: string, @Body() user: { name?: string; email?: string; role?: 'INTERN' | 'ENGINEER' | 'ADMIN' }) {
        return this.userService.updateUser(id, user);
    }

    @Delete(':id')
    deleteUser(@Param('id') id: string) {
        return this.userService.deleteUser(id);
    }

}

