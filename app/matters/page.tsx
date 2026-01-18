'use client';
import React, { useState } from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Chip,
    IconButton,
    TextField,
    InputAdornment,
    LinearProgress,
    Avatar,
    AvatarGroup,
    Menu,
    MenuItem,
    alpha,
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    FilterList as FilterIcon,
    MoreVert as MoreIcon,
    Folder as FolderIcon,
    ArrowForward as ArrowIcon,
    CalendarToday as CalendarIcon,
    Person as PersonIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { mockMatters, Matter } from '@/lib/mockData';

// Matter Card Component
interface MatterCardProps {
    matter: Matter;
    onClick: () => void;
}

function MatterCard({ matter, onClick }: MatterCardProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const progress = Math.round((matter.reviewedCount / matter.documentCount) * 100);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return { bg: alpha('#4CAF50', 0.1), color: '#4CAF50' };
            case 'on_hold':
                return { bg: alpha('#FF9800', 0.1), color: '#FF9800' };
            case 'closed':
                return { bg: alpha('#9CA3AF', 0.1), color: '#9CA3AF' };
            default:
                return { bg: alpha('#9CA3AF', 0.1), color: '#9CA3AF' };
        }
    };

    const statusColors = getStatusColor(matter.status);

    return (
        <Card
            sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: (theme) => `0 12px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                },
            }}
            onClick={onClick}
        >
            <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            background: 'linear-gradient(135deg, #4F8CFF 0%, #00D4AA 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <FolderIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                            label={matter.status.replace('_', ' ').toUpperCase()}
                            size="small"
                            sx={{
                                backgroundColor: statusColors.bg,
                                color: statusColors.color,
                                fontWeight: 600,
                                fontSize: '0.65rem',
                            }}
                        />
                        <IconButton
                            size="small"
                            onClick={(e) => {
                                e.stopPropagation();
                                setAnchorEl(e.currentTarget);
                            }}
                        >
                            <MoreIcon fontSize="small" />
                        </IconButton>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                setAnchorEl(null);
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <MenuItem>Edit Matter</MenuItem>
                            <MenuItem>View Documents</MenuItem>
                            <MenuItem>Export Report</MenuItem>
                            <MenuItem sx={{ color: 'error.main' }}>Archive</MenuItem>
                        </Menu>
                    </Box>
                </Box>

                {/* Title & Description */}
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {matter.name}
                </Typography>
                <Typography
                    variant="body2"
                    sx={{
                        color: 'text.secondary',
                        mb: 2,
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                    }}
                >
                    {matter.description}
                </Typography>

                {/* Stats */}
                <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
                    <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            Documents
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {matter.documentCount.toLocaleString()}
                        </Typography>
                    </Box>
                    <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            Reviewed
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'success.main' }}>
                            {matter.reviewedCount.toLocaleString()}
                        </Typography>
                    </Box>
                </Box>

                {/* Progress */}
                <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            Review Progress
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                            {progress}%
                        </Typography>
                    </Box>
                    <LinearProgress
                        variant="determinate"
                        value={progress}
                        sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: 'rgba(79, 140, 255, 0.1)',
                            '& .MuiLinearProgress-bar': {
                                borderRadius: 3,
                                background:
                                    progress === 100
                                        ? 'linear-gradient(90deg, #00D4AA 0%, #4CAF50 100%)'
                                        : 'linear-gradient(90deg, #4F8CFF 0%, #00D4AA 100%)',
                            },
                        }}
                    />
                </Box>

                {/* Footer */}
                <Box sx={{ mt: 'auto', pt: 2, borderTop: '1px solid', borderColor: 'rgba(156, 163, 175, 0.1)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CalendarIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                Due: {new Date(matter.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </Typography>
                        </Box>
                        <AvatarGroup
                            max={3}
                            sx={{
                                '& .MuiAvatar-root': {
                                    width: 24,
                                    height: 24,
                                    fontSize: '0.7rem',
                                    background: 'linear-gradient(135deg, #4F8CFF 0%, #00D4AA 100%)',
                                },
                            }}
                        >
                            {matter.custodians.map((custodian, index) => (
                                <Avatar key={index}>
                                    {custodian.split(' ').map((n) => n[0]).join('')}
                                </Avatar>
                            ))}
                        </AvatarGroup>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}

export default function MattersPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string | null>(null);

    const filteredMatters = mockMatters.filter((matter) => {
        const matchesSearch =
            matter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            matter.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = !statusFilter || matter.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const statusCounts = {
        active: mockMatters.filter((m) => m.status === 'active').length,
        on_hold: mockMatters.filter((m) => m.status === 'on_hold').length,
        closed: mockMatters.filter((m) => m.status === 'closed').length,
    };

    return (
        <Box sx={{ py: 2 }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        Matters
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Manage your cases and track document review progress
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{
                        background: 'linear-gradient(135deg, #4F8CFF 0%, #00D4AA 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #2D6AD6 0%, #00A887 100%)',
                        },
                    }}
                >
                    New Matter
                </Button>
            </Box>

            {/* Filters */}
            <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                <TextField
                    size="small"
                    placeholder="Search matters..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ width: 300 }}
                />
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip
                        label={`All (${mockMatters.length})`}
                        onClick={() => setStatusFilter(null)}
                        sx={{
                            backgroundColor: !statusFilter ? 'primary.main' : 'rgba(31, 41, 55, 0.5)',
                            color: !statusFilter ? '#fff' : 'text.primary',
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    />
                    <Chip
                        label={`Active (${statusCounts.active})`}
                        onClick={() => setStatusFilter(statusFilter === 'active' ? null : 'active')}
                        sx={{
                            backgroundColor: statusFilter === 'active' ? alpha('#4CAF50', 0.2) : 'rgba(31, 41, 55, 0.5)',
                            color: statusFilter === 'active' ? '#4CAF50' : 'text.primary',
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    />
                    <Chip
                        label={`On Hold (${statusCounts.on_hold})`}
                        onClick={() => setStatusFilter(statusFilter === 'on_hold' ? null : 'on_hold')}
                        sx={{
                            backgroundColor: statusFilter === 'on_hold' ? alpha('#FF9800', 0.2) : 'rgba(31, 41, 55, 0.5)',
                            color: statusFilter === 'on_hold' ? '#FF9800' : 'text.primary',
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    />
                    <Chip
                        label={`Closed (${statusCounts.closed})`}
                        onClick={() => setStatusFilter(statusFilter === 'closed' ? null : 'closed')}
                        sx={{
                            backgroundColor: statusFilter === 'closed' ? alpha('#9CA3AF', 0.2) : 'rgba(31, 41, 55, 0.5)',
                            color: statusFilter === 'closed' ? '#9CA3AF' : 'text.primary',
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    />
                </Box>
            </Box>

            {/* Matters Grid */}
            <Grid container spacing={3}>
                {filteredMatters.map((matter) => (
                    <Grid key={matter.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                        <MatterCard
                            matter={matter}
                            onClick={() => router.push(`/matters/${matter.id}`)}
                        />
                    </Grid>
                ))}
            </Grid>

            {filteredMatters.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <FolderIcon sx={{ fontSize: 64, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
                    <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                        No matters found
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Try adjusting your search or filter criteria
                    </Typography>
                </Box>
            )}
        </Box>
    );
}
