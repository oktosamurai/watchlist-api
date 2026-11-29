import express from "express";
import * as db from "../utils/db.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

router.get("/:userId", (req, res) => {
    const userId = Number(req.params.userId);
    const watchlist = db.getWatchlist(userId);

    return res.status(200).json({ watchlist });
});

router.post("/:userId/movies", authorizeModification, (req, res) => {
    const userId = Number(req.params.userId);
    const movie = db.addMovie(userId, req.body);

    return res.status(201).json(movie);
});

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);

    const movie = db.updateMovie(userId, movieId, req.body);

    return res.status(200).json(movie);
});

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);

    db.deleteMovie(userId, movieId);

    return res.sendStatus(200);
});

export default router;