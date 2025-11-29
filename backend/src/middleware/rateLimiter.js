import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    //done by user
    try{
        const {success} = await ratelimit.limit("my-rate-limit");
        if(!success){
            return res.status(429).json({message: "Too many requests, Please try again after some time."});
        }
        next();
    }catch(err){
        console.log(err);
        next(err);
    }
    
}

export default rateLimiter;