import express from "express";
import userRoutes from "./routes/user.routes.js";
const app = express();
app.use(express.json());
//Prefijo general
app.use("/users", userRoutes);
app.get("/", (req, res) => {
    res.send("Holi mundi");
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=index.js.map