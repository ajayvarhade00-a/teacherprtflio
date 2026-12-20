/**
 * EDITABLE PROFESSOR PORTFOLIO CONFIGURATION
 * --------------------------------------------------------------------------
 * Replace the placeholder strings below with verified academic details
 * before deploying to production, or customize core identity fields directly
 * inside the app using the "Edit Profile" drawer in the footer.
 *
 * No qualifications, publications, patents, or awards are fabricated here.
 * Every entry serves as a clearly labeled, structured placeholder slot.
 */

export interface AcademicStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  unit: string;
  timeframe: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  thesisOrFocus: string;
}

export interface TeachingPillar {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  department: string;
  location: string;
  period: string;
  category: 'Academic' | 'Leadership' | 'Advisory';
  summary: string;
  responsibilities: string[];
}

export interface ResearchProject {
  id: string;
  title: string;
  domain: string;
  status: string;
  period: string;
  role: string;
  summary: string;
  methodology: string;
  collaborators: string;
  fundingSource: string;
  outcomes: string;
  image: string;
}

export type PublicationType = 'Journal' | 'Conference' | 'Book Chapter' | 'Preprint';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  doi: string;
  url: string;
  abstract: string;
  citationKey: string;
}

export interface PatentItem {
  id: string;
  title: string;
  referenceNumber: string;
  status: string;
  year: number;
  category: 'Patent' | 'Innovation Project';
  inventors: string;
  summary: string;
  technicalScope: string;
  applicationDomain: string;
  image?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Award' | 'Certification' | 'Milestone';
  description: string;
  reference: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Laboratory' | 'Conferences' | 'Campus' | 'Lectures';
  date: string;
  location: string;
  caption: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'wide';
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface ProfileData {
  wordmark: string;
  fullName: string;
  honorific: string;
  designation: string;
  department: string;
  institution: string;
  location: string;
  email: string;
  office: string;
  officeHours: string;
  portraitUrl: string;
  heroSummary: string;
  identityPhrases: string[];
  biography: string[];
  personalStatement: string;
  academicInterests: string[];
  researchDomains: string[];
  stats: AcademicStat[];
  education: EducationItem[];
  teachingPhilosophy: TeachingPillar[];
  experience: ExperienceItem[];
  researchProjects: ResearchProject[];
  publications: PublicationItem[];
  patents: PatentItem[];
  achievements: AchievementItem[];
  gallery: GalleryItem[];
  socialLinks: SocialLink[];
}

export const IMAGES = {
  portrait: '/src/assets/images/professor_portrait_1797754113591.jpg',
  lab: '/src/assets/images/gallery_research_lab_1797754113344.jpg',
  keynote: '/src/assets/images/gallery_keynote_lecture_1797754112012.jpg',
  campus: '/src/assets/images/gallery_campus_architecture_1797754111489.jpg',
  device: '/src/assets/images/gallery_quantum_device_1797754114408.jpg',
  symposium: '/src/assets/images/gallery_symposium_discussion_1797754114672.jpg',
};

export const INITIAL_PROFESSOR_DATA: ProfileData = {
  wordmark: 'Dr. [Last Name]',
  fullName: '[Professor Full Name]',
  honorific: 'Academic Profile Template',
  designation: '[Academic Designation / Title]',
  department: '[Department Name]',
  institution: '[University / Institute Name]',
  location: '[City, Country]',
  email: 'professor@university.edu',
  office: '[Building Name, Room Number]',
  officeHours: '[Day & Time — e.g., Tuesday 2:00 PM – 4:00 PM]',
  portraitUrl: IMAGES.portrait,
  heroSummary:
    'A customizable digital research identity presenting academic leadership, peer-reviewed inquiry, teaching philosophy, and institutional innovation. Replace every bracketed field with verified credentials prior to publication.',
  identityPhrases: [
    '[Primary Research Focus]',
    '[Secondary Academic Discipline]',
    '[Laboratory or Group Director Role]',
    '[Educator & Doctoral Mentor]',
  ],
  biography: [
    'This biography section is reserved for a concise narrative describing the professor’s academic trajectory, scholarly commitments, and overarching research questions. Keep paragraphs focused on verified institutional roles and active areas of investigation.',
    'Use the second paragraph to highlight interdisciplinary collaborations, graduate mentorship outcomes, and contributions to curriculum development or scientific community service within [University / Institute Name].',
    'All brackets across this portfolio represent editable placeholders stored in one central data module so nothing is fabricated or overstated.',
  ],
  personalStatement:
    '“Add a brief personal statement or guiding scholarly ethos reflecting how inquiry, mentorship, and open scientific dialogue shape your academic practice.”',
  academicInterests: [
    '[Core Research Area 01]',
    '[Core Research Area 02]',
    '[Applied Methodology 03]',
    '[Interdisciplinary Domain 04]',
    '[Emerging Topic 05]',
    '[Pedagogical Focus 06]',
  ],
  researchDomains: [
    '[Domain I — Foundational Theory]',
    '[Domain II — Experimental Systems]',
    '[Domain III — Computational Methods]',
    '[Domain IV — Applied Translation]',
  ],
  stats: [
    {
      id: 'stat-1',
      label: 'Published Works',
      value: 0,
      suffix: '',
      unit: 'Enter verified count',
      timeframe: 'Editable metric',
    },
    {
      id: 'stat-2',
      label: 'Teaching Experience',
      value: 0,
      suffix: ' yrs',
      unit: 'Enter verified years',
      timeframe: 'Editable metric',
    },
    {
      id: 'stat-3',
      label: 'Research Projects',
      value: 0,
      suffix: '',
      unit: 'Enter verified count',
      timeframe: 'Editable metric',
    },
    {
      id: 'stat-4',
      label: 'Patents & Disclosures',
      value: 0,
      suffix: '',
      unit: 'Enter verified count',
      timeframe: 'Editable metric',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: '[Doctoral Degree — e.g., Ph.D.]',
      field: '[Field of Specialization]',
      institution: '[University Name]',
      location: '[City, Country]',
      period: '[Start Year – End Year]',
      thesisOrFocus: 'Dissertation / Focus: [Enter verified dissertation title or primary research focus.]',
    },
    {
      id: 'edu-2',
      degree: '[Master’s Degree — e.g., M.S. / M.Tech.]',
      field: '[Field of Study]',
      institution: '[University Name]',
      location: '[City, Country]',
      period: '[Start Year – End Year]',
      thesisOrFocus: 'Thesis / Track: [Enter verified thesis topic or academic specialization.]',
    },
    {
      id: 'edu-3',
      degree: '[Bachelor’s Degree — e.g., B.S. / B.Tech.]',
      field: '[Field of Study]',
      institution: '[University Name]',
      location: '[City, Country]',
      period: '[Start Year – End Year]',
      thesisOrFocus: 'Honors / Project: [Enter verified capstone focus or honors designation, if applicable.]',
    },
  ],
  teachingPhilosophy: [
    {
      id: 'tp-1',
      index: '01.',
      title: 'Inquiry-Driven Foundations',
      description:
        '[Describe how foundational lectures connect core theoretical principles directly to open research questions and verifiable evidence.]',
    },
    {
      id: 'tp-2',
      index: '02.',
      title: 'Hands-On Laboratory Mentorship',
      description:
        '[Describe how students progress from guided problem-solving to independent experimental design, rigorous analysis, and clear reporting.]',
    },
    {
      id: 'tp-3',
      index: '03.',
      title: 'Collaborative & Ethical Scholarship',
      description:
        '[Describe commitments to inclusive seminar environments, reproducible research practices, and responsible technological impact.]',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: '[Current Academic Position]',
      institution: '[University / Institute Name]',
      department: '[Department Name]',
      location: '[City, Country]',
      period: '[Start Year – Present]',
      category: 'Academic',
      summary:
        '[Provide a concise summary of current faculty appointment, research program leadership, and graduate instruction.]',
      responsibilities: [
        '[Core undergraduate or graduate course(s) taught]',
        '[Laboratory supervision or doctoral advising duties]',
        '[Departmental committee or accreditation role]',
      ],
    },
    {
      id: 'exp-2',
      role: '[Leadership or Program Chair Role]',
      institution: '[Institution or Research Center Name]',
      department: '[Center / Division Name]',
      location: '[City, Country]',
      period: '[Start Year – End Year]',
      category: 'Leadership',
      summary:
        '[Outline administrative leadership, interdisciplinary initiative coordination, or institutional grant stewardship.]',
      responsibilities: [
        '[Strategic curriculum or laboratory expansion initiative]',
        '[Cross-departmental collaboration management]',
        '[Symposium, workshop, or conference organization]',
      ],
    },
    {
      id: 'exp-3',
      role: '[Prior Academic / Postdoctoral Appointment]',
      institution: '[Previous University / Institute]',
      department: '[Department Name]',
      location: '[City, Country]',
      period: '[Start Year – End Year]',
      category: 'Academic',
      summary:
        '[Summarize postdoctoral fellowship, visiting faculty appointment, or previous lectureship responsibilities.]',
      responsibilities: [
        '[Primary research deliverables or collaborative publications]',
        '[Guest lectures, seminar series, or studio mentoring]',
        '[Shared instrumentation or research archive maintenance]',
      ],
    },
    {
      id: 'exp-4',
      role: '[Editorial, Review, or Advisory Role]',
      institution: '[Journal / Professional Society / Advisory Body]',
      department: '[Board or Committee Name]',
      location: '[Remote / City, Country]',
      period: '[Start Year – Present]',
      category: 'Advisory',
      summary:
        '[List verified service as a peer reviewer, editorial board member, technical committee advisor, or thesis examiner.]',
      responsibilities: [
        '[Manuscript peer review or conference program review]',
        '[External thesis evaluation or academic panel participation]',
        '[Standards, ethics, or policy consultation]',
      ],
    },
  ],
  researchProjects: [
    {
      id: 'res-1',
      title: '[Research Project Title 01 — Placeholder]',
      domain: '[Domain I — Foundational Theory]',
      status: 'Placeholder · Active',
      period: '[Year – Present]',
      role: '[Principal Investigator / Co-PI]',
      summary:
        '[Summarize the core scientific question, motivation, and intended contribution of this research initiative.]',
      methodology:
        '[Outline the theoretical framework, experimental setup, analytical pipeline, or simulation approach used.]',
      collaborators: '[Partner University, Lab, or Co-Investigators]',
      fundingSource: '[Grant Agency / Internal Seed Fund — or Self-Supported]',
      outcomes: '[Link to published papers, open datasets, prototypes, or ongoing milestones.]',
      image: IMAGES.lab,
    },
    {
      id: 'res-2',
      title: '[Research Project Title 02 — Placeholder]',
      domain: '[Domain II — Experimental Systems]',
      status: 'Placeholder · Active',
      period: '[Year – Present]',
      role: '[Lead Researcher]',
      summary:
        '[Describe the engineering, measurement, or experimental system under investigation in your laboratory.]',
      methodology:
        '[Document instrumentation specs, testing protocols, calibration procedures, and validation criteria.]',
      collaborators: '[Industry / Academic Partners]',
      fundingSource: '[Funding Source Placeholder]',
      outcomes: '[Expected or completed deliverables, manuscripts, or hardware benchmarks.]',
      image: IMAGES.device,
    },
    {
      id: 'res-3',
      title: '[Research Project Title 03 — Placeholder]',
      domain: '[Domain III — Computational Methods]',
      status: 'Placeholder · Ongoing',
      period: '[Year – Year]',
      role: '[Project Supervisor]',
      summary:
        '[Outline computational modeling, algorithmic analysis, or data-driven discovery efforts within this project.]',
      methodology:
        '[List key mathematical models, computational benchmarks, or reproducibility standards.]',
      collaborators: '[Graduate Researchers / Collaborating Institutions]',
      fundingSource: '[Funding Source Placeholder]',
      outcomes: '[Open-source software, preprints, or conference presentations.]',
      image: IMAGES.symposium,
    },
    {
      id: 'res-4',
      title: '[Research Project Title 04 — Placeholder]',
      domain: '[Domain IV — Applied Translation]',
      status: 'Placeholder · Completed',
      period: '[Year – Year]',
      role: '[Co-Investigator]',
      summary:
        '[Explain how foundational findings translate into real-world institutional, clinical, environmental, or educational practice.]',
      methodology:
        '[Detail field studies, pilot deployments, or evaluation frameworks used with stakeholders.]',
      collaborators: '[Community / Institutional Partners]',
      fundingSource: '[Funding Source Placeholder]',
      outcomes: '[Policy briefs, field reports, patent disclosures, or archived findings.]',
      image: IMAGES.campus,
    },
  ],
  publications: [
    {
      id: 'pub-1',
      title: '[Peer-Reviewed Journal Article Title — Placeholder Entry 01]',
      authors: '[Author A., Author B., Professor Full Name]',
      venue: '[Journal Name, Volume(Issue), Pages]',
      year: 2026,
      type: 'Journal',
      doi: '10.xxxx/placeholder.journal.2026.01',
      url: 'https://doi.org/',
      abstract:
        '[Insert concise verified abstract summarizing the objective, methodology, primary findings, and broader scholarly significance of this article.]',
      citationKey: 'professor2026article01',
    },
    {
      id: 'pub-2',
      title: '[International Conference Paper Title — Placeholder Entry 02]',
      authors: '[Professor Full Name, Co-Author C.]',
      venue: '[Conference Proceedings Name, Location]',
      year: 2025,
      type: 'Conference',
      doi: '10.xxxx/placeholder.conf.2025.02',
      url: 'https://doi.org/',
      abstract:
        '[Insert verified abstract from the published conference proceedings. Update the DOI URL once linked to the publisher record.]',
      citationKey: 'professor2025conference02',
    },
    {
      id: 'pub-3',
      title: '[Edited Book Chapter Title — Placeholder Entry 03]',
      authors: '[Professor Full Name]',
      venue: '[Book Title, Publisher Name, pp. xx–xx]',
      year: 2024,
      type: 'Book Chapter',
      doi: '10.xxxx/placeholder.chapter.2024.03',
      url: 'https://doi.org/',
      abstract:
        '[Insert verified chapter overview, key themes covered, and editorial volume details.]',
      citationKey: 'professor2024chapter03',
    },
    {
      id: 'pub-4',
      title: '[Working Manuscript or Preprint Title — Placeholder Entry 04]',
      authors: '[Author D., Professor Full Name]',
      venue: '[Preprint Archive — e.g., arXiv / Institutional Repository]',
      year: 2026,
      type: 'Preprint',
      doi: '10.xxxx/placeholder.preprint.2026.04',
      url: 'https://doi.org/',
      abstract:
        '[Use this slot for under-review manuscripts or open preprints. Replace with permanent repository URL.]',
      citationKey: 'professor2026preprint04',
    },
    {
      id: 'pub-5',
      title: '[Peer-Reviewed Journal Article Title — Placeholder Entry 05]',
      authors: '[Professor Full Name, Author E., Author F.]',
      venue: '[Journal Name, Volume(Issue), Pages]',
      year: 2023,
      type: 'Journal',
      doi: '10.xxxx/placeholder.journal.2023.05',
      url: 'https://doi.org/',
      abstract:
        '[Insert verified abstract describing the theoretical or empirical contribution and archival link.]',
      citationKey: 'professor2023article05',
    },
  ],
  patents: [
    {
      id: 'pat-1',
      title: '[Patent Filing / Invention Title — Placeholder 01]',
      referenceNumber: '[Application / Patent No. — e.g., XX-YYYY-NNNNNN]',
      status: 'Placeholder · Status to Update',
      year: 2026,
      category: 'Patent',
      inventors: '[Inventor 1, Professor Full Name]',
      summary:
        '[Describe the inventive concept at a high, non-confidential level suitable for a public academic portfolio.]',
      technicalScope:
        '[Outline the system architecture, process improvement, or apparatus configuration covered in the public filing.]',
      applicationDomain: '[Primary Industry or Research Application]',
      image: IMAGES.device,
    },
    {
      id: 'pat-2',
      title: '[Innovation / Prototype Project Title — Placeholder 02]',
      referenceNumber: '[Internal Project Ref — e.g., LAB-INV-02]',
      status: 'Placeholder · Development Stage',
      year: 2025,
      category: 'Innovation Project',
      inventors: '[Research Team Placeholder]',
      summary:
        '[Summarize an applied prototype, open-hardware tool, or institutional software platform developed in the lab.]',
      technicalScope:
        '[List core engineering constraints addressed, validation tests performed, or deployment context.]',
      applicationDomain: '[Academic, Industrial, or Civic Sector]',
      image: IMAGES.lab,
    },
    {
      id: 'pat-3',
      title: '[Patent Disclosure Title — Placeholder 03]',
      referenceNumber: '[Disclosure Ref — e.g., TTO-YYYY-NNN]',
      status: 'Placeholder · Under Review',
      year: 2024,
      category: 'Patent',
      inventors: '[Professor Full Name, Co-Inventor]',
      summary:
        '[Use this card for technology transfer disclosures or provisional filings once approved for public listing.]',
      technicalScope:
        '[Briefly document the novelty, comparative advantage, and potential licensing readiness.]',
      applicationDomain: '[Target Sector Placeholder]',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: '[Academic Award or Recognition Title — Placeholder]',
      issuer: '[Awarding Institution / Professional Society]',
      year: '[Year]',
      category: 'Award',
      description:
        '[Enter verified citation or brief explanation for the honor, fellowship, or teaching distinction.]',
      reference: '[Optional certificate or announcement URL]',
    },
    {
      id: 'ach-2',
      title: '[Best Paper or Research Distinction — Placeholder]',
      issuer: '[Conference or Journal Name]',
      year: '[Year]',
      category: 'Award',
      description:
        '[Specify paper title, co-authors, and recognition tier exactly as awarded.]',
      reference: '[Conference archive link placeholder]',
    },
    {
      id: 'ach-3',
      title: '[Professional Certification or Accreditation — Placeholder]',
      issuer: '[Issuing Organization]',
      year: '[Year]',
      category: 'Certification',
      description:
        '[Record relevant pedagogical certifications, technical credentials, or compliance training.]',
      reference: '[Credential ID placeholder]',
    },
    {
      id: 'ach-4',
      title: '[Keynote Address or Institutional Milestone — Placeholder]',
      issuer: '[Host University / Symposium]',
      year: '[Year]',
      category: 'Milestone',
      description:
        '[Document invited keynote lectures, doctoral committee milestones, or laboratory founding dates.]',
      reference: '[Event program link placeholder]',
    },
    {
      id: 'ach-5',
      title: '[Research Grant or Fellowship Milestone — Placeholder]',
      issuer: '[Funding Council / Foundation]',
      year: '[Year]',
      category: 'Milestone',
      description:
        '[Summarize publicly releasable grant recognition, fellowship term, or collaborative center launch.]',
      reference: '[Grant reference placeholder]',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: '[Primary Research Laboratory Space]',
      category: 'Laboratory',
      date: '[Month Year]',
      location: '[Building / Campus Name]',
      caption: 'Replace with a verified photograph and short description of your primary research workspace or optical/experimental bench.',
      image: IMAGES.lab,
      aspect: 'landscape',
    },
    {
      id: 'gal-2',
      title: '[Institute Facade & Science Wing]',
      category: 'Campus',
      date: '[Month Year]',
      location: '[University Campus]',
      caption: 'Architectural placeholder for your university department building, research center, or campus courtyard.',
      image: IMAGES.campus,
      aspect: 'portrait',
    },
    {
      id: 'gal-3',
      title: '[Keynote Symposium Auditorium]',
      category: 'Conferences',
      date: '[Month Year]',
      location: '[Symposium City, Country]',
      caption: 'Placeholder for plenary lectures, annual symposium addresses, or hosted institutional colloquia.',
      image: IMAGES.keynote,
      aspect: 'wide',
    },
    {
      id: 'gal-4',
      title: '[Experimental Instrumentation Study]',
      category: 'Laboratory',
      date: '[Month Year]',
      location: '[Lab Room Reference]',
      caption: 'Macro placeholder for laboratory apparatus, custom prototypes, or measurement instrumentation.',
      image: IMAGES.device,
      aspect: 'landscape',
    },
    {
      id: 'gal-5',
      title: '[Graduate Research Seminar]',
      category: 'Lectures',
      date: '[Month Year]',
      location: '[Seminar Hall Name]',
      caption: 'Placeholder for collaborative thesis workshops, reading groups, and interdisciplinary research discussions.',
      image: IMAGES.symposium,
      aspect: 'landscape',
    },
    {
      id: 'gal-6',
      title: '[Faculty Portrait Archive]',
      category: 'Lectures',
      date: '[Month Year]',
      location: '[Studio / Campus]',
      caption: 'Official academic portrait placeholder for press kits, conference biographies, and institutional directories.',
      image: IMAGES.portrait,
      aspect: 'portrait',
    },
  ],
  socialLinks: [
    {
      id: 'soc-1',
      label: 'Google Scholar',
      handle: 'scholar.google.com',
      url: 'https://scholar.google.com/',
    },
    {
      id: 'soc-2',
      label: 'ORCID',
      handle: '0000-0000-0000-0000',
      url: 'https://orcid.org/',
    },
    {
      id: 'soc-3',
      label: 'LinkedIn',
      handle: 'in/professor-profile',
      url: 'https://www.linkedin.com/',
    },
    {
      id: 'soc-4',
      label: 'ResearchGate',
      handle: 'researchgate.net/profile',
      url: 'https://www.researchgate.net/',
    },
  ],
};
