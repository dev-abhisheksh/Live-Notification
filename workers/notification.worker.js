import { Worker } from "bullmq";
import { Notification } from "../models/notification.model.js";
import { sendNotificationToUser } from "../socket.js";

const worker = new Worker(
    "notificationQueue",
    async (job) => {
        const { userId, message } = job.data;

        await Notification.create({
            userId,
            message,
        });

        console.log(`Notification stored for ${userId}`);
    },
    { connection }
);

