import type { ReactElement } from "react";
import { PageSizeSelector } from "./PageSizeSelector";
import { Pagination } from "./Pagination";
import { RowsCount } from "./RowsCount";

interface PaginationSectionProps {
  currentPage: number;
  pageSize: number;
  pageCount: number;
  totalCount: number;
  onPageSizeChange: (pageSize: number) => void;
  onPageChange: (page: number) => void;
}

export const PaginationSection = ({
  currentPage,
  pageSize,
  pageCount,
  totalCount,
  onPageSizeChange,
  onPageChange,
}: PaginationSectionProps): ReactElement | null => {
  if (!totalCount) {
    return null;
  }

  return (
    <div className='flex items-center justify-center gap-16 py-4'>
      <PageSizeSelector onChange={onPageSizeChange} value={pageSize} label='Rows per page' />

      <Pagination pageCount={pageCount} selectedPage={currentPage} onPageChange={onPageChange} />

      <RowsCount currentPage={currentPage} pageSize={pageSize} totalCount={totalCount} />
    </div>
  );
};
