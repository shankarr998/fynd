'use client';
import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  IconButton,
  Button,
  alpha,
} from '@mui/material';
import {
  Description as DocumentIcon,
  CheckCircle as ReviewedIcon,
  PendingActions as PendingIcon,
  Folder as MatterIcon,
  TrendingUp as TrendIcon,
  ArrowForward as ArrowIcon,
  MoreVert as MoreIcon,
} from '@mui/icons-material';
import { dashboardStats, mockMatters } from '@/lib/mockData';
import { useRouter } from 'next/navigation';
import { useThemeMode } from '@/theme/ThemeProvider';

// Stat Card Component
interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  gradient: string;
}

function StatCard({ title, value, icon, trend, trendUp, gradient }: StatCardProps) {
  const { mode } = useThemeMode();

  return (
    <Card
      sx={{
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px) scale(1.01)',
        },
      }}
    >
      {/* Gradient accent at top */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: gradient,
        }}
      />
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', mb: 0.5, fontWeight: 500, opacity: 0.8 }}
            >
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.02em' }}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
            {trend && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <TrendIcon
                  fontSize="small"
                  sx={{
                    color: trendUp ? 'success.main' : 'error.main',
                    transform: trendUp ? 'none' : 'rotate(180deg)',
                    fontSize: 16,
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: trendUp ? 'success.main' : 'error.main', fontWeight: 600 }}
                >
                  {trend}
                </Typography>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 4,
              background: gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 8px 24px ${alpha('#000', 0.2)}`,
              border: `1px solid ${alpha('#fff', 0.2)}`,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

// Activity Chart Component
function ActivityChart() {
  const { mode } = useThemeMode();
  const maxValue = Math.max(...dashboardStats.weeklyActivity.map((d) => d.reviewed));

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 120 }}>
      {dashboardStats.weeklyActivity.map((day, index) => (
        <Box
          key={day.day}
          sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}
        >
          <Box
            sx={{
              width: '100%',
              height: (day.reviewed / maxValue) * 100,
              borderRadius: 2,
              background:
                index === 4
                  ? mode === 'dark'
                    ? 'linear-gradient(180deg, #0A84FF 0%, #5E5CE6 100%)'
                    : 'linear-gradient(180deg, #007AFF 0%, #5856D6 100%)'
                  : mode === 'dark'
                    ? 'linear-gradient(180deg, rgba(10, 132, 255, 0.4) 0%, rgba(94, 92, 230, 0.2) 100%)'
                    : 'linear-gradient(180deg, rgba(0, 122, 255, 0.3) 0%, rgba(88, 86, 214, 0.15) 100%)',
              transition: 'all 0.3s ease',
              boxShadow: index === 4 ? `0 4px 16px ${alpha('#007AFF', 0.3)}` : 'none',
              '&:hover': {
                background: mode === 'dark'
                  ? 'linear-gradient(180deg, #0A84FF 0%, #5E5CE6 100%)'
                  : 'linear-gradient(180deg, #007AFF 0%, #5856D6 100%)',
              },
            }}
          />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            {day.day}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { mode } = useThemeMode();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: alpha('#34C759', 0.12), color: mode === 'dark' ? '#30D158' : '#34C759' };
      case 'on_hold':
        return { bg: alpha('#FF9500', 0.12), color: mode === 'dark' ? '#FF9F0A' : '#FF9500' };
      case 'closed':
        return { bg: alpha('#8E8E93', 0.12), color: '#8E8E93' };
      default:
        return { bg: alpha('#8E8E93', 0.12), color: '#8E8E93' };
    }
  };

  const primaryGradient = mode === 'dark'
    ? 'linear-gradient(135deg, #0A84FF 0%, #0066CC 100%)'
    : 'linear-gradient(135deg, #007AFF 0%, #0055CC 100%)';

  const successGradient = mode === 'dark'
    ? 'linear-gradient(135deg, #30D158 0%, #28A745 100%)'
    : 'linear-gradient(135deg, #34C759 0%, #28A745 100%)';

  const warningGradient = mode === 'dark'
    ? 'linear-gradient(135deg, #FF9F0A 0%, #FF8500 100%)'
    : 'linear-gradient(135deg, #FF9500 0%, #E68600 100%)';

  const purpleGradient = mode === 'dark'
    ? 'linear-gradient(135deg, #5E5CE6 0%, #4B49B8 100%)'
    : 'linear-gradient(135deg, #5856D6 0%, #4644AB 100%)';

  return (
    <Box sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, letterSpacing: '-0.02em' }}>
          Welcome back, John 👋
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', opacity: 0.8 }}>
          Here&apos;s what&apos;s happening with your matters today.
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Documents"
            value={dashboardStats.totalDocuments}
            icon={<DocumentIcon sx={{ color: '#fff' }} />}
            gradient={primaryGradient}
            trend="+12.5% from last week"
            trendUp
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Documents Reviewed"
            value={dashboardStats.documentsReviewed}
            icon={<ReviewedIcon sx={{ color: '#fff' }} />}
            gradient={successGradient}
            trend="+8.3% from last week"
            trendUp
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Pending Review"
            value={dashboardStats.pendingReview}
            icon={<PendingIcon sx={{ color: '#fff' }} />}
            gradient={warningGradient}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Active Matters"
            value={dashboardStats.activeMatters}
            icon={<MatterIcon sx={{ color: '#fff' }} />}
            gradient={purpleGradient}
          />
        </Grid>
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Review Progress */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Review Progress
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', opacity: 0.8 }}>
                    Overall document review completion
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    background: mode === 'dark'
                      ? 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)'
                      : 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {dashboardStats.reviewProgress}%
                </Typography>
              </Box>

              <Box sx={{ mb: 4 }}>
                <LinearProgress
                  variant="determinate"
                  value={dashboardStats.reviewProgress}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    '& .MuiLinearProgress-bar': {
                      background: mode === 'dark'
                        ? 'linear-gradient(90deg, #0A84FF 0%, #5E5CE6 100%)'
                        : 'linear-gradient(90deg, #007AFF 0%, #5856D6 100%)',
                    },
                  }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {dashboardStats.documentsReviewed.toLocaleString()} reviewed
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {dashboardStats.pendingReview.toLocaleString()} remaining
                  </Typography>
                </Box>
              </Box>

              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                This Week&apos;s Activity
              </Typography>
              <ActivityChart />
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Recent Activity
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {dashboardStats.recentActivity.map((activity, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      gap: 2,
                      p: 1.5,
                      borderRadius: 3,
                      background: mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.04)'
                        : 'rgba(0, 0, 0, 0.02)',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        background: mode === 'dark'
                          ? 'rgba(10, 132, 255, 0.1)'
                          : 'rgba(0, 122, 255, 0.08)',
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        fontSize: '0.8rem',
                        background: mode === 'dark'
                          ? 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)'
                          : 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                        boxShadow: `0 2px 8px ${alpha('#007AFF', 0.25)}`,
                      }}
                    >
                      {activity.user
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {activity.action}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'text.secondary',
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {activity.document}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.7 }}>
                        {activity.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Active Matters */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Active Matters
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', opacity: 0.8 }}>
                    Your currently active cases and their progress
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowIcon />}
                  onClick={() => router.push('/matters')}
                >
                  View All
                </Button>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Matter Name</TableCell>
                      <TableCell>Client</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Documents</TableCell>
                      <TableCell>Progress</TableCell>
                      <TableCell>Due Date</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockMatters.slice(0, 4).map((matter) => {
                      const progress = Math.round((matter.reviewedCount / matter.documentCount) * 100);
                      const statusColors = getStatusColor(matter.status);

                      return (
                        <TableRow
                          key={matter.id}
                          sx={{
                            '&:hover': {
                              background: mode === 'dark'
                                ? 'rgba(10, 132, 255, 0.05)'
                                : 'rgba(0, 122, 255, 0.04)',
                            },
                          }}
                        >
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {matter.name}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                              {matter.client}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={matter.status.replace('_', ' ').toUpperCase()}
                              size="small"
                              sx={{
                                backgroundColor: statusColors.bg,
                                color: statusColors.color,
                                fontWeight: 600,
                                fontSize: '0.7rem',
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">{matter.documentCount.toLocaleString()}</Typography>
                          </TableCell>
                          <TableCell sx={{ minWidth: 150 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box sx={{ flex: 1 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={progress}
                                  sx={{
                                    height: 6,
                                    borderRadius: 3,
                                  }}
                                />
                              </Box>
                              <Typography variant="caption" sx={{ color: 'text.secondary', minWidth: 35 }}>
                                {progress}%
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                              {new Date(matter.dueDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <IconButton size="small">
                              <MoreIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
