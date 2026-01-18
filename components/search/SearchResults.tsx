'use client';
import React from 'react';
import {
    Box,
    Card,
    Typography,
    Chip,
    Checkbox,
    IconButton,
    Tooltip,
    alpha,
} from '@mui/material';
import {
    Description as DocIcon,
    PictureAsPdf as PdfIcon,
    InsertDriveFile as FileIcon,
    Email as EmailIcon,
    TableChart as ExcelIcon,
    Slideshow as PptIcon,
    FolderZip as ZipIcon,
    Visibility as ViewIcon,
    BookmarkBorder as BookmarkIcon,
    MoreVert as MoreIcon,
} from '@mui/icons-material';
import { Document } from '@/lib/mockData';
import { useRouter } from 'next/navigation';
import { useThemeMode } from '@/theme/ThemeProvider';

interface SearchResultsProps {
    results: Document[];
    selectedIds: string[];
    onSelectDocument: (docId: string) => void;
    highlightTerms?: string[];
}

const getFileIcon = (fileType: string) => {
    switch (fileType.toLowerCase()) {
        case 'pdf':
            return <PdfIcon sx={{ color: '#FF3B30' }} />;
        case 'docx':
        case 'doc':
            return <DocIcon sx={{ color: '#007AFF' }} />;
        case 'xlsx':
        case 'xls':
            return <ExcelIcon sx={{ color: '#34C759' }} />;
        case 'pptx':
        case 'ppt':
            return <PptIcon sx={{ color: '#FF9500' }} />;
        case 'eml':
        case 'msg':
            return <EmailIcon sx={{ color: '#5856D6' }} />;
        case 'zip':
            return <ZipIcon sx={{ color: '#8E8E93' }} />;
        default:
            return <FileIcon sx={{ color: '#8E8E93' }} />;
    }
};

export default function SearchResults({
    results,
    selectedIds,
    onSelectDocument,
    highlightTerms = [],
}: SearchResultsProps) {
    const router = useRouter();
    const { mode } = useThemeMode();

    const getStatusChip = (status: Document['status']) => {
        const statusConfig: Record<Document['status'], { label: string; color: string; bg: string }> = {
            unreviewed: {
                label: 'Unreviewed',
                color: '#8E8E93',
                bg: mode === 'dark' ? 'rgba(142, 142, 147, 0.15)' : 'rgba(142, 142, 147, 0.12)',
            },
            responsive: {
                label: 'Responsive',
                color: mode === 'dark' ? '#30D158' : '#34C759',
                bg: mode === 'dark' ? 'rgba(48, 209, 88, 0.15)' : 'rgba(52, 199, 89, 0.12)',
            },
            not_responsive: {
                label: 'Not Responsive',
                color: mode === 'dark' ? '#FF453A' : '#FF3B30',
                bg: mode === 'dark' ? 'rgba(255, 69, 58, 0.15)' : 'rgba(255, 59, 48, 0.12)',
            },
            privileged: {
                label: 'Privileged',
                color: mode === 'dark' ? '#5E5CE6' : '#5856D6',
                bg: mode === 'dark' ? 'rgba(94, 92, 230, 0.15)' : 'rgba(88, 86, 214, 0.12)',
            },
            confidential: {
                label: 'Confidential',
                color: mode === 'dark' ? '#FF9F0A' : '#FF9500',
                bg: mode === 'dark' ? 'rgba(255, 159, 10, 0.15)' : 'rgba(255, 149, 0, 0.12)',
            },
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
                    height: 22,
                    border: `1px solid ${alpha(config.color, 0.2)}`,
                }}
            />
        );
    };

    const highlightText = (text: string) => {
        if (!highlightTerms.length || !text) return text;

        const regex = new RegExp(`(${highlightTerms.join('|')})`, 'gi');
        const parts = text.split(regex);

        return parts.map((part, index) =>
            highlightTerms.some((term) => part.toLowerCase() === term.toLowerCase()) ? (
                <Box
                    key={index}
                    component="span"
                    sx={{
                        backgroundColor: mode === 'dark' ? 'rgba(255, 214, 10, 0.3)' : 'rgba(255, 204, 0, 0.4)',
                        padding: '0 2px',
                        borderRadius: 0.5,
                    }}
                >
                    {part}
                </Box>
            ) : (
                part
            )
        );
    };

    if (results.length === 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 8,
                    textAlign: 'center',
                }}
            >
                <DocIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.4 }} />
                <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1, fontWeight: 600 }}>
                    No documents found
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', opacity: 0.7 }}>
                    Try adjusting your search terms or filters
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {results.map((doc) => (
                <Card
                    key={doc.id}
                    sx={{
                        p: 2.5,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: selectedIds.includes(doc.id)
                            ? `2px solid ${mode === 'dark' ? '#0A84FF' : '#007AFF'}`
                            : '2px solid transparent',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                        },
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        {/* Checkbox */}
                        <Checkbox
                            size="small"
                            checked={selectedIds.includes(doc.id)}
                            onChange={() => onSelectDocument(doc.id)}
                            sx={{
                                alignSelf: 'flex-start',
                                mt: 0.5,
                                '& .MuiSvgIcon-root': { fontSize: 20 },
                            }}
                        />

                        {/* File Icon */}
                        <Box
                            sx={{
                                width: 44,
                                height: 44,
                                borderRadius: 3,
                                background: mode === 'dark'
                                    ? 'rgba(255, 255, 255, 0.06)'
                                    : 'rgba(0, 0, 0, 0.04)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}
                        >
                            {getFileIcon(doc.fileType)}
                        </Box>

                        {/* Content */}
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 600,
                                            cursor: 'pointer',
                                            transition: 'color 0.2s ease',
                                            '&:hover': { color: 'primary.main' },
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                        }}
                                        onClick={() => router.push(`/documents/${doc.id}`)}
                                    >
                                        {highlightText(doc.title)}
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            {doc.custodian}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.6 }}>
                                            •
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            {doc.dateModified}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.6 }}>
                                            •
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                            {doc.size}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                                    {getStatusChip(doc.status)}
                                    <Tooltip title="Quick View">
                                        <IconButton
                                            size="small"
                                            onClick={() => router.push(`/documents/${doc.id}`)}
                                            sx={{
                                                borderRadius: 2,
                                                '&:hover': {
                                                    background: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                                                },
                                            }}
                                        >
                                            <ViewIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Bookmark">
                                        <IconButton
                                            size="small"
                                            sx={{
                                                borderRadius: 2,
                                                '&:hover': {
                                                    background: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                                                },
                                            }}
                                        >
                                            <BookmarkIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <IconButton
                                        size="small"
                                        sx={{
                                            borderRadius: 2,
                                            '&:hover': {
                                                background: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                                            },
                                        }}
                                    >
                                        <MoreIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>

                            {/* Snippet */}
                            {doc.snippet && (
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: 'text.secondary',
                                        mt: 1.5,
                                        fontSize: '0.85rem',
                                        lineHeight: 1.6,
                                        overflow: 'hidden',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                    }}
                                >
                                    {highlightText(doc.snippet)}
                                </Typography>
                            )}

                            {/* Tags */}
                            {doc.tags.length > 0 && (
                                <Box sx={{ display: 'flex', gap: 0.75, mt: 1.5, flexWrap: 'wrap' }}>
                                    {doc.tags.map((tag) => (
                                        <Chip
                                            key={tag}
                                            label={tag}
                                            size="small"
                                            sx={{
                                                height: 22,
                                                fontSize: '0.7rem',
                                                fontWeight: 500,
                                            }}
                                        />
                                    ))}
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Card>
            ))}
        </Box>
    );
}
