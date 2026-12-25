export enum ContactType {
  github = 'github',
  linkedin = 'linkedin',
  twitter = 'twitter',
  youtube = 'youtube',
  email = 'email',
}

export interface Contact {
  twitter: string;
  site: string;
  links: Record<ContactType, string>;
}

export const contact: Contact = {
  twitter: '@kaizendae',
  site: 'kaizendae.com',
  links: {
    github: 'https://github.com/kaizendae',
    linkedin: 'https://linkedin.com/in/elasri-abdelati',
    twitter: 'https://twitter.com/kaizendae',
    youtube: 'https://www.youtube.com/@kaizendae',
    email: 'mailto:abdelattie@gmail.com',
  },
};
