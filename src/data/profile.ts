export type LinkIcon = 'github';

export interface ProfileLink {
  label: string;
  href: string;
  icon?: LinkIcon;
}

export const profile = {
  name: 'Taiki Ishikawa',
  role: 'Software Engineer',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/taiyaki715',
      icon: 'github',
    },
  ] satisfies ProfileLink[],
};
