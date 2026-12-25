import fs from 'fs';
import path from 'path';
import { imageSize } from 'image-size';
import type { Image, Root } from 'mdast';
import type { MdxJsxTextElement } from 'mdast-util-mdx-jsx';
import { visit } from 'unist-util-visit';

export default function remarkImgToJsx() {
  const publicDir = path.join(process.cwd(), 'public');

  return (tree: Root) => {
    visit(tree, 'image', (image: Image, index, parent) => {
      if (!image.url.startsWith('/') || image.url.startsWith('//')) return;
      const file = path.resolve(publicDir, '.' + image.url);
      if (!file.startsWith(publicDir + path.sep) || !fs.existsSync(file))
        return;

      const { width, height } = imageSize(fs.readFileSync(file));
      if (!width || !height) return;

      const props = {
        src: image.url,
        alt: image.alt || '',
        width: String(width),
        height: String(height),
        ...(image.title ? { title: image.title } : {}),
        // Wide blog illustrations fit the 44rem reading column.
        ...(image.url.startsWith('/static/blogs/') && width >= 704
          ? { sizes: '(max-width: 44rem) 100vw, 44rem' }
          : {}),
      };

      const element: MdxJsxTextElement = {
        type: 'mdxJsxTextElement',
        name: 'Image',
        attributes: Object.entries(props).map(([name, value]) => ({
          type: 'mdxJsxAttribute',
          name,
          value,
        })),
        children: [],
      };
      parent.children[index] = element;
    });
  };
}
