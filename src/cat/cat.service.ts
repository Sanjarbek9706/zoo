import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string {
        return "MYEOV";
    }

    public introduce(): string {
        return "My name is Tommy!";
    }
}


