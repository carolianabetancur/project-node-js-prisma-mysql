import { prisma } from "../config/prisma.js";
//Crear usuario
export const createUser = async (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({
            Error: "Error creating user",
            Detail: error.message,
        });
    }
};
//Listar todos los usuarios
export const getUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    }
    catch (error) {
        res.status(500).json({
            Error: "Error fetching user",
            Detail: error.message,
        });
    }
};
export const updateUser = async (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({
            Error: "Error updating user",
            Detail: error.message,
        });
    }
};
//# sourceMappingURL=user.controller.js.map