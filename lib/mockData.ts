export interface Document {
    id: string;
    title: string;
    fileType: string;
    custodian: string;
    dateCreated: string;
    dateModified: string;
    size: string;
    tags: string[];
    status: 'unreviewed' | 'responsive' | 'not_responsive' | 'privileged' | 'confidential';
    matterId: string;
    snippet?: string;
}

export interface Matter {
    id: string;
    name: string;
    description: string;
    client: string;
    status: 'active' | 'on_hold' | 'closed';
    documentCount: number;
    reviewedCount: number;
    createdAt: string;
    dueDate: string;
    custodians: string[];
}

export interface Custodian {
    id: string;
    name: string;
    email: string;
    department: string;
    documentCount: number;
}

export interface SearchFacet {
    name: string;
    values: { value: string; count: number }[];
}

// Mock Custodians
export const mockCustodians: Custodian[] = [
    { id: '1', name: 'John Smith', email: 'john.smith@acme.com', department: 'Engineering', documentCount: 1247 },
    { id: '2', name: 'Sarah Johnson', email: 'sarah.j@acme.com', department: 'Legal', documentCount: 892 },
    { id: '3', name: 'Michael Chen', email: 'm.chen@acme.com', department: 'Finance', documentCount: 654 },
    { id: '4', name: 'Emily Davis', email: 'emily.d@acme.com', department: 'Sales', documentCount: 423 },
    { id: '5', name: 'Robert Wilson', email: 'r.wilson@acme.com', department: 'HR', documentCount: 312 },
];

// Mock Matters
export const mockMatters: Matter[] = [
    {
        id: '1',
        name: 'SEC Investigation 2024',
        description: 'Securities and Exchange Commission inquiry regarding Q3 trading activities',
        client: 'ACME Corporation',
        status: 'active',
        documentCount: 15420,
        reviewedCount: 8750,
        createdAt: '2024-01-15',
        dueDate: '2024-06-30',
        custodians: ['John Smith', 'Michael Chen', 'Sarah Johnson'],
    },
    {
        id: '2',
        name: 'Patent Litigation - TechCorp',
        description: 'Patent infringement case regarding proprietary software algorithms',
        client: 'ACME Corporation',
        status: 'active',
        documentCount: 8932,
        reviewedCount: 6100,
        createdAt: '2024-02-20',
        dueDate: '2024-08-15',
        custodians: ['Emily Davis', 'John Smith'],
    },
    {
        id: '3',
        name: 'Employment Dispute - Davis',
        description: 'Wrongful termination claim review',
        client: 'ACME Corporation',
        status: 'on_hold',
        documentCount: 2341,
        reviewedCount: 2341,
        createdAt: '2023-11-05',
        dueDate: '2024-04-01',
        custodians: ['Robert Wilson', 'Sarah Johnson'],
    },
    {
        id: '4',
        name: 'Merger Due Diligence - GlobalTech',
        description: 'Documentation review for potential acquisition',
        client: 'ACME Corporation',
        status: 'active',
        documentCount: 22150,
        reviewedCount: 5420,
        createdAt: '2024-03-01',
        dueDate: '2024-09-30',
        custodians: ['Michael Chen', 'Sarah Johnson', 'Emily Davis', 'John Smith'],
    },
];

