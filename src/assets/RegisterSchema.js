import { zodResolver } from "@hookform/resolvers/zod/src/zod.js";
import * as zod from "zod";


export const schema = zod.object({
    name: zod.string().nonempty("name is required").min(3,{message:"min length must be at least 3"}),
    email:zod.string().nonempty("email is required").regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, {message:"invalid email address"}),
    // password:zod.string().nonempty("password is required").min(6,{message:"password must be at least 6 characters"}).regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/, {message:"password must contain at least one letter and one number"}),
    password:zod.string().nonempty("password is required").min(6,{message:"password must be at least 6 characters"}),
    rePassword:zod.string().nonempty("rePassword is required"),
    dateOfBirth:zod.coerce.date("date of birth is required").refine((value)=>{
      const dateUser = value.getFullYear();
      const currentYear = new Date().getFullYear();
      return currentYear - dateUser >= 18
    },{message:"you must be at least 18 years old"}),
    gender:zod.string().nonempty("gender is required")
  }).refine((value)=>{
    return value.password === value.rePassword
    ,{path:["rePassword"],message:"passwords don't match"}
  })