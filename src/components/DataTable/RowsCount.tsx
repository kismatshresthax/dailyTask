interface RowsCountProps {
  currentPage: number;
  pageSize: number;
  totalCount: number;
}

export const RowsCount = ({
  currentPage,
  pageSize,
  totalCount,
}: RowsCountProps): React.ReactElement => {
  const startCount = (currentPage - 1) * pageSize + 1;
  const endCount = currentPage * pageSize;
  const actualEndCount = Math.min(endCount, totalCount);

  return (
    <p className='text-neutral-500 font-medium text-sm'>
      Showing {startCount} to {actualEndCount} of {totalCount}
    </p>
  );
};
