import React, { useContext, useEffect } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';
import { NotificationContext } from '../context/NotificationContext';
import NotificationCard from '../context/NotificationCard';
import { Log } from '../utils/logger';

export default function PriorityNotifications() {
    const { priorityNotifications, loading } = useContext(NotificationContext);

    useEffect(() => {
        Log("frontend", "info", "page", "Priority page opened");
        Log("frontend", "debug", "component", "Priority filter applied");
    }, []);

    if (loading) return <Box display="flex" justifyContent="center"><CircularProgress /></Box>;

    return (
        <Container maxWidth="md">
            <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">Priority Inbox</Typography>
            {priorityNotifications.map(notif => (
                <NotificationCard key={notif.ID} notification={notif} isPriority={true} />
            ))}
        </Container>
    );
}