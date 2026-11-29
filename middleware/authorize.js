export function authorizeModification(req, res, next) {
    const userId = Number(req.params.userId);
    const reqId = Number(req.user.id);

    if (
        req.user.role === "parent" ||
        (req.user.role === "child" && reqId === userId)
    ) {
        return next();
    }

    return res.status(403).json({ error: "Access denied" });
}