import { API_BASE_URL, TOKEN } from "../config";

export async function Log(stack, level, pkg, message) {
    try {
        await fetch(`${API_BASE_URL}/logs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${TOKEN}`
            },
            body: JSON.stringify({
                stack: stack,
                level: level,
                package: pkg,
                message: message
            })
        });
    } catch (error) {
        console.error("Logger failed to send:", error);
    }
}