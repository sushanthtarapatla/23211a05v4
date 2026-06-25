// stage1_algorithm.js

const API_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzIxMWEwNXY0QGJ2cml0LmFjLmluIiwiZXhwIjoxNzgyMzc3NDcwLCJpYXQiOjE3ODIzNzY1NzAsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI5OGZkNmI5Mi1mYTVjLTRlZGUtYjUwZS0wYTAwM2ZiZjBjZmUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJ0YXJhcGF0bGEgc3VzaGFudGgiLCJzdWIiOiI1YTlhZDhiYS1jNjM5LTQ2NzktYmU4Yi0xNGNhM2ExZDI5OGYifSwiZW1haWwiOiIyMzIxMWEwNXY0QGJ2cml0LmFjLmluIiwibmFtZSI6InRhcmFwYXRsYSBzdXNoYW50aCIsInJvbGxObyI6IjIzMjExYTA1djQiLCJhY2Nlc3NDb2RlIjoiYWhYanZwIiwiY2xpZW50SUQiOiI1YTlhZDhiYS1jNjM5LTQ2NzktYmU4Yi0xNGNhM2ExZDI5OGYiLCJjbGllbnRTZWNyZXQiOiJucGR6a3Znc2hRQ1VFQW1SIn0.zbn6-UEPpa5jgCqjeld5eBK57FY_iJ1WyZ3ZuYGYRb4"; 

// 1. Calculate Score
function calculatePriorityScore(notification) {
    let weightScore = 0;
    const type = notification.Type ? notification.Type.toLowerCase() : "";
    
    // Weight logic: Placement > Result > Event
    if (type === 'placement') {
        weightScore = 3000;
    } else if (type === 'result') {
        weightScore = 2000;
    } else if (type === 'event') {
        weightScore = 1000;
    }

    // Recency logic: Newer gets higher points
    const notifTime = new Date(notification.Timestamp).getTime();
    const currentTime = Date.now();
    const ageInHours = (currentTime - notifTime) / (1000 * 60 * 60);
    
    // Prevent negative scores for very old notifications
    const recencyScore = Math.max(0, 500 - ageInHours);

    return weightScore + recencyScore;
}

// 2. Fetch and Process
async function getTopNotifications(n = 10) {
    try {
        const response = await fetch(API_URL, {
            headers: { Authorization: `Bearer ${TOKEN}` }
        });

        if (!response.ok) {
            // Debugging logic is now safely inside the async function
            const errorText = await response.text(); 
            throw new Error(`Status ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const notifications = data.notifications || [];

        // 3. Sort and Slice
        const topPriority = notifications
            .sort((a, b) => calculatePriorityScore(b) - calculatePriorityScore(a))
            .slice(0, n);

        console.log(`--- TOP ${n} PRIORITY NOTIFICATIONS ---`);
        console.log(JSON.stringify(topPriority, null, 2));
        
        return topPriority;

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Execute for screenshot
getTopNotifications(10);