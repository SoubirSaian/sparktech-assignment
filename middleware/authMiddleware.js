import  Jwt  from "jsonwebtoken";

export default async function authMiddleware(req,res,next){
        try {
            //retrive token from req.header
            const token = req.headers["authorization"].split(" ")[1];
            //then decoded token with secret key
            await Jwt.verify(token, process.env.JWT_SECRET, (err,decode) => {
                if(err){
                   return res.status(500).send({
                        success: false,
                        message: 'Not valid token',
                        
                    });
                } else {
                    req.body.id = decode.id
                    next();
                }
            });
            //call next() means pass it to next
            
        } catch (error) {
            console.log(error);
            
            res.status(500).send({
                success: false,
                message: 'Provide Auth token',
                error
            });

        }
}