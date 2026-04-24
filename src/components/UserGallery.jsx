import React, { use } from 'react';
import UserCard from './UserCard';
import { usersPromise } from '../services/api';

const UserGallery = () => {
    // Using the new React 19 use() hook to handle the async promise
    const users = use(usersPromise);

    return (
        <div className="gallery-grid">
            {users.map(user => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    );
};

export default UserGallery;
