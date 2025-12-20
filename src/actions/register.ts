'use server'

import * as z from "zod";
import bcrypt from 'bcryptjs';
import {codeEnum, ResponseObject, statusEnum} from "../../types/general/response";
import {UserRegistration, UserRegistrationType} from "@/validation/UserSchema";
import {db, users} from "@/schema/users";
import {eq} from "drizzle-orm";

export async function registerUser(formData: FormData): Promise<ResponseObject> {
    try{
        const validated: UserRegistrationType = UserRegistration.parse(
            Object.fromEntries(formData.entries())
        );

        const existingUser = await db
            .select({
                id: users.id
            })
            .from(users)
            .where(eq(users.email, validated.email))
            .limit(1);

        if(existingUser.length > 0) {
            throw new Error('User with this email already exists.');
        }

        const salt: string = await bcrypt.genSalt(10);
        const hashedPassword: string = await bcrypt.hash(validated.password, salt);

        await db.insert(users).values({
            name: validated.name,
            email: validated.email,
            password: hashedPassword,
            image: validated.image ?? null,
            emailVerified: null
        });

        return {
            message: 'User created successfully',
            status: statusEnum.OK,
            code: codeEnum.SUCCESSFUL_TRANSACTION,
        }

    }catch(error) {
        const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
        const errorObject: ResponseObject = {
            message: errorMessage,
            status: statusEnum.INTERNAL_SERVER_ERROR,
            code: codeEnum.INTERNAL_ERROR
        }

        if(error instanceof z.ZodError){
            errorObject.message = error.issues[0].message + ' in the following field: ' + error.issues[0].path.join('->');
            errorObject.code = error.issues[0].code;
            errorObject.status = 400;

            throw JSON.stringify(errorObject);
        }

        throw JSON.stringify(errorObject);
    }
}