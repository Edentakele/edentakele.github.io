export type Video = {
  title: string;
  summary: string;
  youtubeId: string;
  duration: string; // e.g. "14 min"
  published: string; // ISO date
  tags?: string[];
};

// Populate with real YouTube IDs as videos go up.
// The YouTube ID is the part after `v=` in a URL like https://www.youtube.com/watch?v=dQw4w9WgXcQ
export const videos: Video[] = [
  {
    title: 'What software supply chain attacks actually look like',
    summary:
      'Walking through the XZ Utils backdoor, event-stream, and SolarWinds — what happened, how they slipped in, and what we could have caught.',
    youtubeId: 'REPLACE_WITH_REAL_ID',
    duration: '14 min',
    published: '2026-08-20',
    tags: ['supply chain', 'case study'],
  },
];

export const featuredVideo = videos[0];
