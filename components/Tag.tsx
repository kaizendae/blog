import Link from '@/components/Link';
import kebabCase from '@/lib/utils/kebabCase';

const technicalNames: Record<string, string> = {
  devops: 'DevOps',
  fluxcd: 'FluxCD',
  gitops: 'GitOps',
  kubernetes: 'Kubernetes',
  sre: 'SRE',
};

export function tagLabel(text: string) {
  const words = text.replace(/-/g, ' ');
  return (
    technicalNames[text.toLowerCase()] ||
    words.charAt(0).toUpperCase() + words.slice(1)
  );
}

export default function Tag({ text, count }: { text: string; count?: number }) {
  return (
    <Link className='topic-link' href={`/tags/${kebabCase(text)}`}>
      <bdi>{tagLabel(text)}</bdi>
      {count != null && <span className='topic-count'> ({count})</span>}
    </Link>
  );
}
