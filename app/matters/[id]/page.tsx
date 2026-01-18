'use client';
import React from 'react';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    LinearProgress,
    Chip,
    AvatarGroup,
    Avatar,
    Button,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    alpha,
} from '@mui/material';
import {
    ArrowBack as BackIcon,
    Description as DocumentIcon,
    Person as PersonIcon,
    CalendarToday as CalendarIcon,
    Search as SearchIcon,
    Download as ExportIcon,
} from '@mui/icons-material';
import { useRouter, useParams } from 'next/navigation';
import { mockMatters, mockDocuments } from '@/lib/mockData';

export default function MatterDetailPage() {
    const router = useRouter();
    const params = useParams();

    const matterId = params?.id as string;
    const matter = mockMatters.find((m) => m.id === matterId) || mockMatters[0];
    const matterDocuments = mockDocuments.filter((doc) => doc.matterId === matterId);
    const progress = Math.round((matter.reviewedCount / matter.documentCount) * 100);

    const statusColors = {
        active: { bg: alpha('#4CAF50', 0.1), color: '#4CAF50' },
        on_hold: { bg: alpha('#FF9800', 0.1), color: '#FF9800' },
        closed: { bg: alpha('#9CA3AF', 0.1), color: '#9CA3AF' },
    };

    return (
        <Box sx={{ py: 2 }}>
            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                <Button startIcon={<BackIcon />} onClick={() => router.push('/matters')}>
                    Back to Matters
                </Button>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
                <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            {matter.name}
                        </Typography>
                        <Chip
                            label={matter.status.replace('_', ' ').toUpperCase()}
                            size="small"
                            sx={{
                                backgroundColor: statusColors[matter.status].bg,
                                color: statusColors[matter.status].color,
                                fontWeight: 600,
                            }}
                        />
                    </Box>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        {matter.description}
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="outlined" startIcon={<SearchIcon />} onClick={() => router.push('/search')}>
                        Search Documents
                    </Button>
                    <Button variant="contained" startIcon={<ExportIcon />}>
                        Export Report
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={3}>
                {/* Progress Card */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <Card>
                        <CardContent sx={{ p: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                                Review Progress
                            </Typography>
                            <Box sx={{ mb: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        {matter.reviewedCount.toLocaleString()} of {matter.documentCount.toLocaleString()} documents reviewed
                                    </Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                        {progress}%
                                    </Typography>
                                </Box>
                                <LinearProgress
                                    variant="determinate"
                                    value={progress}
                                    sx={{
                                        height: 12,
                                        borderRadius: 6,
                                        backgroundColor: 'rgba(79, 140, 255, 0.1)',
                                        '& .MuiLinearProgress-bar': {
                                            borderRadius: 6,
                                            background: 'linear-gradient(90deg, #4F8CFF 0%, #00D4AA 100%)',
                                        },
                                    }}
                                />
                            </Box>

                            <Grid container spacing={3}>
                                <Grid size={{ xs: 3 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, backgroundColor: 'rgba(79, 140, 255, 0.05)' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                            {matter.documentCount.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            Total Documents
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 3 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, backgroundColor: 'rgba(76, 175, 80, 0.05)' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                                            {matter.reviewedCount.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            Reviewed
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 3 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, backgroundColor: 'rgba(255, 152, 0, 0.05)' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                                            {(matter.documentCount - matter.reviewedCount).toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            Pending
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 3 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, backgroundColor: 'rgba(156, 39, 176, 0.05)' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#9C27B0' }}>
                                            {matter.custodians.length}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            Custodians
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Info Card */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent sx={{ p: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                Matter Details
                            </Typography>
                            <List dense>
                                <ListItem sx={{ px: 0 }}>
                                    <ListItemIcon sx={{ minWidth: 36 }}>
                                        <PersonIcon fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Client"
                                        secondary={matter.client}
                                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                    />
                                </ListItem>
                                <ListItem sx={{ px: 0 }}>
                                    <ListItemIcon sx={{ minWidth: 36 }}>
                                        <CalendarIcon fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Created"
                                        secondary={new Date(matter.createdAt).toLocaleDateString()}
                                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                    />
                                </ListItem>
                                <ListItem sx={{ px: 0 }}>
                                    <ListItemIcon sx={{ minWidth: 36 }}>
                                        <CalendarIcon fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Due Date"
                                        secondary={new Date(matter.dueDate).toLocaleDateString()}
                                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                    />
                                </ListItem>
                            </List>
                            <Divider sx={{ my: 2 }} />
                            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                                Custodians
                            </Typography>
                            <AvatarGroup
                                max={5}
                                sx={{
                                    justifyContent: 'flex-start',
                                    '& .MuiAvatar-root': {
                                        width: 32,
                                        height: 32,
                                        fontSize: '0.8rem',
                                        background: 'linear-gradient(135deg, #4F8CFF 0%, #00D4AA 100%)',
                                    },
                                }}
                            >
                                {matter.custodians.map((custodian, index) => (
                                    <Avatar key={index} title={custodian}>
                                        {custodian.split(' ').map((n) => n[0]).join('')}
                                    </Avatar>
                                ))}
                            </AvatarGroup>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Recent Documents */}
                <Grid size={{ xs: 12 }}>
                    <Card>
                        <CardContent sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    Recent Documents
                                </Typography>
                                <Button size="small" onClick={() => router.push('/search')}>
                                    View All
                                </Button>
                            </Box>
                            <List>
                                {matterDocuments.slice(0, 5).map((doc, index) => (
                                    <React.Fragment key={doc.id}>
                                        <ListItem
                                            sx={{
                                                px: 0,
                                                cursor: 'pointer',
                                                '&:hover': { backgroundColor: 'rgba(79, 140, 255, 0.05)' },
                                                borderRadius: 1,
                                            }}
                                            onClick={() => router.push(`/documents/${doc.id}`)}
                                        >
                                            <ListItemIcon>
                                                <DocumentIcon />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={doc.title}
                                                secondary={`${doc.custodian} • ${doc.dateModified}`}
                                            />
                                            <Chip
                                                label={doc.status.replace('_', ' ')}
                                                size="small"
                                                sx={{
                                                    textTransform: 'capitalize',
                                                    backgroundColor:
                                                        doc.status === 'responsive'
                                                            ? alpha('#4CAF50', 0.1)
                                                            : doc.status === 'privileged'
                                                                ? alpha('#9C27B0', 0.1)
                                                                : alpha('#9CA3AF', 0.1),
                                                    color:
                                                        doc.status === 'responsive'
                                                            ? '#4CAF50'
                                                            : doc.status === 'privileged'
                                                                ? '#9C27B0'
                                                                : '#9CA3AF',
                                                }}
                                            />
                                        </ListItem>
                                        {index < matterDocuments.slice(0, 5).length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
