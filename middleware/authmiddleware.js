import jwt from 'jsonwebtoken'
export const authentication = async (req,res,next)=>{
    try {
        const token = req.cookies.token;
        if(!token){
            res.json({
                mess:"token is not found"
            })
        }
        const decoded=jwt.verify(token,"secret123");
        console.log("Decoded",decoded);
        req.user=decoded;
        next();
    } catch (error) {
       res.status(401).json({ msg: error });
    }
}

export const authorization = (role)=>{
    console.log("authorization");
    return async (req,res,next)=>{
      if(req.user.role!==role){
     return res.json({
      mess:"can't access"
    })}
    next();
  }
}