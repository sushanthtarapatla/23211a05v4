import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import Navbar from './context/Navbar';
import AllNotifications from './pages/AllNotifications';
import PriorityNotifications from './pages/PriorityNotifications';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { Log } from './utils/logger';

const theme = createTheme({
    palette: {
        background: { default: '#f4f6f8' }
    }
});

export default function App() {
    useEffect(() => {
        Log("frontend", "info", "page", "Application started");
    }, []);

    return (
        <ThemeProvider theme={theme}>
            <NotificationProvider>
                <CssBaseline />
                <Router>
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<AllNotifications />} />
                        <Route path="/priority" element={<PriorityNotifications />} />
                    </Routes>
                </Router>
            </NotificationProvider>
        </ThemeProvider>
    );
}