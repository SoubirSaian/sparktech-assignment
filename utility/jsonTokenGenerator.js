import jwt from "jsonwebtoken";

export default function jsonWebTokenGenerate(userId){
      const token =  jwt.sign({id: userId},process.env.JWT_SECRET,{
         expiresIn: "24hr"
      });

      return token;
}