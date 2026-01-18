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
    LinearProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Checkbox,
    Menu,
    MenuItem,
    Tabs,
    Tab,
    Select,
    FormControl,
    InputLabel,
    alpha,
} from '@mui/material';
import {
    PlayArrow as StartIcon,
    Pause as PauseIcon,
    SkipNext as SkipIcon,
    CheckCircle as ResponsiveIcon,
    Cancel as NotResponsiveIcon,
    Lock as PrivilegedIcon,
    Warning as ConfidentialIcon,
    FilterList as FilterIcon,
    MoreVert as MoreIcon,
    Description as DocIcon,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { mockDocuments, mockMatters, Document } from '@/lib/mockData';

export default function ReviewPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);
    const [selectedMatter, setSelectedMatter] = useState('all');
    const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    // Filter unreviewed documents as review queue
    const reviewQueue = mockDocuments.filter((doc) => {
        const matterMatch = selectedMatter === 'all' || doc.matterId === selectedMatter;
        if (activeTab === 0) return matterMatch && doc.status === 'unreviewed';
        if (activeTab === 1) return matterMatch && doc.status !== 'unreviewed';
        return matterMatch;
    });

    const handleSelectAll = () => {
        if (selectedDocIds.length === reviewQueue.length) {
            setSelectedDocIds([]);
        } else {
            setSelectedDocIds(reviewQueue.map((doc) => doc.id));
        }
    };

    const handleSelectDocument = (docId: string) => {
        setSelectedDocIds((prev) =>
            prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
        );
    };

    const getStatusChip = (status: Document['status']) => {
        const statusConfig: Record<Document['status'], { label: string; color: string; bg: string }> = {
            unreviewed: { label: 'Unreviewed', color: '#9CA3AF', bg: 'rgba(156, 163, 175, 0.1)' },
            responsive: { label: 'Responsive', color: '#4CAF50', bg: 'rgba(76, 175, 80, 0.1)' },
            not_responsive: { label: 'Not Responsive', color: '#F44336', bg: 'rgba(244, 67, 54, 0.1)' },
            privileged: { label: 'Privileged', color: '#9C27B0', bg: 'rgba(156, 39, 176, 0.1)' },
            confidential: { label: 'Confidential', color: '#FF9800', bg: 'rgba(255, 152, 0, 0.1)' },
        };
        const config = statusConfig[status];
        return (
            <Chip
                label={config.label}
                size="small"
                sx={{
                    backgroundColor: config.bg,
                    color: config.color,
                    fontWeight: 600,
                    fontSize: '0.7rem',
                }}
            />
        );
    };

    const totalDocs = mockDocuments.length;
    const reviewedDocs = mockDocuments.filter((d) => d.status !== 'unreviewed').length;
    const progressPercent = Math.round((reviewedDocs / totalDocs) * 100);

    return (
        <Box sx={{ py: 2 }}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        Review Queue
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        Review and classify documents efficiently
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<StartIcon />}
                    sx={{
                        background: 'linear-gradient(135deg, #4F8CFF 0%, #00D4AA 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #2D6AD6 0%, #00A887 100%)',
                        },
                    }}
                    onClick={() => {
                        if (reviewQueue.length > 0) {
                            router.push(`/documents/${reviewQueue[0].id}`);
                        }
                    }}
                >
                    Start Batch Review
                </Button>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Card>
                        <CardContent sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    Overall Progress
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                    {progressPercent}%
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={progressPercent}
                                sx={{
                                    height: 10,
                                    borderRadius: 5,
                                    backgroundColor: 'rgba(79, 140, 255, 0.1)',
                                    '& .MuiLinearProgress-bar': {
                                        borderRadius: 5,
                                        background: 'linear-gradient(90deg, #4F8CFF 0%, #00D4AA 100%)',
                                    },
                                }}
                            />
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {reviewedDocs} reviewed
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {totalDocs - reviewedDocs} remaining
                                </Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                                            {mockDocuments.filter((d) => d.status === 'responsive').length}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            Responsive
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
                                            {mockDocuments.filter((d) => d.status === 'not_responsive').length}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            Not Responsive
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#9C27B0' }}>
                                            {mockDocuments.filter((d) => d.status === 'privileged').length}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            Privileged
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                                            {mockDocuments.filter((d) => d.status === 'confidential').length}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            Confidential
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Queue Table */}
            <Card>
                <CardContent sx={{ p: 0 }}>
                    {/* Tabs & Filters */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            px: 3,
                            borderBottom: '1px solid',
                            borderColor: 'rgba(156, 163, 175, 0.1)',
                        }}
                    >
                        <Tabs
                            value={activeTab}
                            onChange={(_, v) => setActiveTab(v)}
                            sx={{
                                '& .MuiTab-root': {
                                    textTransform: 'none',
                                    fontWeight: 500,
                                },
                            }}
                        >
                            <Tab label={`Pending (${mockDocuments.filter((d) => d.status === 'unreviewed').length})`} />
                            <Tab label={`Reviewed (${mockDocuments.filter((d) => d.status !== 'unreviewed').length})`} />
                            <Tab label={`All (${mockDocuments.length})`} />
                        </Tabs>

                        <FormControl size="small" sx={{ minWidth: 200 }}>
                            <InputLabel>Matter</InputLabel>
                            <Select
                                value={selectedMatter}
                                label="Matter"
                                onChange={(e) => setSelectedMatter(e.target.value)}
                            >
                                <MenuItem value="all">All Matters</MenuItem>
                                {mockMatters.map((matter) => (
                                    <MenuItem key={matter.id} value={matter.id}>
                                        {matter.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>

                    {/* Bulk Actions */}
                    {selectedDocIds.length > 0 && (
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                px: 3,
                                py: 1.5,
                                backgroundColor: alpha('#4F8CFF', 0.05),
                            }}
                        >
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {selectedDocIds.length} selected
                            </Typography>
                            <Button size="small" startIcon={<ResponsiveIcon />} sx={{ color: 'success.main' }}>
                                Mark Responsive
                            </Button>
                            <Button size="small" startIcon={<NotResponsiveIcon />} sx={{ color: 'error.main' }}>
                                Mark Not Responsive
                            </Button>
                            <Button size="small" startIcon={<PrivilegedIcon />} sx={{ color: '#9C27B0' }}>
                                Mark Privileged
                            </Button>
                        </Box>
                    )}

                    {/* Table */}
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell padding="checkbox">
                                        <Checkbox
                                            indeterminate={selectedDocIds.length > 0 && selectedDocIds.length < reviewQueue.length}
                                            checked={reviewQueue.length > 0 && selectedDocIds.length === reviewQueue.length}
                                            onChange={handleSelectAll}
                                        />
                                    </TableCell>
                                    <TableCell>Document</TableCell>
                                    <TableCell>Custodian</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Matter</TableCell>
                                    <TableCell align="right">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {reviewQueue.map((doc) => (
                                    <TableRow
                                        key={doc.id}
                                        hover
                                        sx={{ cursor: 'pointer' }}
                                        onClick={() => router.push(`/documents/${doc.id}`)}
                                    >
                                        <TableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
                                            <Checkbox
                                                checked={selectedDocIds.includes(doc.id)}
                                                onChange={() => handleSelectDocument(doc.id)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <DocIcon sx={{ color: 'text.secondary' }} />
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                        {doc.title}
                                                    </Typography>
                                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                        {doc.size}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>{doc.custodian}</TableCell>
                                        <TableCell>{doc.dateModified}</TableCell>
                                        <TableCell>{getStatusChip(doc.status)}</TableCell>
                                        <TableCell>
                                            {mockMatters.find((m) => m.id === doc.matterId)?.name || 'Unknown'}
                                        </TableCell>
                                        <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                                            <IconButton
                                                size="small"
                                                onClick={(e) => setAnchorEl(e.currentTarget)}
                                            >
                                                <MoreIcon fontSize="small" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {reviewQueue.length === 0 && (
                        <Box sx={{ textAlign: 'center', py: 8 }}>
                            <DocIcon sx={{ fontSize: 64, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
                            <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                                No documents in queue
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                All documents have been reviewed or no documents match your filters
                            </Typography>
                        </Box>
                    )}
                </CardContent>
            </Card>

            {/* Actions Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
            >
                <MenuItem onClick={() => setAnchorEl(null)}>View Document</MenuItem>
                <MenuItem onClick={() => setAnchorEl(null)}>Mark Responsive</MenuItem>
                <MenuItem onClick={() => setAnchorEl(null)}>Mark Not Responsive</MenuItem>
                <MenuItem onClick={() => setAnchorEl(null)}>Mark Privileged</MenuItem>
                <MenuItem onClick={() => setAnchorEl(null)}>Skip</MenuItem>
            </Menu>
        </Box>
    );
}
