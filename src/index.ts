import express from "express";
import userRoutes from "./routes/user.routes.js";

const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(express.json());
//Prefijo general
app.use("/users", userRoutes);

app.get("/", (req, res) => {
	res.send("🧬 Holi mundi muajajajajaja 🧬");
});

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
