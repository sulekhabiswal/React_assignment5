import React from 'react';

const UserCard = ({ user }) => {
    // Mocking job title and department based on available data
    const jobTitle = user.company.bs.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1))[0] || 'Professional';
    const department = user.company.name.split(' ')[0];

    // Dynamic avatar using DiceBear with a red background like the image
    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}&backgroundColor=ea6472`;

    return (
        <div className="card">
            <div className="avatar-container">
                <img src={avatarUrl} alt={user.name} className="avatar" />
            </div>

            <div className="user-info">
                <p className="user-name"><span className="label">Name:</span> {user.name}</p>

                <p><span className="label">Job Title:</span> {jobTitle}</p>
                <p><span className="label">Department:</span> {department}</p>
                <p><span className="label">Office Phone:</span> +987654321</p>
                <p><span className="label">Mobile:</span> +987654321</p>
                <p><span className="label">Email:</span> {user.email.toLowerCase()}</p>
            </div>
        </div>
    );
};

export default UserCard;
