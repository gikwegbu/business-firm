import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        { id: '1', name: 'Alice Silence', email: 'alice@example.com', role: 'ENGINEER' },
        { id: '2', name: 'Bob Cart', email: 'bob@example.com', role: 'INTERN' },
        { id: '3', name: 'Charlie Bread', email: 'charlie@example.com', role: 'ADMIN' },
    ];

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if (role) {
            return this.users.filter(user => user.role === role);
        }
        return this.users;
    }

    findOne(id: string) {
        return this.users.find(user => user.id === id);
    }

    findInterns() {
        return this.users.filter(user => user.role === 'INTERN');
    }

    createUser(user: { name: string; email: string; role: 'INTERN' | 'ENGINEER' | 'ADMIN' }) {
        const usersByHighestId = [...this.users].sort((a, b) => parseInt(b.id) - parseInt(a.id));
        const newUser = { id: (usersByHighestId.length > 0 ? parseInt(usersByHighestId[0].id) + 1 : 1).toString(), ...user };
        this.users.push(newUser);
        return newUser;
    }

    updateUser(id: string, updatedUser: { name?: string; email?: string; role?: 'INTERN' | 'ENGINEER' | 'ADMIN' }) {
        /*
        const existingUser = this.findOne(id);
        if (existingUser) {
            Object.assign(existingUser, user);
            }
            return existingUser;
            */
           // Another option
        this.users = this.users.map(u => u.id === id ? { ...u, ...updatedUser } : u);
        return this.findOne(id);
    }

    deleteUser(id: string) {
        const index = this.users.findIndex(user => user.id === id);
        if (index !== -1) {
            this.users.splice(index, 1);
            return true;
        }
        return false;
    }
}
