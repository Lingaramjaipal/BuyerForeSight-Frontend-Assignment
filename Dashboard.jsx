import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();

  // 1. Fetch Data
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => console.error("Failed to fetch users", err));
  }, []);

  // 2. Handle Sorting Logic
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // 3. Derive Filtered and Sorted Data (Client-Side)
  const processedUsers = useMemo(() => {
    let result = [...users];

    // Search Filtering
    if (search) {
      const lowercasedSearch = search.toLowerCase();
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(lowercasedSearch) ||
          user.email.toLowerCase().includes(lowercasedSearch)
      );
    }

    // Sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        // Handle nested company name vs flat user name
        const valueA = sortConfig.key === 'company' ? a.company.name : a[sortConfig.key];
        const valueB = sortConfig.key === 'company' ? b.company.name : b[sortConfig.key];

        if (valueA < valueB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valueA > valueB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [users, search, sortConfig]);

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2>User Directory</h2>
      
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by Name or Email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '20px', padding: '8px', width: '300px' }}
      />

      {/* Data Table */}
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ backgroundColor: '#f4f4f4', cursor: 'pointer' }}>
          <tr>
            <th onClick={() => handleSort('name')}>
              Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => handleSort('company')}>
              Company {sortConfig.key === 'company' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
          </tr>
        </thead>
        <tbody>
          {processedUsers.map((user) => (
            <tr 
              key={user.id} 
              onClick={() => navigate(`/user/${user.id}`)}
              style={{ cursor: 'pointer' }}
              // Add a simple hover effect in your CSS class ideally
            >
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
          {processedUsers.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No users found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;