let ioInstance;
const userSocketMap = new Map();

export const initSocket = (io) => {
    ioInstance = io;

    io.on("connection", (socket) => {
        socket.on("register", (userId) => {
            userSocketMap.set(userId, socket.id);
        });

        socket.on("disconnect", () => {
            for (const [userId, socketId] of userSocketMap.entries()) {
                if (socketId === socket.id) {
                    userSocketMap.delete(userId);
                    break;
                }
            }
        });
    });
};

export const sendNotificationToUser = (userId, data) => {
    const socketId = userSocketMap.get(userId);
    if (socketId && ioInstance) {
        ioInstance.to(socketId).emit("notification", data);
    }
};
