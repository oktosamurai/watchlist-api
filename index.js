import express from "express";
import helmet from "helmet";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { authenticate } from "./middleware/authenticate.js";
import * as db from "./utils/db.js";

import watchlistRoutes from "./routes/watchlist.js";

const PORT = process.env.PORT;
const app = express();

app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Family Movie Watchlist API");
});

app.post("/api/auth/login", async (req,res) => {
   const username = req.body.username;
   const password = req.body.password;
   const user = db.findByUsername(username);

   if (!username || !password) {
     return res.status(400).send();
   } else if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).send();
   }

   const token = jwt.sign({id: user.id, username: user.username, role: user.role}, process.env.JWT_SECRET, {expiresIn: "1h"});

   return res.status(200).json({token: token})
})

app.use("/api/watchlist", authenticate , watchlistRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
