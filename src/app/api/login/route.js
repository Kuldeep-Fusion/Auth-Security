import { connectDB } from "@/utils/db";
import user from "@/utils/models/user";
import { NextResponse } from "next/server";


const SECRET = process.env.JWT_SECRET;

export async function POST(req) {
        try {
            await connectDB();

          const [name, email] = await req.json();

          const User = await user.findOne({email});

        if(!User){
            return NextResponse.json({
                error: "user not found"
            })
        }

        const isMatch = bcrypt.compare(password, user.password);

         if(!isMatch){
            return NextResponse.json({
                error: "Wrong Password"
            })
        }

        const token = jwt.sign({id: user._id}, SECRET, {
            expireIn: "7d",
        })
        return Response.json({
             message: "Login successful",
            token,
        });  
        
        } catch (error) {
            return NextResponse.json({
                success: false,
                message: "failed to login"
            })
            
        }
}