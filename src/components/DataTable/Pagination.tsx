import ReactPaginate from 'react-paginate';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  pageCount: number;
  selectedPage: number;
  onPageChange: (selected: number) => void;
}

export const Pagination = ({ pageCount, onPageChange, selectedPage }: PaginationProps) => {
  return (
    <div className='flex justify-center'>
      <ReactPaginate
        className='text-sm flex items-center gap-6'
        activeClassName='bg-[#E37429] w-8 h-8 rounded-full text-white flex items-center justify-center'
        breakLabel='...'
        nextLabel={<ChevronRight className="w-4 h-4" />}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        pageCount={pageCount}
        previousLabel={<ChevronLeft className="w-4 h-4" />}
        renderOnZeroPageCount={null}
        forcePage={selectedPage - 1}
      />
    </div>
  );
};