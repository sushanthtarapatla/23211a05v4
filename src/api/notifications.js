import { API_BASE_URL, TOKEN } from "../config";
import { Log } from "../utils/logger";

export async function getNotifications(page = 1, limit = 50) {
    Log("frontend", "info", "api", "Fetching notifications");

    try {
        const res = await fetch(`${API_BASE_URL}/notifications?page=${page}&limit=${limit}`, {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            }
        });

        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        Log("frontend", "info", "api", "Notifications loaded");
        
        return data.notifications;

    } catch (error) {
        Log("frontend", "error", "api", "Unable to fetch notifications");
        return []; 
    }
}