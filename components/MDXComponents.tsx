/* eslint-disable react/display-name */
import React, { useMemo } from 'react';
import { getMDXComponent, MDXContentProps } from 'mdx-bundler/client';
import Image from 'next/image';
import AuthorLayout from '@/layouts/AuthorLayout';
import PostLayout from '@/layouts/PostLayout';
import PostSimple from '@/layouts/PostSimple';
import CustomLink from './Link';
import TOCInline from './TOCInline';
import Pre from './Pre';
import { BlogNewsletterForm } from './NewsletterForm';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const layouts: Record<string, React.ComponentType<any>> = {
  AuthorLayout,
  PostLayout,
  PostSimple,
};

const Wrapper: React.ComponentType<{ layout: string }> = ({
  layout,
  ...rest
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Layout: React.ComponentType<any> = layouts[layout] || PostLayout;
  return <Layout {...rest} />;
};

export const MDXComponents: MDXContentProps['components'] = {
  Image,
  //@ts-ignore
  TOCInline,
  a: CustomLink,
  pre: Pre,
  wrapper: Wrapper,
  //@ts-ignore
  BlogNewsletterForm,
};

interface Props {
  layout: string;
  mdxSource: string;
  [key: string]: unknown;
}

export const MDXLayoutRenderer = ({ layout, mdxSource, ...rest }: Props) => {
  const MDXLayout = useMemo(() => getMDXComponent(mdxSource), [mdxSource]);

  return <MDXLayout layout={layout} components={MDXComponents} {...rest} />;
};
