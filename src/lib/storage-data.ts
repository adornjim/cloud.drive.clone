export type TagColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'pink';

export interface FileTag {
  id: string;
  name: string;
  color: TagColor;
}

export interface FileVersion {
  id: string;
  version: number;
  date: string;
  size: string;
  author: string;
  changes: string;
}

export interface StorageFile {
  id: string;
  name: string;
  type: 'file' | 'folder' | 'image' | 'document' | 'markdown' | 'video' | 'archive';
  size: string;
  modified: string;
  tags: TagColor[];
  isVault?: boolean;
  versions?: FileVersion[];
  content?: string;
}

export const TAGS: FileTag[] = [
  { id: '1', name: 'Important', color: 'red' },
  { id: '2', name: 'Work', color: 'orange' },
  { id: '3', name: 'Personal', color: 'yellow' },
  { id: '4', name: 'Archive', color: 'green' },
  { id: '5', name: 'Shared', color: 'blue' },
  { id: '6', name: 'Project', color: 'purple' },
  { id: '7', name: 'Draft', color: 'pink' },
];

export const SAMPLE_FILES: StorageFile[] = [
  {
    id: '1',
    name: 'Project Roadmap.md',
    type: 'markdown',
    size: '12 KB',
    modified: '2 hours ago',
    tags: ['red', 'purple'],
    versions: [
      { id: 'v4', version: 4, date: '2 hours ago', size: '12 KB', author: 'You', changes: 'Added Q3 milestones' },
      { id: 'v3', version: 3, date: '1 day ago', size: '10 KB', author: 'You', changes: 'Updated timeline' },
      { id: 'v2', version: 2, date: '3 days ago', size: '8 KB', author: 'Alex', changes: 'Added team assignments' },
      { id: 'v1', version: 1, date: '1 week ago', size: '4 KB', author: 'You', changes: 'Initial draft' },
    ],
    content: `# Project Roadmap 2026

## Q1 Goals
- [x] Launch MVP
- [x] Onboard first 100 users
- [ ] Implement analytics dashboard

## Q2 Goals
- [ ] Mobile app release
- [ ] API v2 documentation
- [ ] Performance optimization

## Team
| Role | Person | Status |
|------|--------|--------|
| Lead | Sarah | Active |
| Dev  | Alex   | Active |
| Design | Maya | On Leave |

> "The best way to predict the future is to create it." — Peter Drucker

\`\`\`typescript
const roadmap = {
  version: '2.0',
  status: 'in-progress'
};
\`\`\`
`,
  },
  {
    id: '2',
    name: 'Design Assets',
    type: 'folder',
    size: '2.4 GB',
    modified: '5 hours ago',
    tags: ['purple', 'orange'],
  },
  {
    id: '3',
    name: 'hero-banner.png',
    type: 'image',
    size: '4.2 MB',
    modified: '1 day ago',
    tags: ['blue'],
    versions: [
      { id: 'v2', version: 2, date: '1 day ago', size: '4.2 MB', author: 'Maya', changes: 'Updated gradient colors' },
      { id: 'v1', version: 1, date: '5 days ago', size: '3.8 MB', author: 'Maya', changes: 'Initial design' },
    ],
  },
  {
    id: '4',
    name: 'API Documentation.md',
    type: 'markdown',
    size: '28 KB',
    modified: '3 days ago',
    tags: ['orange', 'green'],
    content: `# API Documentation

## Authentication
All API requests require a Bearer token in the Authorization header.

\`\`\`bash
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.example.com/v2/data
\`\`\`

## Endpoints

### GET /users
Returns a list of all users.

### POST /users
Creates a new user.

**Request Body:**
\`\`\`json
{
  "name": "John Doe",
  "email": "john@example.com"
}
\`\`\`

## Rate Limits
- **Free tier**: 100 requests/hour
- **Pro tier**: 10,000 requests/hour
`,
  },
  {
    id: '5',
    name: 'Financial Report Q1.pdf',
    type: 'document',
    size: '1.8 MB',
    modified: '1 week ago',
    tags: ['red', 'yellow'],
  },
  {
    id: '6',
    name: 'product-demo.mp4',
    type: 'video',
    size: '156 MB',
    modified: '2 weeks ago',
    tags: ['blue', 'purple'],
  },
  {
    id: '7',
    name: 'backup-2026.zip',
    type: 'archive',
    size: '890 MB',
    modified: '1 month ago',
    tags: ['green'],
  },
  {
    id: '8',
    name: 'Meeting Notes.md',
    type: 'markdown',
    size: '6 KB',
    modified: '4 hours ago',
    tags: ['pink', 'orange'],
    content: `# Meeting Notes — March 28

## Attendees
- Sarah (PM)
- Alex (Dev)
- Jordan (QA)

## Agenda
1. Sprint review
2. Bug triage
3. Next sprint planning

## Action Items
- [ ] Alex: Fix auth token refresh
- [ ] Jordan: Write E2E tests for onboarding
- [ ] Sarah: Update stakeholder report

## Notes
The new caching layer reduced API response times by **42%**. Team agreed to prioritize mobile responsiveness for the next sprint.
`,
  },
];

export const VAULT_FILES: StorageFile[] = [
  {
    id: 'v1',
    name: 'credentials.enc',
    type: 'document',
    size: '2 KB',
    modified: '1 day ago',
    tags: ['red'],
    isVault: true,
  },
  {
    id: 'v2',
    name: 'private-keys.pem',
    type: 'file',
    size: '4 KB',
    modified: '3 days ago',
    tags: ['red'],
    isVault: true,
  },
  {
    id: 'v3',
    name: 'tax-returns-2025.pdf',
    type: 'document',
    size: '12 MB',
    modified: '2 weeks ago',
    tags: ['yellow', 'red'],
    isVault: true,
  },
];
