import './pagination.css';

type PaginationProps = {
  prevPage: () => void;
  page: number;
  nextPage: () => void;
  hasNext: boolean;
};

export default function Pagination({ prevPage, page, nextPage, hasNext }: PaginationProps) {
  return (
    <div className="pagination">
      <button className="pagination__btn" onClick={prevPage} disabled={page === 1}>
        Prev
      </button>

      <span className="pagination__page">{page}</span>

      <button className="pagination__btn" onClick={nextPage} disabled={!hasNext}>
        Next
      </button>
    </div>
  );
}
