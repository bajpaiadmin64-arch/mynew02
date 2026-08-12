export interface FaqItem {
  q: string
  a: string
}

export const FAQS: FaqItem[] = [
  {
    q: 'Is ResumeCraft really free?',
    a: 'Yes — 100%. All templates, customization options and PDF downloads are completely free. There are no paywalls, watermarks or premium features.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No. You can start building immediately. Your resume is saved automatically in your browser, so you will not lose progress if you refresh or return later.',
  },
  {
    q: 'Where is my data stored?',
    a: 'Your resume data stays on your device in your browser’s local storage unless you choose to save or export it. We do not collect or store any personal information.',
  },
  {
    q: 'Which templates work with applicant tracking systems (ATS)?',
    a: 'The Minimal, Corporate, ATS Focus and Student templates use standard headings and a simple single-column structure that ATS software can parse reliably. They are marked “ATS Friendly”.',
  },
  {
    q: 'Can I make multiple resumes?',
    a: 'Yes. Use “Save Progress” to preserve your current resume, then adjust details, choose a different template, or start fresh and build another version.',
  },
  {
    q: 'What does the PDF look like?',
    a: 'The downloaded PDF matches your on-screen preview exactly — same template, colors, fonts and layout, at print quality on A4 pages with automatic page breaks.',
  },
]

export interface TipItem {
  title: string
  text: string
}

export const OWNER = {
  name: 'Utkarsh Bajpai',
  phone: '7706929484',
  email: 'utkarshbajpai068@gmail.com',
}

export const TIPS: TipItem[] = [
  { title: 'Use strong action verbs', text: 'Start bullet points with verbs like Managed, Improved, Developed, or Increased to sound confident and results-driven.' },
  { title: 'Quantify your impact', text: 'Numbers beat adjectives. “Increased sign-ups by 34%” is far stronger than “Improved sign-ups”.' },
  { title: 'Tailor to each job', text: 'Mirror the keywords in the job posting — it helps both human readers and ATS filters.' },
  { title: 'Keep it to two pages', text: 'For most roles one page is perfect. Use clear hierarchy so important information stands out instantly.' },
  { title: 'Proofread everything', text: 'A single typo can undermine an otherwise strong application. Read it aloud and check twice.' },
  { title: 'Write a real summary', text: 'A 2–4 line summary that names your experience level, skills and goal makes a strong first impression.' },
  { title: 'Keep bullet points concise', text: 'Aim for one or two lines per bullet. Long paragraphs get skimmed or skipped entirely.' },
  { title: 'Order sections strategically', text: 'Place your strongest, most relevant section right after your summary to capture attention early.' },
  { title: 'Use a professional email', text: 'Firstname.lastname@domain is ideal. Avoid nicknames, numbers from your school days, and unprofessional handles.' },
]
