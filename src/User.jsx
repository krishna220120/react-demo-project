// User component
import React from 'react';
const User = ({user}) => {
  return (
    <div className="user-profile">
          <hr/>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default User;
