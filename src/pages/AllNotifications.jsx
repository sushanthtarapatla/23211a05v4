import React, { useContext, useEffect } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';
import { NotificationContext } from '../context/NotificationContext';
import NotificationCard from '../context/NotificationCard';
import { Log } from '../utils/logger';

export default function AllNotifications() {
    const { notifications, loading } = useContext(NotificationContext);

    useEffect(() => {
        Log("frontend", "info", "page", "All Notifications page opened");
    }, []);

    if (loading) return <Box display="flex" justifyContent="center"><CircularProgress /></Box>;

    return (
        <Container maxWidth="md">
            <Typography variant="h4" gutterBottom fontWeight="bold">All Notifications</Typography>
            {notifications.map(notif => (
                <NotificationCard key={notif.ID} notification={notif} />
            ))}
        </Container>
    );
}