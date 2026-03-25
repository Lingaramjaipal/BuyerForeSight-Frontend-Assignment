import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const UserDetail = () => {
  const { id } = useParams(); // Get ID from URL
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => console.error("Failed to fetch user details", err));
  }, [id]);

  if (loading) return <p>Loading details...</p>;
  if (!user) return <p>User not found.</p>;

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '500px' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '20px' }}>
        ← Back to Dashboard
      </button>
      
      <h2>{user.name} (@{user.username})</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      
      <hr />
      
      <h3>Company</h3>
      <p><strong>Name:</strong> {user.company.name}</p>
      <p><strong>Catchphrase:</strong> {user.company.catchPhrase}</p>
      
      <hr />
      
      <h3>Address</h3>
      <p>
        {user.address.suite}, {user.address.street}<br/>
        {user.address.city}, {user.address.zipcode}
      </p>
    </div>
  );
};

export default UserDetail;