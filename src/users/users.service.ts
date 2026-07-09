import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schema/user.schema';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

    getUsers() {
        return this.userModel.find();
    }

    getUserById(id: string) {
        const user = this.userModel.findById(id);
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }

    createUser(userData: CreateUserDto) {
        const newUser = this.userModel.create(userData);
        return newUser;
    }

    updateUser(id: string, userData: UpdateUserDto) {
        const user = this.userModel.findByIdAndUpdate(id, userData, { new: true });
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }

    deleteUser(id: string) {
        const user = this.userModel.findByIdAndDelete(id);
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
}
