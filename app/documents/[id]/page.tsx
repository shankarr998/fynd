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
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    TextField,
    Tab,
    Tabs,
    Paper,
    alpha,
} from '@mui/material';
import {
    ArrowBack as BackIcon,
    Description as DocIcon,
    Person as PersonIcon,
    CalendarToday as DateIcon,
    Folder as FolderIcon,
    Download as DownloadIcon,
    Print as PrintIcon,
    Share as ShareIcon,
    ZoomIn as ZoomInIcon,
    ZoomOut as ZoomOutIcon,
    Fullscreen as FullscreenIcon,
    NavigateBefore as PrevIcon,
    NavigateNext as NextIcon,
    CheckCircle as ResponsiveIcon,
    Cancel as NotResponsiveIcon,
    Lock as PrivilegedIcon,
    Warning as ConfidentialIcon,
    Bookmark as BookmarkIcon,
    AttachFile as AttachIcon,
} from '@mui/icons-material';
import { useRouter, useParams } from 'next/navigation';
import { mockDocuments, Document } from '@/lib/mockData';

// Quick Tag Button Component
interface TagButtonProps {
    label: string;
    icon: React.ReactNode;
    color: string;
    isActive: boolean;
    onClick: () => void;
}

function TagButton({ label, icon, color, isActive, onClick }: TagButtonProps) {
    return (
        <Button
            variant={isActive ? 'contained' : 'outlined'}
            startIcon={icon}
            onClick={onClick}
            fullWidth
            sx={{
                justifyContent: 'flex-start',
                borderColor: isActive ? color : 'rgba(156, 163, 175, 0.2)',
                backgroundColor: isActive ? alpha(color, 0.15) : 'transparent',
                color: isActive ? color : 'text.secondary',
                '&:hover': {
                    borderColor: color,
                    backgroundColor: alpha(color, 0.1),
                },
            }}
        >
            {label}
        </Button>
    );
}

