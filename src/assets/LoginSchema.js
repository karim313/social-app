import { zodResolver } from "@hookform/resolvers/zod/src/zod.js";
import * as zod from "zod";

export const schema = zod.object({
    email:zod.string().nonempty("email is required").regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, {message:"invalid email address"}),
    password:zod.string().nonempty("password is required",
    "Password must include uppercase, lowercase, number, and special character").min(6,{message:"password must be at least 6 characters"}),
})