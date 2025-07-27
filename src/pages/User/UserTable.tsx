import type { ColumnDef, SortingState } from '@tanstack/react-table';
import  { useEffect, useState } from 'react';
import type { User } from '../../assets/api';
import DataTable from '../../components/DataTable';


interface UserTableProps {
  users: User[];
  onUserClick: (id: number) => void;
  showPagination?: boolean; // Optional prop to control pagination display
}

function UserTable({ users, onUserClick }: UserTableProps) {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [sorting, setSorting] = useState<SortingState>([]);

  // Clear selections when data changes
  useEffect(() => {
    setSelectedRows([]);
  }, [users]);

  const userColumns: ColumnDef<User>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ getValue, row }) => (
        <button 
          onClick={() => onUserClick(row.original.id)}
          className="text-blue-600 hover:text-blue-800 underline bg-none border-none cursor-pointer text-left"
        >
          {String(getValue())}
        </button>
      ),
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ getValue }) => getValue(),
    },
    {
      accessorKey: 'company.name',
      header: 'Company',
      cell: ({ getValue }) => getValue(),
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
      cell: ({ getValue }) => getValue(),
    },
    {
      accessorKey: 'address.city',
      header: 'City',
      cell: ({ getValue }) => getValue(),
    },
    {
      accessorKey: 'website',
      header: 'Website',
      cell: ({ getValue }) => (
        <a 
          href={`https://${getValue()}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 underline"
          onClick={(e) => e.stopPropagation()}
        >
          {String(getValue())}
        </a>
      ),
    },
  ];

  // Checkbox functionality
  const isRowChecked = (rowId: string) => selectedRows.includes(rowId);
  const allChecked = selectedRows.length === users.length && users.length > 0;

  const handleCheckAll = () => {
    if (allChecked) {
      setSelectedRows([]);
    } else {
      setSelectedRows(users.map(user => user.id.toString()));
    }
  };

  const handleRowCheck = (rowId: string) => {
    setSelectedRows(prev => 
      prev.includes(rowId) 
        ? prev.filter(id => id !== rowId)
        : [...prev, rowId]
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        {selectedRows.length > 0 && (
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-700">
              {selectedRows.length} user{selectedRows.length !== 1 ? 's' : ''} selected
            </p>
          </div>
        )}
      </div>
      
      <div className="space-y-4">
        <DataTable<User>
          columns={userColumns}
          data={users}
          isLoading={false}
          sorting={sorting}
          onSortingChange={setSorting}
          checkbox={{
            showCheckbox: true,
            rowIdAccessKey: 'id',
            allChecked,
            onCheckAll: handleCheckAll,
            onRowCheck: handleRowCheck,
            isRowChecked,
          }}
          columnCustomization={{
            showCustomizeColumns: true,
            defaultVisibleColumns: ['name', 'email', 'company.name', 'phone'],
            storageKey: 'userTableColumns',
            minimumVisibleColumns: 2,
          }}
          headerSection={
            <div className="p-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">User List</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Showing {users.length} users
                  </p>
                </div>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}

export default UserTable;