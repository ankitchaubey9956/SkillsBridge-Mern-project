import jwt from "jsonwebtoken"
 async function authMiddleware(req,res,next) {
    const token = req.cookies?.token;
    if(!token){
        return res.status(404).send({success: false, message: "Token Not found"})
    }
    const userpayload = jwt.verify(token,process.env.JWT_SECRET);
    if(!userpayload){
        return res.send(400).send({ success: false, message:"invalid token"})


    }
    req.user = userpayload;
    next();
    
 }
 export default authMiddleware;