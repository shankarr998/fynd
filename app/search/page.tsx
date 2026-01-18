'use client';
import React, { useState, useMemo } from 'react';
import {
    Box,
    Typography,
    Button,
    Menu,
    MenuItem,
    Chip,
    IconButton,
    Tooltip,
    Divider,
    alpha,
} from '@mui/material';
import {
    Sort as SortIcon,
    FilterList as FilterIcon,
    GridView as GridViewIcon,
    ViewList as ListViewIcon,
    Download as ExportIcon,
    Label as TagIcon,
    Delete as DeleteIcon,
} from '@mui/icons-material';
import SearchBar from '@/components/search/SearchBar';
import FacetPanel from '@/components/search/FacetPanel';
import SearchResults from '@/components/search/SearchResults';
import { mockDocuments, mockFacets } from '@/lib/mockData';

export default function SearchPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFacets, setSelectedFacets] = useState<Record<string, string[]>>({});
    const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
    const [sortAnchor, setSortAnchor] = useState<null | HTMLElement>(null);
    const [sortBy, setSortBy] = useState('relevance');

    const handleSearch = () => {
        console.log('Searching:', searchQuery);
    };

    const handleFacetChange = (facetName: string, value: string) => {
        setSelectedFacets((prev) => {
            const current = prev[facetName] || [];
            if (current.includes(value)) {
                return { ...prev, [facetName]: current.filter((v) => v !== value) };
            }
            return { ...prev, [facetName]: [...current, value] };
        });
    };

    const handleDocumentSelect = (docId: string) => {
        setSelectedDocIds((prev) =>
            prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
        );
    };

    const clearAllFacets = () => {
        setSelectedFacets({});
    };

    const activeFacetCount = Object.values(selectedFacets).flat().length;

    // Filter documents based on search query
    const filteredDocuments = useMemo(() => {
        if (!searchQuery.trim()) return mockDocuments;
        const query = searchQuery.toLowerCase();
        return mockDocuments.filter(
            (doc) =>
                doc.title.toLowerCase().includes(query) ||
                doc.snippet?.toLowerCase().includes(query) ||
                doc.custodian.toLowerCase().includes(query) ||
                doc.tags.some((tag) => tag.toLowerCase().includes(query))
        );
    }, [searchQuery]);

    // Extract search terms for highlighting
    const highlightTerms = useMemo(() => {
        if (!searchQuery.trim()) return [];
        return searchQuery
            .split(/\s+/)
            .filter((term) => term.length > 2 && !['AND', 'OR', 'NOT', 'NEAR'].includes(term.toUpperCase()));
    }, [searchQuery]);

    return (
        <Box sx={{ py: 2 }}>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Document Search
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    Search across all documents using keywords, Boolean operators, and advanced filters
                </Typography>
            </Box>

            {/* Search Bar */}
            <Box sx={{ mb: 3 }}>
                <SearchBar value={searchQuery} onChange={setSearchQuery} onSearch={handleSearch} />
            </Box>

            {/* Results Area */}
            <Box sx={{ display: 'flex', gap: 3 }}>
                {/* Facet Panel */}
                <Box sx={{ width: 280, flexShrink: 0 }}>
                    {activeFacetCount > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Chip
                                label={`${activeFacetCount} filter${activeFacetCount > 1 ? 's' : ''} active`}
                                size="small"
                                color="primary"
                            />
                            <Button size="small" onClick={clearAllFacets} sx={{ fontSize: '0.75rem' }}>
                                Clear All
                            </Button>
                        </Box>
                    )}
                    <FacetPanel
                        facets={mockFacets}
                        selectedFacets={selectedFacets}
                        onFacetChange={handleFacetChange}
                    />
                </Box>

                {/* Results */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    {/* Results Header */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mb: 2,
                            pb: 2,
                            borderBottom: '1px solid',
                            borderColor: 'rgba(156, 163, 175, 0.1)',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                    {filteredDocuments.length.toLocaleString()}
                                </Box>{' '}
                                documents found
                            </Typography>
                            {selectedDocIds.length > 0 && (
                                <Chip
                                    label={`${selectedDocIds.length} selected`}
                                    size="small"
                                    onDelete={() => setSelectedDocIds([])}
                                    sx={{ backgroundColor: alpha('#4F8CFF', 0.1), color: 'primary.main' }}
                                />
                            )}
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {selectedDocIds.length > 0 && (
                                <>
                                    <Tooltip title="Tag Selected">
                                        <IconButton size="small">
                                            <TagIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Export Selected">
                                        <IconButton size="small">
                                            <ExportIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />
                                </>
                            )}

                            <Button
                                size="small"
                                startIcon={<SortIcon />}
                                onClick={(e) => setSortAnchor(e.currentTarget)}
                                sx={{ color: 'text.secondary' }}
                            >
                                Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                            </Button>
                            <Menu
                                anchorEl={sortAnchor}
                                open={Boolean(sortAnchor)}
                                onClose={() => setSortAnchor(null)}
                            >
                                {['relevance', 'date', 'custodian', 'size'].map((option) => (
                                    <MenuItem
                                        key={option}
                                        selected={sortBy === option}
                                        onClick={() => {
                                            setSortBy(option);
                                            setSortAnchor(null);
                                        }}
                                    >
                                        {option.charAt(0).toUpperCase() + option.slice(1)}
                                    </MenuItem>
                                ))}
                            </Menu>

                            <Tooltip title="List View">
                                <IconButton size="small" sx={{ color: 'primary.main' }}>
                                    <ListViewIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Grid View">
                                <IconButton size="small" sx={{ color: 'text.secondary' }}>
                                    <GridViewIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Box>

                    {/* Results List */}
                    <SearchResults
                        results={filteredDocuments}
                        selectedIds={selectedDocIds}
                        onSelectDocument={handleDocumentSelect}
                        highlightTerms={highlightTerms}
                    />
                </Box>
            </Box>
        </Box>
    );
}
