import React from 'react';

function UsersList({ users, onDeleteUser }) {
  const userEntries = Object.entries(users);

  if (!userEntries.length) {
    return <p>No registered users yet.</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Registered Users</h2>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th>Email</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {userEntries.map(([email, { role }]) => (
            <tr key={email}>
              <td>{email}</td>
              <td>{role}</td>
              <td><button onClick={() => onDeleteUser(email)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersList;
