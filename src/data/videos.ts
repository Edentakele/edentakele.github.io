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
export const videos: Video[] = [];

export const featuredVideo = videos[0];
