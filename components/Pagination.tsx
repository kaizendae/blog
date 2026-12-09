import Link from '@/components/Link';

interface Props {
  totalPages: number;
  currentPage: number;
  type?: 'blog';
}

export default function Pagination({
  totalPages,
  currentPage,
  type = 'blog',
}: Props) {
  const firstPage = `/${type}`;

  return (
    <nav aria-label='Article pages' className='flex justify-between pt-6 pb-8'>
      {currentPage > 1 ? (
        <Link
          href={
            currentPage === 2
              ? firstPage
              : `${firstPage}/page/${currentPage - 1}`
          }
          rel='prev'
        >
          Previous
        </Link>
      ) : (
        <span aria-disabled='true' className='opacity-50'>
          Previous
        </span>
      )}
      <span>
        {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link href={`${firstPage}/page/${currentPage + 1}`} rel='next'>
          Next
        </Link>
      ) : (
        <span aria-disabled='true' className='opacity-50'>
          Next
        </span>
      )}
    </nav>
  );
}
