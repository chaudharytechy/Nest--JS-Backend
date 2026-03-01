import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type userDocument= user&Document

@Schema()

export class user{

@Prop({required:true})
email:string;

@Prop({required:true,minLength:5})
password:string;
}

export const UserSchema=SchemaFactory.createForClass(user)