// import express from "express";
// import fs from "node:fs";
// import bodyParser from "body-parser";
// // import { prisma } from "./config/prisma.js";

// const app = express();
// // Es para que la app pueda entender los datos de tipo Aplication/json que le paso en la petición POST
// //Content-Type: application/json
// app.use(bodyParser.json());
// // app.use(express.json());

// const readData = () => {
// 	try {
// 		const data = fs.readFileSync("db.json", "utf-8");
// 		return JSON.parse(data);
// 	} catch (error) {
// 		console.log(error);
// 	}
// };

// const writeData = (data: any) => {
// 	try {
// 		fs.writeFileSync("db.json", JSON.stringify(data));
// 	} catch (error) {
// 		console.log(error);
// 	}
// };

// app.get("/", (req, res) => {
// 	res.send("API running 🚀");
// });

// app.get("/books", (req, res) => {
// 	const data = readData();
// 	res.json(data.books);
// });

// app.get("/books/:id", (req, res) => {
// 	const data = readData();
// 	const id = parseInt(req.params.id, 10);
// 	const book = data.books.find((book: { id: number }) => book.id === id);
// 	res.json(book);
// });

// app.post("/books", (req, res) => {
// 	const data = readData();
// 	const body = req.body;
// 	const newBook = {
// 		id: data.books.length + 1,
// 		...body,
// 	};
// 	data.books.push(newBook);
// 	writeData(data);
// 	res.json(newBook);
// });

// app.put("/books/:id", (req, res) => {
// 	const data = readData();
// 	const id = parseInt(req.params.id, 10);
// 	const body = req.body;
// 	const bookIndex = data.books.findIndex(
// 		(book: { id: number }) => book.id === id,
// 	);
// 	if (bookIndex === -1) {
// 		res.status(404).json({ message: "Book not found" });
// 		return;
// 	}
// 	data.books[bookIndex] = {
// 		...data.books[bookIndex],
// 		...body,
// 	};
// 	writeData(data);
// 	res.json({
// 		book: data.books[bookIndex],
// 		message: "Book was updated successfully",
// 	});
// });

// app.delete("/books/:id", (req, res) => {
// 	const data = readData();
// 	const id = parseInt(req.params.id, 10);
// 	const bookIndex = data.books.findIndex(
// 		(book: { id: number }) => book.id === id,
// 	);
// 	if (bookIndex === -1) {
// 		res.status(404).json({ message: "Book not found" });
// 		return;
// 	}
// 	data.books.splice(bookIndex, 1);
// 	writeData(data);
// 	res.json({
// 		book: data.books[bookIndex],
// 		message: "Book was deleted successfully",
// 	});
// });

// // app.get("/users", async (req, res) => {
// // 	const users = await prisma.user.findMany();
// // 	res.json(users);
// // });

// app.listen(3000, () => {
// 	console.log("Server running on port 3000");
// });
