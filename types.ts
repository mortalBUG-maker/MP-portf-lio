/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image?: string;
  visualType?: 'specimen';
  description: string;
  stack: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  PROJECTS = 'projetos',
  ABOUT = 'sobre-mim',
  CONTACT = 'contato',
}
