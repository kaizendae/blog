// Shown on the landing page. Keep every claim in step with public/static/resume.pdf.

const elham = {
  name: 'Elham',
  url: 'https://elham.sa',
  icon: '/static/companies/elham.png',
};
const thmanyah = {
  name: 'Thmanyah',
  url: 'https://app.thmanyah.com/',
  icon: '/static/companies/thmanyah.png',
};

export const selectedWork = [
  {
    title: 'Ready for 200,000 concurrent users',
    companies: [elham, thmanyah],
    description:
      'At Elham, I helped scale a learning platform with 500+ tenants to 200,000 concurrent users. At Thmanyah, I tuned services and clusters for 4x traffic peaks.',
  },
  {
    title: 'Prepared for outages across zones and regions',
    companies: [thmanyah],
    description:
      'I built reliable infrastructure for Thmanyah by spreading load across availability zones, and work on disaster recovery with cross-region backups and recovery checks.',
  },
  {
    title: '60% lower cloud bills without losing headroom',
    companies: [elham, thmanyah],
    description:
      'I cut cloud spend by 60% at Elham by matching capacity to real traffic. At Thmanyah, I optimized the podcast platform to save $40k a year.',
  },
  {
    title: 'Guardrails that help teams ship safely',
    companies: [elham, thmanyah],
    description:
      'I set deployment standards with product teams. I also build AI agent skills and workflows that help teams adopt the standards and spot problems early.',
  },
];

// First full-time role, internship excluded.
export const careerStart = '2021-07-01';

export const experience = [
  {
    company: 'Thmanyah',
    role: 'Senior Platform & Reliability Engineer',
    period: '2025 – present',
  },
  { company: 'Elham', role: 'DevOps Lead', period: '2024 – 2025' },
  {
    company: 'Elham',
    role: 'DevOps & Site Reliability Engineer',
    period: '2022 – 2024',
  },
  {
    company: 'Innova Smart Health',
    role: 'Data & DevOps Engineer',
    period: '2021 – 2022',
  },
];

export const skills = [
  {
    label: 'Certifications',
    value:
      'CNCF Kubestronaut (CKA, CKAD, CKS, KCNA, KCSA), AWS Solutions Architect Associate, AWS Cloud Practitioner',
  },
  {
    label: 'Infrastructure',
    value: 'AWS (EKS, Aurora, S3), Kubernetes, Karpenter, Terraform, Docker',
  },
  {
    label: 'Delivery',
    value: 'Flux, GitHub Actions, GitLab CI',
  },
  {
    label: 'Observability',
    value: 'Prometheus, Grafana, Loki',
  },
  {
    label: 'Languages',
    value: 'Arabic (native), English and French (fluent)',
  },
];

export const talk = {
  title: 'Can your backend really handle 100k concurrent users?',
  event: 'BlaBlaConf',
  url: 'https://www.youtube.com/watch?v=FQGVka9AnF4',
};
