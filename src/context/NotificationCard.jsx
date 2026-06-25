import React, { useContext } from 'react';
import { Card, CardContent, Typography, Box, Badge, Chip } from '@mui/material';
import { NotificationContext } from '../context/NotificationContext';

export default function NotificationCard({ notification, isPriority }) {
    const { viewedNotifications, markAsViewed } = useContext(NotificationContext);
    const isNew = !viewedNotifications.has(notification.ID);

    return (
        <Card 
            onClick={() => markAsViewed(notification.ID)}
            sx={{ 
                mb: 2, 
                cursor: 'pointer',
                opacity: isNew ? 1 : 0.65, // Dims when viewed
                borderLeft: isPriority ? '5px solid #ffca28' : '5px solid transparent',
                transition: '0.2s',
                '&:hover': { boxShadow: 4 }
            }}
        >
            <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="h6" component="div">
                        {isPriority && '⭐ '} {notification.Message}
                    </Typography>
                    <Box display="flex" alignItems="center" gap={2}>
                        <Chip 
                            label={notification.Type} 
                            size="small" 
                            color={notification.Type === 'Placement' ? 'success' : 'primary'} 
                        />
                        {isNew && <Badge badgeContent="New" color="error" />}
                    </Box>
                </Box>
                <Typography variant="body2" color="text.secondary">
                    {new Date(notification.Timestamp).toLocaleString()}
                </Typography>
            </CardContent>
        </Card>
    );
}
