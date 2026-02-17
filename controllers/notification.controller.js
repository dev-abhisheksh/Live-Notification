import { User } from "../models/user.model.js";
import { notificationQueue } from "../queues/notitification.queue.js";
import { sendNotificationToUser } from "../socket.js";

export const sendNotification = async (req, res) => {
    try {
        const { userId, message } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        await notificationQueue.add(
            "sendNotification",
            { userId, message },
            {
                attempts: 3,
                backoff: 5000,
            }
        );

        // REAL-TIME EMISSION
        sendNotificationToUser(userId, { message });

        res.json({ success: true, message: "Notification queued" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
