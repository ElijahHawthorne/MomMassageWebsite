// Editable business content (name, contact details, hours, services, about text, etc.)
// lives in content/site.json. It is edited through the admin app at
// https://admin.amomentofpeacespa.com, which commits changes to that file.
//
// Technical settings that should not be editable from the admin app stay here.

import content from './content/site.json';

export interface Announcement {
  title: string;
  message: string;
}

export const site = {
  ...content,
  // Typed explicitly: when the list is empty, TypeScript would otherwise infer never[] from the JSON.
  announcements: (content.announcements ?? []) as Announcement[],
  // Paragraphs shown under the service cards; hidden when empty.
  servicesStatement: (content.servicesStatement ?? []) as string[],
  url: 'https://amomentofpeacespa.com',
  formEndpoint: '', // Formspree URL like https://formspree.io/f/xxxxxxx (leave empty to hide the form)
};

export type Site = typeof site;
