const users = new Map();

function rateLimiter({ maximumRequests = 50, windowMs = 60_000 } = {}) {

  setInterval(() => {
    
    const now = Date.now();
    const threshold = now - windowMs;
    //
    for(const [userId,userRequestTimes] of users){
      const filterRequestimes  = userRequestTimes.filter((time)=>  time >= threshold);

      if(filterRequestimes.length ===0){
        users.delete(userId);
      }
      if(filterRequestimes.length > 0){
        users.set(userId,filterRequestimes);
      }
    }
  }, windowMs);
  //here i'll implemnt the rate limiter req function
  return (req,res,next)=>{

    const userId = req.user?.id ?? req.id ?? req.get('X-User-ID') ?? req.ip;
    console.log("userId",userId);

    if(!userId){
      return res.status(400).json({message:"User id not found"});
    }

    const now = Date.now();

    const requestime_array = (users.get(userId) || []).filter((time)=> time > now - windowMs);
    ////
    if(requestime_array.length >= maximumRequests){
      return res.status(429).json({message:"Too many requests,please try again later"});
    }
    requestime_array.push(now);
    users.set(userId,requestime_array);
    next();
  }
}

module.exports = rateLimiter;
