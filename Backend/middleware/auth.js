import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
/*     const token = req.header('Authorization');
    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }
    try {
        const decoded = jwt.verify(token, process.env.WT_SECRET);
        req.user = decoded; 
        // Verify the token (you can use a library like jsonwebtoken)
        // const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // req.user = decoded;
        next();
    } catch (error) {
        res.status(400).json({ message: 'Invalid token.' });
    } */
   if (req.header('Authorization') === process.env.SECRET_KEY) {
        // User is authenticated, proceed to the next middleware or route handler
        next();
    } else {
        // User is not authenticated, redirect to login page or send an error response
        res.status(401).json({ message: 'Access denied. Please log in.' });
    }
};

export default auth;    