// Mock Documents
export const mockDocuments: Document[] = [
    {
        id: '1',
        title: 'Q3 Financial Report 2024.xlsx',
        fileType: 'xlsx',
        custodian: 'Michael Chen',
        dateCreated: '2024-09-15',
        dateModified: '2024-10-01',
        size: '2.4 MB',
        tags: ['financial', 'quarterly'],
        status: 'responsive',
        matterId: '1',
        snippet: '...total revenue increased by 15% compared to the previous quarter, with significant growth in the enterprise segment...',
    },
    {
        id: '2',
        title: 'Board Meeting Minutes - September.docx',
        fileType: 'docx',
        custodian: 'Sarah Johnson',
        dateCreated: '2024-09-20',
        dateModified: '2024-09-22',
        size: '156 KB',
        tags: ['board', 'meeting', 'confidential'],
        status: 'privileged',
        matterId: '1',
        snippet: '...discussed the proposed merger with GlobalTech and reviewed the preliminary financial projections...',
    },
    {
        id: '3',
        title: 'Email Thread - Project Alpha Discussion.eml',
        fileType: 'eml',
        custodian: 'John Smith',
        dateCreated: '2024-08-10',
        dateModified: '2024-08-12',
        size: '89 KB',
        tags: ['email', 'project'],
        status: 'responsive',
        matterId: '2',
        snippet: '...I believe we should reconsider the timeline for the patent filing given the recent developments...',
    },
    {
        id: '4',
        title: 'Software Architecture Diagram.pdf',
        fileType: 'pdf',
        custodian: 'John Smith',
        dateCreated: '2024-07-01',
        dateModified: '2024-07-15',
        size: '4.7 MB',
        tags: ['technical', 'diagram'],
        status: 'not_responsive',
        matterId: '2',
    },
    {
        id: '5',
        title: 'Employee Handbook - 2024 Edition.pdf',
        fileType: 'pdf',
        custodian: 'Robert Wilson',
        dateCreated: '2024-01-01',
        dateModified: '2024-01-15',
        size: '1.2 MB',
        tags: ['HR', 'policy'],
        status: 'unreviewed',
        matterId: '3',
    },
    {
        id: '6',
        title: 'Termination Letter - Davis.docx',
        fileType: 'docx',
        custodian: 'Robert Wilson',
        dateCreated: '2023-10-15',
        dateModified: '2023-10-15',
        size: '45 KB',
        tags: ['HR', 'termination', 'confidential'],
        status: 'responsive',
        matterId: '3',
        snippet: '...this letter serves as official notice of termination effective November 1st, 2023...',
    },
    {
        id: '7',
        title: 'Merger Agreement Draft v3.docx',
        fileType: 'docx',
        custodian: 'Sarah Johnson',
        dateCreated: '2024-03-15',
        dateModified: '2024-03-28',
        size: '890 KB',
        tags: ['merger', 'legal', 'draft'],
        status: 'privileged',
        matterId: '4',
        snippet: '...the parties agree to complete due diligence within 180 days of the execution date...',
    },
    {
        id: '8',
        title: 'Due Diligence Checklist.xlsx',
        fileType: 'xlsx',
        custodian: 'Michael Chen',
        dateCreated: '2024-03-10',
        dateModified: '2024-04-05',
        size: '234 KB',
        tags: ['merger', 'checklist'],
        status: 'unreviewed',
        matterId: '4',
    },
    {
        id: '9',
        title: 'Sales Projections 2024-2025.pptx',
        fileType: 'pptx',
        custodian: 'Emily Davis',
        dateCreated: '2024-02-28',
        dateModified: '2024-03-05',
        size: '5.6 MB',
        tags: ['sales', 'projection'],
        status: 'responsive',
        matterId: '4',
    },
    {
        id: '10',
        title: 'Slack Export - Engineering Team.zip',
        fileType: 'zip',
        custodian: 'John Smith',
        dateCreated: '2024-04-01',
        dateModified: '2024-04-01',
        size: '156 MB',
        tags: ['chat', 'export'],
        status: 'unreviewed',
        matterId: '1',
    },
];

// Mock Facets
export const mockFacets: SearchFacet[] = [
    {
        name: 'File Type',
        values: [
            { value: 'PDF', count: 4521 },
            { value: 'DOCX', count: 3892 },
            { value: 'XLSX', count: 2341 },
            { value: 'EML', count: 8932 },
            { value: 'PPTX', count: 892 },
            { value: 'ZIP', count: 234 },
        ],
    },
    {
        name: 'Custodian',
        values: [
            { value: 'John Smith', count: 1247 },
            { value: 'Sarah Johnson', count: 892 },
            { value: 'Michael Chen', count: 654 },
            { value: 'Emily Davis', count: 423 },
            { value: 'Robert Wilson', count: 312 },
        ],
    },
    {
        name: 'Status',
        values: [
            { value: 'Unreviewed', count: 12450 },
            { value: 'Responsive', count: 4521 },
            { value: 'Not Responsive', count: 3892 },
            { value: 'Privileged', count: 892 },
            { value: 'Confidential', count: 234 },
        ],
    },
    {
        name: 'Date Range',
        values: [
            { value: 'Last 7 Days', count: 523 },
            { value: 'Last 30 Days', count: 2341 },
            { value: 'Last 90 Days', count: 8932 },
            { value: 'Last Year', count: 15420 },
            { value: 'Older', count: 3421 },
        ],
    },
];

// Dashboard Stats
export const dashboardStats = {
    totalDocuments: 48743,
    documentsReviewed: 22611,
    pendingReview: 26132,
    activeMatters: 3,
    reviewProgress: 46.4,
    weeklyActivity: [
        { day: 'Mon', reviewed: 342 },
        { day: 'Tue', reviewed: 456 },
        { day: 'Wed', reviewed: 523 },
        { day: 'Thu', reviewed: 389 },
        { day: 'Fri', reviewed: 621 },
        { day: 'Sat', reviewed: 123 },
        { day: 'Sun', reviewed: 89 },
    ],
    recentActivity: [
        { action: 'Tagged as Responsive', document: 'Q3 Financial Report 2024.xlsx', user: 'John Doe', time: '2 min ago' },
        { action: 'Marked Privileged', document: 'Legal Opinion - Merger.docx', user: 'Jane Smith', time: '15 min ago' },
        { action: 'Added Comment', document: 'Email Thread - Alpha.eml', user: 'John Doe', time: '1 hour ago' },
        { action: 'Completed Review', document: 'Board Minutes Q2.docx', user: 'Mike Johnson', time: '2 hours ago' },
        { action: 'Exported Production Set', document: 'Production Set 12', user: 'Jane Smith', time: '3 hours ago' },
    ],
};
