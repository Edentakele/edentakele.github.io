export type SocialLink = {
  label: string;
  href: string;
  icon: 'youtube' | 'tiktok' | 'instagram' | 'substack' | 'linkedin' | 'github' | 'twitter' | 'reddit';
};

export const socials: SocialLink[] = [
  {
    label: 'YouTube',
    icon: 'youtube',
    href: 'https://www.youtube.com/@EdensDigitalGarden',
  },
  {
    label: 'TikTok',
    icon: 'tiktok',
    href: 'https://www.tiktok.com/@edensdigitalgarden',
  },
  {
    label: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/edendigitalgarden',
  },
  {
    label: 'Substack',
    icon: 'substack',
    href: 'https://open.substack.com/pub/edensdigitalgarden',
  },
  {
    label: 'X',
    icon: 'twitter',
    href: 'https://x.com/edenssdigital',
  },
  {
    label: 'Reddit',
    icon: 'reddit',
    href: 'https://www.reddit.com/u/EdensDigitalGarden/',
  },
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/edutak/',
  },
  {
    label: 'GitHub',
    icon: 'github',
    href: 'https://github.com/Edentakele',
  },
];

export const contactEmail = 'edenabtew07@gmail.com';
export const cvUrl = '/cv.pdf';
