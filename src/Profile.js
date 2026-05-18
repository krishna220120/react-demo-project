import React from 'react';
import './App.css';

function Profile() {
  const user = {
    name: 'Krishna',
    imageUrl: 'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
    imageSize: 120,
    bio: 'Hedy Lamarr was an inventor and actress. She helped create technology that later contributed to Wi-Fi and Bluetooth.'
  };

  return (
    <div className="profile-container">
      <h1>Profile Page</h1>

      <div className="profile-card">
        <img
          className="avatar"
          src={user.imageUrl}
          alt={user.name}
          style={{
            width: user.imageSize,
            height: user.imageSize,
            borderRadius: '50%'
          }}
        />

        <h2>{user.name}</h2>

        <p>{user.bio}</p>
      </div>
    </div>
  );
}

export default Profile;