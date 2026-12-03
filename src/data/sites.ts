import ninaSite from '../imgs/site-nina-elman.webp';
import ymcSite from '../imgs/site-ymc.webp';
import ninaMobile from '../imgs/site-nina-elman-mobile.webp';
import ymcMobile from '../imgs/site-ymc-mobile.webp';

export type Site = {
  name: string;
  kind: string;
  description: string;
  url: string;
  /** Address shown in the browser frame */
  displayUrl: string;
  role: 'Design' | 'Design & development';
  /** Full-page capture, 1088 px wide */
  image: string;
  /** Mobile capture (phone layout), 450 px wide */
  mobileImage: string;
  /** Seconds for one pass from top to bottom */
  duration: number;
  /** Optional related case study */
  caseStudy?: string;
};

export const sites: Site[] = [
  {
    name: 'Nina Elman Interiors',
    kind: 'Interior design studio',
    description: 'An editorial website for a Baltimore interior design studio: portfolio, process, client reviews, team, and press & awards.',
    url: 'https://ninae2.sg-host.com/',
    displayUrl: 'ninae2.sg-host.com',
    role: 'Design & development',
    image: ninaSite,
    mobileImage: ninaMobile,
    duration: 20,
  },
  {
    name: 'Yeshivas Mekor Chaim',
    kind: 'High school',
    description: 'A website for a Baltimore yeshiva high school: academics, admissions, student life, weekly highlights and an annual campaign.',
    url: 'https://ymc.school/',
    displayUrl: 'ymc.school',
    role: 'Design & development',
    image: ymcSite,
    mobileImage: ymcMobile,
    duration: 19,
  },
];
