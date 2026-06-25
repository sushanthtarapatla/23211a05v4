import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <AppBar position="static" sx={{ mb: 4, backgroundColor: '#2e7d32' }}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    Campus Notifications
                </Typography>
                <Box>
                    <Button color="inherit" component={Link} to="/">All</Button>
                    <Button color="inherit" component={Link} to="/priority">Priority</Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}