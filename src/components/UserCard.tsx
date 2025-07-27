import React from 'react';
import Button from './Button';
import type { User } from '../assets/api';

interface UserCardProps {
  user: User;
  onClick: (id: number) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{user.email}</p>
        <p className="text-gray-500 text-xs mt-2">{user.company.name}</p>
      </div>
      <div className="bg-gray-50 px-4 py-3 flex justify-end">
        <Button 
          variant="primary"
          size="sm"
          onClick={() => onClick(user.id)}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default UserCard;