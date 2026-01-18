'use client';
import React, { useState } from 'react';
import {
    Box,
    TextField,
    InputAdornment,
    IconButton,
    Button,
    Typography,
    Chip,
    Collapse,
    Paper,
    alpha,
} from '@mui/material';
import {
    Search as SearchIcon,
    Tune as FilterIcon,
    History as HistoryIcon,
    Bookmark as SaveIcon,
    Clear as ClearIcon,
} from '@mui/icons-material';
import { useThemeMode } from '@/theme/ThemeProvider';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
}

const searchSuggestions = [
    'contract AND confidential',
    'merger NOT draft',
    'custodian:"John Smith"',
    'date:[2024-01-01 TO 2024-12-31]',
];

const recentSearches = [
    'SEC investigation documents',
    'email from:john.smith',
    'patent filing 2024',
];

export default function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [showHelpers, setShowHelpers] = useState(false);
    const { mode } = useThemeMode();

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            onSearch();
            setShowSuggestions(false);
        }
    };

    const handleClear = () => {
        onChange('');
    };

    const addBooleanOperator = (operator: string) => {
        onChange(value + (value ? ' ' : '') + operator + ' ');
    };

    const glassBackground = mode === 'dark'
        ? 'rgba(44, 44, 46, 0.65)'
        : 'rgba(255, 255, 255, 0.72)';

    const glassStroke = mode === 'dark'
        ? 'rgba(255, 255, 255, 0.1)'
        : 'rgba(0, 0, 0, 0.06)';

    return (
        <Box>
            {/* Main Search Input */}
            <Paper
                elevation={0}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    p: 1.5,
                    borderRadius: 4,
                    background: glassBackground,
                    backdropFilter: 'blur(40px) saturate(180%)',
                    border: `2px solid ${mode === 'dark' ? 'rgba(10, 132, 255, 0.3)' : 'rgba(0, 122, 255, 0.25)'}`,
                    boxShadow: mode === 'dark'
                        ? '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                        : '0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:focus-within': {
                        borderColor: 'primary.main',
                        boxShadow: mode === 'dark'
                            ? `0 0 0 4px ${alpha('#0A84FF', 0.15)}, 0 8px 32px rgba(0, 0, 0, 0.3)`
                            : `0 0 0 4px ${alpha('#007AFF', 0.12)}, 0 8px 32px rgba(0, 0, 0, 0.08)`,
                    },
                }}
            >
                <IconButton size="small" sx={{ color: 'text.secondary' }}>
                    <SearchIcon />
                </IconButton>

                <TextField
                    fullWidth
                    variant="standard"
                    placeholder='Search documents... Try: contract AND "merger agreement" OR patent'
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    InputProps={{
                        disableUnderline: true,
                        sx: {
                            fontSize: '1rem',
                            fontWeight: 400,
                            '& input::placeholder': {
                                color: 'text.secondary',
                                opacity: 0.7,
                            },
                        },
                        endAdornment: value && (
                            <InputAdornment position="end">
                                <IconButton size="small" onClick={handleClear}>
                                    <ClearIcon fontSize="small" />
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                <Button
                    variant="contained"
                    onClick={onSearch}
                    sx={{
                        minWidth: 100,
                        borderRadius: 3,
                        py: 1.2,
                    }}
                >
                    Search
                </Button>
            </Paper>

            {/* Boolean Operators & Tools */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', mr: 1, fontWeight: 500 }}>
                        Operators:
                    </Typography>
                    {['AND', 'OR', 'NOT', 'NEAR'].map((op) => (
                        <Chip
                            key={op}
                            label={op}
                            size="small"
                            onClick={() => addBooleanOperator(op)}
                            sx={{
                                fontWeight: 600,
                                fontSize: '0.7rem',
                                cursor: 'pointer',
                                background: mode === 'dark'
                                    ? 'rgba(10, 132, 255, 0.15)'
                                    : 'rgba(0, 122, 255, 0.1)',
                                color: 'primary.main',
                                border: `1px solid ${alpha(mode === 'dark' ? '#0A84FF' : '#007AFF', 0.3)}`,
                                '&:hover': {
                                    background: mode === 'dark'
                                        ? 'rgba(10, 132, 255, 0.25)'
                                        : 'rgba(0, 122, 255, 0.18)',
                                },
                            }}
                        />
                    ))}
                    <Chip
                        label='"exact phrase"'
                        size="small"
                        onClick={() => onChange(value + ' ""')}
                        sx={{
                            fontWeight: 500,
                            fontSize: '0.7rem',
                            cursor: 'pointer',
                            background: mode === 'dark'
                                ? 'rgba(48, 209, 88, 0.15)'
                                : 'rgba(52, 199, 89, 0.1)',
                            color: 'success.main',
                            border: `1px solid ${alpha(mode === 'dark' ? '#30D158' : '#34C759', 0.3)}`,
                            '&:hover': {
                                background: mode === 'dark'
                                    ? 'rgba(48, 209, 88, 0.25)'
                                    : 'rgba(52, 199, 89, 0.18)',
                            },
                        }}
                    />
                </Box>

                <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton
                        size="small"
                        onClick={() => setShowHelpers(!showHelpers)}
                        sx={{
                            color: showHelpers ? 'primary.main' : 'text.secondary',
                            borderRadius: 2,
                            background: showHelpers
                                ? mode === 'dark'
                                    ? 'rgba(10, 132, 255, 0.15)'
                                    : 'rgba(0, 122, 255, 0.1)'
                                : 'transparent',
                        }}
                    >
                        <FilterIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                        size="small"
                        sx={{
                            color: 'text.secondary',
                            borderRadius: 2,
                            '&:hover': { background: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)' },
                        }}
                    >
                        <HistoryIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                        size="small"
                        sx={{
                            color: 'text.secondary',
                            borderRadius: 2,
                            '&:hover': { background: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)' },
                        }}
                    >
                        <SaveIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>

            {/* Search Suggestions Dropdown */}
            <Collapse in={showSuggestions && !value}>
                <Paper
                    sx={{
                        mt: 1.5,
                        p: 2.5,
                        borderRadius: 3,
                    }}
                >
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: '0.05em' }}>
                        RECENT SEARCHES
                    </Typography>
                    <Box sx={{ mt: 1.5, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        {recentSearches.map((search, index) => (
                            <Box
                                key={index}
                                onClick={() => onChange(search)}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.5,
                                    p: 1.5,
                                    borderRadius: 2,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                        background: mode === 'dark'
                                            ? 'rgba(10, 132, 255, 0.1)'
                                            : 'rgba(0, 122, 255, 0.08)',
                                    },
                                }}
                            >
                                <HistoryIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                                <Typography variant="body2">{search}</Typography>
                            </Box>
                        ))}
                    </Box>

                    <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary', fontWeight: 600, mt: 3, display: 'block', letterSpacing: '0.05em' }}
                    >
                        EXAMPLE QUERIES
                    </Typography>
                    <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {searchSuggestions.map((suggestion, index) => (
                            <Chip
                                key={index}
                                label={suggestion}
                                size="small"
                                onClick={() => onChange(suggestion)}
                                sx={{
                                    fontSize: '0.75rem',
                                    cursor: 'pointer',
                                }}
                            />
                        ))}
                    </Box>
                </Paper>
            </Collapse>

            {/* Query Helpers */}
            <Collapse in={showHelpers}>
                <Paper
                    sx={{
                        mt: 2,
                        p: 2.5,
                        borderRadius: 3,
                        background: mode === 'dark'
                            ? 'rgba(10, 132, 255, 0.08)'
                            : 'rgba(0, 122, 255, 0.05)',
                        border: `1px solid ${mode === 'dark' ? 'rgba(10, 132, 255, 0.2)' : 'rgba(0, 122, 255, 0.15)'}`,
                    }}
                >
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                        Advanced Query Syntax
                    </Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2.5 }}>
                        <Box>
                            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                                Field Search
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                                custodian:&quot;John Smith&quot;
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                                Date Range
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                                date:[2024-01-01 TO 2024-06-30]
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                                Wildcards
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                                contr* (matches contract, contractor)
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                                Proximity
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                                &quot;merger agreement&quot;~5
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Collapse>
        </Box>
    );
}
