// Shown on the landing page. Keep every claim in step with public/static/resume.pdf.

export const selectedWork = [
  {
    title: 'A learning platform ready for 200,000 concurrent users',
    company: 'Elham',
    description:
      'I led infrastructure for a platform with 500+ tenants and worked with the backend team to remove the bottlenecks that stood in the way.',
  },
  {
    title: 'Recovery across regions, DNS across zones',
    company: 'Thmanyah',
    description:
      'I set up cross-region backups for Aurora, turned on S3 versioning, and spread cluster DNS across zones to reduce dependence on any single one.',
  },
  {
    title: 'Lower cloud bills, more than once',
    company: 'Elham, Thmanyah',
    description:
      'I have repeatedly cut cloud costs by optimizing both the infrastructure and the workloads that run on it, so capacity matches real demand.',
  },
  {
    title: 'One way to deploy to every cluster',
    company: 'Elham',
    description:
      'I standardized Kubernetes deployments with Flux and GitOps, automated releases with GitHub Actions, and set up Prometheus, Grafana and Loki to diagnose issues.',
  },
];

// First full-time role, internship excluded.
export const careerStart = '2021-07-01';

export const experience = [
  {
    company: 'Thmanyah',
    role: 'Senior DevOps Engineer',
    period: '2025 – now',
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
