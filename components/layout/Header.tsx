'use client';
import React from 'react';
import {
    AppBar,
    Toolbar,
    IconButton,
    InputBase,
    Box,
    Badge,
    Tooltip,
    Typography,
    alpha,
    useTheme,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Search as SearchIcon,
    Notifications as NotificationsIcon,
    Help as HelpIcon,
    LightMode as LightModeIcon,
    DarkMode as DarkModeIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useThemeMode } from '@/theme/ThemeProvider';

interface HeaderProps {
    onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
    const router = useRouter();
    const theme = useTheme();
    const { mode, toggleTheme } = useThemeMode();

    const handleSearchFocus = () => {
        router.push('/search');
    };

    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                background: mode === 'dark'
                    ? 'rgba(28, 28, 30, 0.72)'
                    : 'rgba(255, 255, 255, 0.72)',
                backdropFilter: 'blur(40px) saturate(180%)',
                borderBottom: `1px solid ${mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(0, 0, 0, 0.06)'
                    }`,
                boxShadow: mode === 'dark'
                    ? '0 1px 0 rgba(255, 255, 255, 0.05)'
                    : '0 1px 0 rgba(0, 0, 0, 0.03)',
            }}
        >
            <Toolbar sx={{ gap: 2 }}>
                {/* Menu Button */}
                <IconButton
                    color="inherit"
                    edge="start"
                    onClick={onMenuClick}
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
                    <MenuIcon />
                </IconButton>

                {/* Search Bar */}
                <Box
                    sx={{
                        position: 'relative',
                        borderRadius: 3,
                        background: mode === 'dark'
                            ? 'rgba(44, 44, 46, 0.65)'
                            : 'rgba(142, 142, 147, 0.12)',
                        backdropFilter: 'blur(20px)',
                        border: `1px solid ${mode === 'dark'
                                ? 'rgba(255, 255, 255, 0.08)'
                                : 'rgba(0, 0, 0, 0.04)'
                            }`,
                        '&:hover': {
                            background: mode === 'dark'
                                ? 'rgba(58, 58, 60, 0.75)'
                                : 'rgba(142, 142, 147, 0.18)',
                        },
                        '&:focus-within': {
                            border: `1px solid ${theme.palette.primary.main}`,
                            boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.15)}`,
                        },
                        width: '100%',
                        maxWidth: 480,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                >
                    <Box
                        sx={{
                            padding: '0 14px',
                            height: '100%',
                            position: 'absolute',
                            pointerEvents: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'text.secondary',
                        }}
                    >
                        <SearchIcon fontSize="small" />
                    </Box>
                    <InputBase
                        placeholder="Search documents, matters, custodians..."
                        onFocus={handleSearchFocus}
                        sx={{
                            color: 'inherit',
                            width: '100%',
                            '& .MuiInputBase-input': {
                                padding: '10px 14px 10px 44px',
                                fontSize: '0.875rem',
                                fontWeight: 400,
                                '&::placeholder': {
                                    color: 'text.secondary',
                                    opacity: 0.8,
                                },
                            },
                        }}
                    />
                    <Typography
                        variant="caption"
                        sx={{
                            position: 'absolute',
                            right: 12,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'text.secondary',
                            fontSize: '0.7rem',
                            background: mode === 'dark'
                                ? 'rgba(255, 255, 255, 0.1)'
                                : 'rgba(0, 0, 0, 0.06)',
                            px: 1,
                            py: 0.3,
                            borderRadius: 1.5,
                            fontWeight: 500,
                        }}
                    >
                        ⌘K
                    </Typography>
                </Box>

                <Box sx={{ flexGrow: 1 }} />

                {/* Right Side Icons */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {/* Theme Toggle */}
                    <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
                        <IconButton
                            onClick={toggleTheme}
                            sx={{
                                color: 'text.secondary',
                                borderRadius: 2,
                                background: mode === 'dark'
                                    ? 'rgba(255, 255, 255, 0.08)'
                                    : 'rgba(0, 0, 0, 0.04)',
                                '&:hover': {
                                    background: mode === 'dark'
                                        ? 'rgba(255, 255, 255, 0.15)'
                                        : 'rgba(0, 0, 0, 0.08)',
                                    color: 'primary.main',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            {mode === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Help">
                        <IconButton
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
                            <HelpIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Notifications">
                        <IconButton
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
                            <Badge
                                badgeContent={3}
                                sx={{
                                    '& .MuiBadge-badge': {
                                        fontSize: '0.65rem',
                                        height: 16,
                                        minWidth: 16,
                                        background: 'linear-gradient(135deg, #FF3B30 0%, #FF453A 100%)',
                                    },
                                }}
                            >
                                <NotificationsIcon fontSize="small" />
                            </Badge>
                        </IconButton>
                    </Tooltip>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
