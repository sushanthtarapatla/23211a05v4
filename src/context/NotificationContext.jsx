import React, { createContext, useState, useEffect } from 'react';
import { getNotifications } from '../api/notifications';
import { Log } from '../utils/logger';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [priorityNotifications, setPriorityNotifications] = useState([]);
    const [viewedNotifications, setViewedNotifications] = useState(new Set());
    const [loading, setLoading] = useState(true);

    const calculateScore = (notification) => {
        let weight = 0;
        const type = notification.Type ? notification.Type.toLowerCase() : "";
        if (type === 'placement') weight = 3000;
        else if (type === 'result') weight = 2000;
        else if (type === 'event') weight = 1000;

        const ageHrs = (Date.now() - new Date(notification.Timestamp).getTime()) / 3600000;
        return weight + Math.max(0, 500 - ageHrs);
    };

    useEffect(() => {
        const fetchAndProcess = async () => {
            const data = await getNotifications();
            setNotifications(data);
            
            // Apply Stage 1 Algorithm
            const top10 = [...data]
                .sort((a, b) => calculateScore(b) - calculateScore(a))
                .slice(0, 10);
            
            setPriorityNotifications(top10);
            setLoading(false);
        };
        fetchAndProcess();
    }, []);

    const markAsViewed = (id) => {
        if (!viewedNotifications.has(id)) {
            Log("frontend", "debug", "component", "Notification opened");
            setViewedNotifications(prev => new Set(prev).add(id));
        }
    };

    return (
        <NotificationContext.Provider value={{
            notifications,
            priorityNotifications,
            viewedNotifications,
            loading,
            markAsViewed
        }}>
            {children}
        </NotificationContext.Provider>
    );
};