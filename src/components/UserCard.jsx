import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1">
      {/* User Avatar */}
      <div className="p-6 flex flex-col items-center text-center">
        <div className="mb-4">
          <img 
            src={user.avatar_url} 
            alt={`${user.login}'s avatar`}
            className="w-24 h-24 rounded-full border-4 border-blue-100 object-cover"
          />
        </div>
        
        {/* Username */}
        <h2 className="text-xl font-bold text-gray-800 mb-1">{user.login}</h2>
        
        {/* GitHub ID */}
        <p className="text-gray-500 text-sm mb-4">ID: {user.id}</p>
        
        {/* Profile Link */}
        <a 
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
        >
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
          </svg>
          View Profile
        </a>
      </div>
      
      {/* User Stats */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <div className="text-center">
            <p className="text-sm text-gray-500">Type</p>
            <p className="font-medium text-gray-800">{user.type || 'User'}</p>
          </div>
          
          <div className="h-8 w-px bg-gray-300"></div>
          
          <div className="text-center">
            <p className="text-sm text-gray-500">Admin</p>
            <p className="font-medium text-gray-800">{user.site_admin ? 'Yes' : 'No'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;