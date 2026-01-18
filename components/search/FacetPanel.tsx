'use client';
import React from 'react';
import {
    Box,
    Paper,
    Typography,
    Checkbox,
    FormControlLabel,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Chip,
    alpha,
} from '@mui/material';
import { ExpandMore as ExpandIcon } from '@mui/icons-material';
import { SearchFacet } from '@/lib/mockData';
import { useThemeMode } from '@/theme/ThemeProvider';

interface FacetPanelProps {
    facets: SearchFacet[];
    selectedFacets: Record<string, string[]>;
    onFacetChange: (facetName: string, value: string) => void;
}

export default function FacetPanel({ facets, selectedFacets, onFacetChange }: FacetPanelProps) {
    const { mode } = useThemeMode();

    const isSelected = (facetName: string, value: string) => {
        return selectedFacets[facetName]?.includes(value) || false;
    };

    return (
        <Paper
            sx={{
                borderRadius: 4,
                overflow: 'hidden',
            }}
        >
            <Box
                sx={{
                    p: 2.5,
                    borderBottom: `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
                }}
            >
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Filter Results
                </Typography>
            </Box>

            {facets.map((facet, index) => (
                <Accordion
                    key={facet.name}
                    defaultExpanded={index < 3}
                    disableGutters
                    elevation={0}
                    sx={{
                        backgroundColor: 'transparent',
                        '&:before': { display: 'none' },
                        '&.Mui-expanded': { margin: 0 },
                    }}
                >
                    <AccordionSummary
                        expandIcon={<ExpandIcon sx={{ color: 'text.secondary' }} />}
                        sx={{
                            px: 2.5,
                            py: 1,
                            minHeight: 48,
                            borderBottom: `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)'}`,
                            '&.Mui-expanded': { minHeight: 48 },
                            '& .MuiAccordionSummary-content': { margin: '8px 0' },
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {facet.name}
                            </Typography>
                            {selectedFacets[facet.name]?.length > 0 && (
                                <Chip
                                    label={selectedFacets[facet.name].length}
                                    size="small"
                                    sx={{
                                        height: 18,
                                        fontSize: '0.65rem',
                                        fontWeight: 600,
                                        background: mode === 'dark'
                                            ? 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)'
                                            : 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                                        color: '#fff',
                                    }}
                                />
                            )}
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 2.5, py: 1.5 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            {facet.values.map((item) => (
                                <Box
                                    key={item.value}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        p: 0.75,
                                        borderRadius: 2,
                                        transition: 'background-color 0.2s ease',
                                        '&:hover': {
                                            background: mode === 'dark'
                                                ? 'rgba(10, 132, 255, 0.08)'
                                                : 'rgba(0, 122, 255, 0.06)',
                                        },
                                    }}
                                >
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                size="small"
                                                checked={isSelected(facet.name, item.value)}
                                                onChange={() => onFacetChange(facet.name, item.value)}
                                                sx={{
                                                    padding: 0.5,
                                                    '& .MuiSvgIcon-root': { fontSize: 18 },
                                                    color: 'text.secondary',
                                                    '&.Mui-checked': {
                                                        color: 'primary.main',
                                                    },
                                                }}
                                            />
                                        }
                                        label={
                                            <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                                                {item.value}
                                            </Typography>
                                        }
                                        sx={{ margin: 0, flex: 1 }}
                                    />
                                    <Chip
                                        label={item.count.toLocaleString()}
                                        size="small"
                                        sx={{
                                            height: 20,
                                            fontSize: '0.7rem',
                                            fontWeight: 500,
                                            background: mode === 'dark'
                                                ? 'rgba(255, 255, 255, 0.08)'
                                                : 'rgba(0, 0, 0, 0.05)',
                                            color: 'text.secondary',
                                        }}
                                    />
                                </Box>
                            ))}
                        </Box>
                    </AccordionDetails>
                </Accordion>
            ))}
        </Paper>
    );
}
