import { Note } from "@/types/note";

export const MOCK_USER_ID = "user-mock-001";

export const mockNotes: Note[] = [
  {
    id: "note-1",
    title: "Project Planning Q3",
    description:
      "Plan the Q3 product roadmap including feature prioritization, resource allocation, and milestone definitions. Key focus areas include user onboarding improvements and performance optimization across mobile and desktop platforms.",
    createdAt: "2026-05-01T09:00:00Z",
    updatedAt: "2026-05-15T14:30:00Z",
    userId: MOCK_USER_ID,
  },
  {
    id: "note-2",
    title: "Meeting Notes — Design Review",
    description:
      "Discussed new component library adoption, color system unification, and responsive breakpoints for the mobile app. Action items: update Figma components, share design tokens with engineering, schedule follow-up for next sprint.",
    createdAt: "2026-05-10T11:00:00Z",
    updatedAt: "2026-05-10T12:30:00Z",
    userId: MOCK_USER_ID,
  },
  {
    id: "note-3",
    title: "API Integration Checklist",
    description:
      "Endpoints to integrate: POST /auth/login, POST /auth/register, GET /notes, POST /notes, PUT /notes/:id, DELETE /notes/:id. Remember to handle JWT refresh tokens, error boundaries, and optimistic UI updates for CRUD operations.",
    createdAt: "2026-05-12T08:00:00Z",
    updatedAt: "2026-05-12T08:00:00Z",
    userId: MOCK_USER_ID,
  },
  {
    id: "note-4",
    title: "Ideas — Productivity App Features",
    description:
      "Potential features for v2: AI-powered note summarization, tag-based organization, collaborative editing, smart reminders, markdown rendering, full-text search, bulk export (PDF, Markdown, CSV), and public shareable links.",
    createdAt: "2026-05-18T16:45:00Z",
    updatedAt: "2026-05-20T10:00:00Z",
    userId: MOCK_USER_ID,
  },
  {
    id: "note-5",
    title: "Book Notes — Deep Work",
    description:
      "Key takeaways from Cal Newport: schedule deep work blocks daily, eliminate shallow distractions proactively, embrace productive boredom, consider quitting social media, and ruthlessly drain shallow commitments from your calendar.",
    createdAt: "2026-05-22T20:00:00Z",
    updatedAt: "2026-05-22T21:15:00Z",
    userId: MOCK_USER_ID,
  },
  {
    id: "note-6",
    title: "Sprint Retrospective",
    description:
      "What went well: team communication was excellent, we hit delivery velocity targets. Areas to improve: better story estimation for complex backend tasks, more thorough peer code reviews, and updating documentation before the sprint ends.",
    createdAt: "2026-05-25T15:00:00Z",
    updatedAt: "2026-05-25T16:00:00Z",
    userId: MOCK_USER_ID,
  },
];
