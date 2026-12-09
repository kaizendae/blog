import siteMetadata from '@/data/siteMetadata';

const settings = siteMetadata.comment;

export const commentsEnabled = Boolean(
  (settings?.provider === 'giscus' &&
    settings.giscusConfig?.repo &&
    settings.giscusConfig.repositoryId &&
    settings.giscusConfig.category &&
    settings.giscusConfig.categoryId) ||
    (settings?.provider === 'utterances' &&
      settings.utterancesConfig?.repo &&
      settings.utterancesConfig.issueTerm) ||
    (settings?.provider === 'disqus' && settings.disqusConfig?.shortname),
);