export default function DocumentViewerPage() {
    const router = useRouter();
    const params = useParams();
    const [activeTab, setActiveTab] = useState(0);
    const [zoom, setZoom] = useState(100);
    const [notes, setNotes] = useState('');

    // Get document from mock data
    const documentId = params?.id as string;
    const document = mockDocuments.find((doc) => doc.id === documentId) || mockDocuments[0];
    const [status, setStatus] = useState<Document['status']>(document.status);

    const handleStatusChange = (newStatus: Document['status']) => {
        setStatus(newStatus);
    };

    const statusButtons = [
        { status: 'responsive' as const, label: 'Responsive', icon: <ResponsiveIcon />, color: '#4CAF50' },
        { status: 'not_responsive' as const, label: 'Not Responsive', icon: <NotResponsiveIcon />, color: '#F44336' },
        { status: 'privileged' as const, label: 'Privileged', icon: <PrivilegedIcon />, color: '#9C27B0' },
        { status: 'confidential' as const, label: 'Confidential', icon: <ConfidentialIcon />, color: '#FF9800' },
    ];

    return (
        <Box sx={{ py: 2, height: 'calc(100vh - 100px)' }}>
            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <IconButton onClick={() => router.back()}>
                    <BackIcon />
                </IconButton>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {document.title}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {document.custodian}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            •
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {document.dateModified}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            •
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {document.size}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton>
                        <BookmarkIcon />
                    </IconButton>
                    <IconButton>
                        <DownloadIcon />
                    </IconButton>
                    <IconButton>
                        <PrintIcon />
                    </IconButton>
                    <IconButton>
                        <ShareIcon />
                    </IconButton>
                </Box>
            </Box>

            {/* Main Content */}
            <Grid container spacing={3} sx={{ height: 'calc(100% - 80px)' }}>
                {/* Document Viewer */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        {/* Viewer Toolbar */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                px: 2,
                                py: 1,
                                borderBottom: '1px solid',
                                borderColor: 'rgba(156, 163, 175, 0.1)',
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <IconButton size="small" disabled>
                                    <PrevIcon />
                                </IconButton>
                                <Typography variant="body2">Page 1 of 1</Typography>
                                <IconButton size="small" disabled>
                                    <NextIcon />
                                </IconButton>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <IconButton size="small" onClick={() => setZoom(Math.max(50, zoom - 10))}>
                                    <ZoomOutIcon />
                                </IconButton>
                                <Typography variant="body2" sx={{ minWidth: 50, textAlign: 'center' }}>
                                    {zoom}%
                                </Typography>
                                <IconButton size="small" onClick={() => setZoom(Math.min(200, zoom + 10))}>
                                    <ZoomInIcon />
                                </IconButton>
                                <IconButton size="small">
                                    <FullscreenIcon />
                                </IconButton>
                            </Box>
                        </Box>

                        {/* Document Content */}
                        <Box
                            sx={{
                                flex: 1,
                                overflow: 'auto',
                                p: 4,
                                backgroundColor: 'rgba(31, 41, 55, 0.3)',
                                display: 'flex',
                                justifyContent: 'center',
                            }}
                        >
                            <Paper
                                elevation={4}
                                sx={{
                                    width: '100%',
                                    maxWidth: 800,
                                    minHeight: 1000,
                                    p: 6,
                                    backgroundColor: '#fff',
                                    color: '#1a1a1a',
                                    transform: `scale(${zoom / 100})`,
                                    transformOrigin: 'top center',
                                    transition: 'transform 0.2s ease',
                                }}
                            >
                                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#1a1a1a' }}>
                                    {document.title.replace(/\.[^/.]+$/, '')}
                                </Typography>

                                <Typography variant="body2" sx={{ color: '#666', mb: 4 }}>
                                    Document ID: {document.id} | Created: {document.dateCreated} | Modified: {document.dateModified}
                                </Typography>

                                <Divider sx={{ mb: 3 }} />

                                <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#333', mb: 2 }}>
                                    {document.snippet || 'This is the document content preview area.'}
                                </Typography>

                                <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#333', mb: 2 }}>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                                    exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                </Typography>

                                <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#333', mb: 2 }}>
                                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                                    fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                                    culpa qui officia deserunt mollit anim id est laborum.
                                </Typography>

                                <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#333' }}>
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
                                    laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
                                    architecto beatae vitae dicta sunt explicabo.
                                </Typography>
                            </Paper>
                        </Box>
                    </Card>
                </Grid>

                {/* Right Sidebar */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
                        {/* Quick Tags */}
                        <Card>
                            <CardContent>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                                    Document Classification
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    {statusButtons.map((btn) => (
                                        <TagButton
                                            key={btn.status}
                                            label={btn.label}
                                            icon={btn.icon}
                                            color={btn.color}
                                            isActive={status === btn.status}
                                            onClick={() => handleStatusChange(btn.status)}
                                        />
                                    ))}
                                </Box>
                            </CardContent>
                        </Card>

                        {/* Metadata & Notes Tabs */}
                        <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <Tabs
                                value={activeTab}
                                onChange={(_, v) => setActiveTab(v)}
                                sx={{
                                    borderBottom: '1px solid',
                                    borderColor: 'rgba(156, 163, 175, 0.1)',
                                    '& .MuiTab-root': {
                                        fontSize: '0.85rem',
                                        textTransform: 'none',
                                    },
                                }}
                            >
                                <Tab label="Metadata" />
                                <Tab label="Notes" />
                                <Tab label="Related" />
                            </Tabs>

                            <Box sx={{ flex: 1, overflow: 'auto' }}>
                                {activeTab === 0 && (
                                    <List dense>
                                        <ListItem>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <DocIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="File Type"
                                                secondary={document.fileType.toUpperCase()}
                                                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                                secondaryTypographyProps={{ variant: 'body2' }}
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <PersonIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Custodian"
                                                secondary={document.custodian}
                                                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                                secondaryTypographyProps={{ variant: 'body2' }}
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <DateIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Date Created"
                                                secondary={document.dateCreated}
                                                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                                secondaryTypographyProps={{ variant: 'body2' }}
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <DateIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Date Modified"
                                                secondary={document.dateModified}
                                                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                                secondaryTypographyProps={{ variant: 'body2' }}
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <AttachIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="File Size"
                                                secondary={document.size}
                                                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                                secondaryTypographyProps={{ variant: 'body2' }}
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon sx={{ minWidth: 40 }}>
                                                <FolderIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Matter"
                                                secondary={`Matter ${document.matterId}`}
                                                primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                                                secondaryTypographyProps={{ variant: 'body2' }}
                                            />
                                        </ListItem>
                                        <Divider sx={{ my: 1 }} />
                                        <ListItem>
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                                {document.tags.map((tag) => (
                                                    <Chip
                                                        key={tag}
                                                        label={tag}
                                                        size="small"
                                                        sx={{
                                                            backgroundColor: alpha('#4F8CFF', 0.1),
                                                            color: 'primary.light',
                                                            fontSize: '0.75rem',
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        </ListItem>
                                    </List>
                                )}

                                {activeTab === 1 && (
                                    <Box sx={{ p: 2 }}>
                                        <TextField
                                            multiline
                                            rows={8}
                                            fullWidth
                                            placeholder="Add notes about this document..."
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    fontSize: '0.9rem',
                                                },
                                            }}
                                        />
                                        <Button
                                            variant="contained"
                                            size="small"
                                            sx={{ mt: 2 }}
                                            disabled={!notes.trim()}
                                        >
                                            Save Notes
                                        </Button>
                                    </Box>
                                )}

                                {activeTab === 2 && (
                                    <Box sx={{ p: 2 }}>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            Related documents will appear here based on content similarity and metadata.
                                        </Typography>
                                    </Box>
                                )}
                            </Box>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}
