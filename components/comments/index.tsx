import siteMetadata from '@/data/siteMetadata';
import dynamic from 'next/dynamic';
import { commentsEnabled } from '@/lib/utils/commentsEnabled';
import { PostFrontMatter } from 'types/PostFrontMatter';

interface Props {
  frontMatter: PostFrontMatter;
}

const UtterancesComponent = dynamic(
  () => {
    return import('@/components/comments/Utterances');
  },
  { ssr: false },
);
const GiscusComponent = dynamic(
  () => {
    return import('@/components/comments/Giscus');
  },
  { ssr: false },
);
const DisqusComponent = dynamic(
  () => {
    return import('@/components/comments/Disqus');
  },
  { ssr: false },
);

const Comments = ({ frontMatter }: Props) => {
  if (!commentsEnabled) return null;

  const { provider, utterancesConfig } = siteMetadata.comment;
  const { slug, title } = frontMatter;
  let issueTerm = utterancesConfig?.issueTerm;
  if (issueTerm === 'pathname') issueTerm = slug;
  if (issueTerm === 'title') issueTerm = title;

  return (
    <div id='comment' key={slug}>
      {provider === 'giscus' && <GiscusComponent />}
      {provider === 'utterances' && (
        <UtterancesComponent issueTerm={issueTerm} />
      )}
      {provider === 'disqus' && <DisqusComponent frontMatter={frontMatter} />}
    </div>
  );
};

export default Comments;
