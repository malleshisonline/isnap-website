import crypto from "crypto";

export const authenticateWMT = (req, res, next)=>{
    const authHeader = req.headers.authorization;

    const suppliedKey = authHeader?.startsWith("Bearer ")?authHeader.slice(7):"";

    const expectedKey = process.env.WMT_API_KEY;
    if(!expectedKey || !suppliedKey){
        return res.status(401).json({
            success: false,
            message:"Unauthorized",
        });
    }

    const suppliedBuffer = Buffer.from(suppliedKey);
    const expectedBuffer = Buffer.from(expectedKey);

    if (
        // timingSafeEqual expects buffer
        suppliedBuffer.length!==expectedBuffer.length || !crypto.timingSafeEqual(suppliedBuffer, expectedBuffer)
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid API Key",
        });
    }

    next();
}
