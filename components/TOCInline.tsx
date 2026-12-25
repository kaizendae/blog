import { Toc } from 'types/Toc';

interface TOCInlineProps {
  toc: Toc;
  label?: string;
  indentDepth?: number;
  fromHeading?: number;
  toHeading?: number;
  asDisclosure?: boolean;
  exclude?: string | string[];
}

/**
 * Generates an inline table of contents
 * Exclude titles matching this string (new RegExp('^(' + string + ')$', 'i')).
 * If an array is passed the array gets joined with a pipe (new RegExp('^(' + array.join('|') + ')$', 'i')).
 */
const TOCInline = ({
  toc,
  label = 'Table of Contents',
  indentDepth = 3,
  fromHeading = 1,
  toHeading = 6,
  asDisclosure = false,
  exclude = '',
}: TOCInlineProps) => {
  const re = Array.isArray(exclude)
    ? new RegExp('^(' + exclude.join('|') + ')$', 'i')
    : new RegExp('^(' + exclude + ')$', 'i');

  const filteredToc = toc.filter(
    heading =>
      heading.depth >= fromHeading &&
      heading.depth <= toHeading &&
      !re.test(heading.value),
  );

  const tocList = (
    <ul>
      {filteredToc.map(heading => (
        <li
          key={heading.value}
          className={heading.depth >= indentDepth ? 'ml-6' : undefined}
        >
          <a className='!no-underline' href={heading.url}>
            {heading.value}
          </a>
        </li>
      ))}
    </ul>
  );

  const renderTOC = filteredToc.length >= 1;

  return (
    <>
      {asDisclosure && renderTOC ? (
        <details>
          <summary className='font-bold dark:text-white'>{label}</summary>
          <div className='ml-4'>{tocList}</div>
        </details>
      ) : (
        tocList
      )}
    </>
  );
};

export default TOCInline;
