export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  certifications?: string[];
  registrationNo?: string;
  quote?: string;
  email?: string;
}

export const team: TeamMember[] = [
  {
    id: 'varun-pandya',
    name: 'Varun Pandya',
    role: 'Founder & CIO',
    photo: '/team/varun.avif',
    bio: 'NSE Certified Technical Analyst who leads every session at Staple Trading Academy. His teaching blends technical charting, fundamental discipline and market psychology into a practical, structured curriculum.',
    certifications: ['NSE Certified Technical Analyst'],
    registrationNo: 'NCFM-00001306183',
    quote:
      'We prepare our students to work with discipline, control emotions, and make wise decisions.',
    email: 'varunpandya@stapletrading.com',
  },
  {
    id: 'dipti-shah',
    name: 'Dipti Shah',
    role: 'Co-Founder & Head of Finance',
    photo: '/team/dipti.avif',
    bio: 'Co-Founder who manages the financial operations and administration of Staple Trading Academy. Also serves as the designated Grievance Officer.',
    email: 'diptishah@stapletrading.com',
  },
  {
    id: 'ronak-sayani',
    name: 'Ronak Sayani',
    role: 'NSE Certified Technical Analyst',
    photo: '/team/ronak.avif',
    bio: "NSE Certified Technical Analyst who brings analytical rigour and practical market insight to the academy's training sessions.",
    certifications: ['NSE Certified Technical Analyst'],
    registrationNo: 'NCFM-00001326519',
  },
];
