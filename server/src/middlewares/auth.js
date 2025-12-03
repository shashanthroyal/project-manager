import jwt from 'jsonwebtoken';

const authMiddleware = (req , res, next) => {
     const auth = req.headers.authorization;

     if (!auth) {
       return res.status(401).json({ message: "Authorization header missing" });
     }
  
     const token = auth.split(" ")[1];
  
     try {
       const decoded = jwt.verify(token, process.env.JWT_SECRET);
       req.user = decoded; 
       next();
     } catch (err) {
       return res.status(401).json({ message: "Invalid or expired token" });
     }
}

export default authMiddleware;
