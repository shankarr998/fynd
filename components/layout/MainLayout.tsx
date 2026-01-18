'use client';
import React, { useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import Sidebar from './Sidebar';
import Header from './Header';
import { useThemeMode } from '@/theme/ThemeProvider';

const DRAWER_WIDTH = 260;
const DRAWER_WIDTH_COLLAPSED = 72;

interface MainLayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { mode } = useThemeMode();

    const handleToggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <Box
            sx={{
                display: 'flex',
                minHeight: '100vh',
                background: mode === 'dark'
                    ? 'radial-gradient(ellipse at top left, #1a1a2e 0%, #000000 40%), radial-gradient(ellipse at bottom right, #16213e 0%, #000000 50%)'
                    : 'radial-gradient(ellipse at top left, #E8F4FD 0%, #F2F2F7 40%), radial-gradient(ellipse at bottom right, #E5E5FF 0%, #F2F2F7 50%)',
                backgroundAttachment: 'fixed',
            }}
        >
            <Header onMenuClick={handleToggleSidebar} />
            <Sidebar open={sidebarOpen} onToggle={handleToggleSidebar} />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: `calc(100% - ${sidebarOpen ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED}px)`,
                    ml: 0,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    minHeight: '100vh',
                }}
            >
                <Toolbar />
                {children}
            </Box>
        </Box>
    );
}
