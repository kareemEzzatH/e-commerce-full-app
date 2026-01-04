import { z } from "zod";

const signInSchema=z.object({

    email:z.string().email({message:"Email is required"}),
    password:z.string().min(6,{message:"Password must be at least 6 characters"})
})
type TSignInForm=z.infer<typeof signInSchema>
export {signInSchema,type TSignInForm}
