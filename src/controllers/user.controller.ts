import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

// Crear usuario
export const createUser = async (req: Request, res: Response) => {
	try {
		const { userName, userLastName, userIdDocument, cellphone } = req.body;

		const newUser = await prisma.user.create({
			data: {
				userName,
				userLastName,
				userIdDocument,
				cellphone,
			},
		});
		res.status(200).json(newUser);
	} catch (error: any) {
		res.status(500).json({
			Error: "Error creating user",
			Detail: error.message,
		});
	}
};

//Listar todos los usuarios
export const getUsers = async (req: Request, res: Response) => {
	const { name, lastName, cellphone, ...rest } = req.query;
	try {
		if (Object.keys(rest).length > 0) {
			return res.status(400).json({
				message: "Invalid query parameters",
			});
		}
		const filters = {
			...(name && { userName: { contains: String(name) } }),
			...(lastName && { userLastName: { contains: String(lastName) } }),
			...(cellphone && { cellphone: { startsWith: String(cellphone) } }),
		};
		const users = await prisma.user.findMany({
			where: filters,
			select: {
				userName: true,
				userLastName: true,
				cellphone: true,
			},
		});
		if (users.length === 0) {
			return res.status(400).json({
				message: "Not found results",
			});
		}
		res.json(users);
	} catch (error: any) {
		res.status(500).json({
			Error: "Error fetching users",
			Detail: error.message,
		});
	}
};

//Obtener un usuario
export const getUser = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const user = await prisma.user.findUnique({
			where: {
				userId: Number(id),
			},
			select: {
				userName: true,
				userLastName: true,
				cellphone: true,
			},
		});
		if (!user) {
			return res.status(404).json({
				message: "User not found",
			});
		}
		res.json(user);
	} catch (error: any) {
		res.status(500).json({
			Error: "Error fetching user",
			Detail: error.message,
		});
	}
};

//Actualizar usuario
export const updateUser = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const { userName, userLastName, userIdDocument, cellphone } = req.body;
		const updatedUser = await prisma.user.update({
			where: {
				userId: Number(id),
			},
			data: {
				userName,
				userLastName,
				userIdDocument,
				cellphone,
			},
		});
		res.json(updatedUser);
	} catch (error: any) {
		res.status(500).json({
			Error: "Error updating user",
			Detail: error.message,
		});
	}
};

//Eliminar usuario
export const deleteUser = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;
		const user = await prisma.user.delete({
			where: {
				userId: Number(id),
			},
		});
		if (!user) {
			return res.status(404).json({
				message: "User not found",
			});
		}
		res.json("user Deleted");
	} catch (error: any) {
		res.status(500).json({
			Error: "Error Deleting user",
			Detail: error.message,
		});
	}
};
