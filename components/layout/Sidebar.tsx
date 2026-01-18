'use client';
import React from 'react';
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Box,
    Typography,
    Divider,
    Avatar,
    IconButton,
    Tooltip,
    alpha,
} from '@mui/material';
import {
    Search as SearchIcon,
    Dashboard as DashboardIcon,
    Folder as FolderIcon,
    RateReview as ReviewIcon,
    Description as DocumentIcon,
    Settings as SettingsIcon,
    ChevronLeft as ChevronLeftIcon,
    ChevronRight as ChevronRightIcon,
    Gavel as GavelIcon,
} from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';
import { useThemeMode } from '@/theme/ThemeProvider';

const DRAWER_WIDTH = 260;
const DRAWER_WIDTH_COLLAPSED = 72;

const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Search', icon: <SearchIcon />, path: '/search' },
    { text: 'Matters', icon: <FolderIcon />, path: '/matters' },
    { text: 'Documents', icon: <DocumentIcon />, path: '/documents' },
    { text: 'Review Queue', icon: <ReviewIcon />, path: '/review' },
];

interface SidebarProps {
    open: boolean;
    onToggle: () => void;
}

export default function Sidebar({ open, onToggle }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { mode } = useThemeMode();

    const handleNavigation = (path: string) => {
        router.push(path);
    };

    const glassBackground = mode === 'dark'
        ? 'rgba(28, 28, 30, 0.72)'
        : 'rgba(255, 255, 255, 0.72)';

    const glassStroke = mode === 'dark'
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(0, 0, 0, 0.06)';

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: open ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: open ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED,
                    boxSizing: 'border-box',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    overflowX: 'hidden',
                    background: glassBackground,
                    backdropFilter: 'blur(40px) saturate(180%)',
                    borderRight: `1px solid ${glassStroke}`,
                    boxShadow: mode === 'dark'
                        ? '1px 0 0 rgba(255, 255, 255, 0.03)'
                        : '1px 0 0 rgba(0, 0, 0, 0.02)',
                },
            }}
        >
            {/* Logo Section */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: open ? 'space-between' : 'center',
                    p: 2,
                    minHeight: 72,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                        sx={{
                            width: 42,
                            height: 42,
                            borderRadius: 3,
                            background: mode === 'dark'
                                ? 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)'
                                : 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: `0 4px 16px ${alpha('#007AFF', 0.35)}`,
                            border: `1px solid ${alpha('#fff', 0.2)}`,
                        }}
                    >
                        <GavelIcon sx={{ color: '#fff', fontSize: 22 }} />
                    </Box>
                    {open && (
                        <Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    background: mode === 'dark'
                                        ? 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)'
                                        : 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    letterSpacing: '-0.5px',
                                    fontSize: '1.2rem',
                                }}
                            >
                                Fynd
                            </Typography>
                            <Typography
                                variant="caption"
                                sx={{ color: 'text.secondary', fontSize: '0.7rem', opacity: 0.8 }}
                            >
                                eDiscovery
                            </Typography>
                        </Box>
                    )}
                </Box>
                {open && (
                    <IconButton
                        onClick={onToggle}
                        size="small"
                        sx={{
                            color: 'text.secondary',
                            borderRadius: 2,
                            background: mode === 'dark'
                                ? 'rgba(255, 255, 255, 0.06)'
                                : 'rgba(0, 0, 0, 0.04)',
                            '&:hover': {
                                background: mode === 'dark'
                                    ? 'rgba(255, 255, 255, 0.12)'
                                    : 'rgba(0, 0, 0, 0.08)',
                            },
                        }}
                    >
                        <ChevronLeftIcon fontSize="small" />
                    </IconButton>
                )}
            </Box>

            {!open && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    <IconButton
                        onClick={onToggle}
                        size="small"
                        sx={{
                            color: 'text.secondary',
                            borderRadius: 2,
                            '&:hover': {
                                background: mode === 'dark'
                                    ? 'rgba(255, 255, 255, 0.1)'
                                    : 'rgba(0, 0, 0, 0.04)',
                            },
                        }}
                    >
                        <ChevronRightIcon fontSize="small" />
                    </IconButton>
                </Box>
            )}

            <Divider sx={{ borderColor: glassStroke, mx: open ? 2 : 1 }} />

            {/* Navigation */}
            <Box sx={{ px: open ? 1.5 : 1, py: 2, flex: 1 }}>
                <List disablePadding>
                    {menuItems.map((item) => {
                        const isActive = pathname === item.path ||
                            (item.path !== '/' && pathname?.startsWith(item.path));

                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                                <Tooltip title={open ? '' : item.text} placement="right" arrow>
                                    <ListItemButton
                                        selected={isActive}
                                        onClick={() => handleNavigation(item.path)}
                                        sx={{
                                            borderRadius: 3,
                                            minHeight: 48,
                                            justifyContent: open ? 'initial' : 'center',
                                            px: open ? 2 : 2,
                                            transition: 'all 0.2s ease',
                                            ...(isActive && {
                                                background: mode === 'dark'
                                                    ? 'linear-gradient(135deg, rgba(10, 132, 255, 0.2) 0%, rgba(94, 92, 230, 0.15) 100%)'
                                                    : 'linear-gradient(135deg, rgba(0, 122, 255, 0.15) 0%, rgba(88, 86, 214, 0.1) 100%)',
                                                backdropFilter: 'blur(10px)',
                                                boxShadow: mode === 'dark'
                                                    ? 'inset 0 1px 0 rgba(255, 255, 255, 0.06)'
                                                    : 'inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                                                '& .MuiListItemIcon-root': {
                                                    color: 'primary.main',
                                                },
                                                '& .MuiListItemText-primary': {
                                                    color: 'primary.main',
                                                    fontWeight: 600,
                                                },
                                            }),
                                            '&:hover': {
                                                background: mode === 'dark'
                                                    ? 'rgba(255, 255, 255, 0.08)'
                                                    : 'rgba(0, 0, 0, 0.04)',
                                            },
                                        }}
                                    >
                                        <ListItemIcon
                                            sx={{
                                                minWidth: 0,
                                                mr: open ? 2 : 0,
                                                justifyContent: 'center',
                                                color: isActive ? 'primary.main' : 'text.secondary',
                                                transition: 'color 0.2s ease',
                                            }}
                                        >
                                            {item.icon}
                                        </ListItemIcon>
                                        {open && (
                                            <ListItemText
                                                primary={item.text}
                                                primaryTypographyProps={{
                                                    fontSize: '0.9rem',
                                                    fontWeight: isActive ? 600 : 400,
                                                    letterSpacing: '-0.01em',
                                                }}
                                            />
                                        )}
                                    </ListItemButton>
                                </Tooltip>
                            </ListItem>
                        );
                    })}
                </List>
            </Box>

            {/* Bottom Section */}
            <Box sx={{ p: open ? 1.5 : 1 }}>
                <Divider sx={{ borderColor: glassStroke, mb: 2 }} />

                <Tooltip title={open ? '' : 'Settings'} placement="right" arrow>
                    <ListItemButton
                        sx={{
                            borderRadius: 3,
                            minHeight: 48,
                            justifyContent: open ? 'initial' : 'center',
                            px: open ? 2 : 2,
                            mb: 1.5,
                            '&:hover': {
                                background: mode === 'dark'
                                    ? 'rgba(255, 255, 255, 0.08)'
                                    : 'rgba(0, 0, 0, 0.04)',
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 0,
                                mr: open ? 2 : 0,
                                justifyContent: 'center',
                                color: 'text.secondary',
                            }}
                        >
                            <SettingsIcon />
                        </ListItemIcon>
                        {open && <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '0.9rem' }} />}
                    </ListItemButton>
                </Tooltip>

                {/* User Avatar */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        p: 1.5,
                        borderRadius: 3,
                        background: mode === 'dark'
                            ? 'rgba(255, 255, 255, 0.05)'
                            : 'rgba(0, 0, 0, 0.03)',
                        backdropFilter: 'blur(10px)',
                        justifyContent: open ? 'flex-start' : 'center',
                        border: `1px solid ${glassStroke}`,
                    }}
                >
                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            background: mode === 'dark'
                                ? 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)'
                                : 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            boxShadow: `0 2px 8px ${alpha('#007AFF', 0.3)}`,
                        }}
                    >
                        JD
                    </Avatar>
                    {open && (
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.85rem' }}>
                                John Doe
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.8 }}>
                                Legal Analyst
                            </Typography>
                        </Box>
                    )}
                </Box>
            </Box>
        </Drawer>
    );
}
