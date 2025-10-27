export async function getUserFromRequest(req) {
    // Example: Extract user from session or token
    const token = req.headers.get("authorization")?.split("Bearer ")[1];
    if (!token) return null;

    try {
        // Decode token or fetch user from session
        const user = JSON.parse(Buffer.from(token, "base64").toString("utf-8"));
        return user;
    } catch (err) {
        console.error("Error decoding user token:", err);
        return null;
    }
}
