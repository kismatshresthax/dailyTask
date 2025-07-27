import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchUsers, type User } from '../../assets/api';
import useLocalStorage from '../../hooks/useLocalStorage';
import Input from '../../components/Input';
import Button from '../../components/Button';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import UserCard from '../../components/UserCard';
import UserTable from './UserTable';
import { PaginationSection } from '../../components/DataTable/PaginationSection';

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useLocalStorage<'table' | 'card'>('userViewMode', 'table');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setIsLoading(true);
        const data = await fetchUsers();
        setUsers(data);
        setFilteredUsers(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load users');
      } finally {
        setIsLoading(false);
      }
    };

    loadUsers();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
    setCurrentPage(1);
  }, [searchTerm, users]);
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  const handleUserClick = (id: number) => {
    navigate(`/user/${id}`);
  };

  const handleRetry = () => {
    setError(null);
    setIsLoading(true);
    fetchUsers()
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setCurrentPage(1);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Failed to load users');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1);
  };

  const handleViewModeChange = (mode: 'table' | 'card') => {
    setViewMode(mode);
  };

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold text-gray-800 mb-6'>User Dashboard</h1>

      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6'>
        <div className='w-full md:w-1/2 relative'>
          <Input
            type='text'
            placeholder='Search by name or email...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={clearSearch}
              className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
              title='Clear search'>
              <svg className='h-4 w-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              </svg>
            </button>
          )}
        </div>
        <div className='flex gap-2'>
          <Button
            variant={viewMode === 'table' ? 'primary' : 'secondary'}
            onClick={() => handleViewModeChange('table')}>
            Table View
          </Button>
          <Button
            variant={viewMode === 'card' ? 'primary' : 'secondary'}
            onClick={() => handleViewModeChange('card')}>
            Card View
          </Button>
        </div>
      </div>
      {searchTerm && !isLoading && !error && (
        <div className='mb-4 text-sm text-gray-600'>
          {filteredUsers.length === 0
            ? `No users found for "${searchTerm}"`
            : `Showing ${Math.min(paginatedUsers.length, filteredUsers.length)} of ${filteredUsers.length} users for "${searchTerm}"`}
        </div>
      )}
      {!isLoading && !error && filteredUsers.length > 0 && (
        <div className='mb-4 text-sm text-gray-600'>
          Showing {startIndex + 1}-{Math.min(endIndex, totalItems)} of {totalItems} users
        </div>
      )}

      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} onRetry={handleRetry} />
      ) : filteredUsers.length === 0 ? (
        <div className='bg-yellow-50 border-l-4 border-yellow-400 p-4'>
          <div className='flex'>
            <div className='flex-shrink-0'>
              <svg
                className='h-5 w-5 text-yellow-400'
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 20 20'
                fill='currentColor'>
                <path
                  fillRule='evenodd'
                  d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z'
                  clipRule='evenodd'
                />
              </svg>
            </div>
            <div className='ml-3'>
              <p className='text-sm text-yellow-700'>
                {searchTerm
                  ? `No users found matching "${searchTerm}". Try different search terms.`
                  : 'No users found matching your search criteria.'}
              </p>
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className='mt-2 text-sm text-yellow-800 underline hover:text-yellow-900'>
                  Clear search and show all users
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className='space-y-4'>
          {viewMode === 'table' ? (
            <UserTable
              users={paginatedUsers}
              onUserClick={handleUserClick}
              showPagination={false}
            />
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {paginatedUsers.map((user) => (
                <UserCard key={user.id} user={user} onClick={handleUserClick} />
              ))}
            </div>
          )}

          {filteredUsers.length > 0 && (
            <PaginationSection
              currentPage={currentPage}
              pageSize={pageSize}
              pageCount={totalPages}
              totalCount={totalItems}
              onPageSizeChange={handlePageSizeChange}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default UserList;
