import { useState, useEffect } from "react";

export default function HTTPMethodsDemo() {
  const [data, setData] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(json => setData(json.slice(0,10)));
  }, []);

  const toggleEdit = id => setEditingId(editingId === id ? null : id);
  
  const updateField = (id, field, value) => {
    setData(data.map(user => user.id === id ? {...user, [field]: value} : user));
  };

  const deleteUser = id => {
    if (confirm("Delete user?")) {
      setData(data.filter(user => user.id !== id));
    }
  };

  return (
    <div style={{padding: '2rem', maxWidth: '1000px', margin: '0 auto'}}>
      <table style={{width: '100%', borderCollapse: 'collapse', boxShadow: '0 10px 25px rgba(0,0,0,.1)', borderRadius: '12px', overflow: 'hidden'}}>
        <thead>
          <tr style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
            <th style={{padding: '1rem 1.5rem', color: 'white'}}>ID</th>
            <th style={{padding: '1rem 1.5rem', color: 'white'}}>Name</th>
            <th style={{padding: '1rem 1.5rem', color: 'white'}}>Email</th>
            <th style={{padding: '1rem 1.5rem', color: 'white'}}>Phone</th>
            <th style={{padding: '1rem 1.5rem', color: 'white'}}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(user => {
            const isEditing = editingId === user.id;
            return (
              <tr key={user.id} style={{backgroundColor: isEditing ? '#fffbeb' : 'white'}}>
                <td style={{padding: '1rem 1.5rem', fontWeight: 'bold'}}>{user.id}</td>
                <td style={{padding: '1rem 1.5rem'}}>
                  {isEditing ? (
                    <input value={user.name} onChange={e => updateField(user.id, 'name', e.target.value)}
                      style={{width: '100%', padding: '.5rem', border: '2px solid #3b82f6', borderRadius: '4px'}} />
                  ) : user.name}
                </td>
                <td style={{padding: '1rem 1.5rem'}}>
                  {isEditing ? (
                    <input value={user.email} onChange={e => updateField(user.id, 'email', e.target.value)}
                      style={{width: '100%', padding: '.5rem', border: '2px solid #3b82f6', borderRadius: '4px'}} />
                  ) : user.email}
                </td>
                <td style={{padding: '1rem 1.5rem'}}>
                  {isEditing ? (
                    <input value={user.phone} onChange={e => updateField(user.id, 'phone', e.target.value)}
                      style={{width: '100%', padding: '.5rem', border: '2px solid #3b82f6', borderRadius: '4px'}} />
                  ) : user.phone}
                </td>
                <td style={{padding: '1rem 1.5rem'}}>
                  {isEditing ? (
                    <>
                      <button onClick={() => toggleEdit(user.id)} 
                        style={{background: '#10b981', color: 'white', border: 'none', padding: '.5rem 1rem', borderRadius: '4px', marginRight: '.5rem', cursor: 'pointer'}}>Save</button>
                      <button onClick={() => toggleEdit(user.id)} 
                        style={{background: '#6b7280', color: 'white', border: 'none', padding: '.5rem 1rem', borderRadius: '4px', cursor: 'pointer'}}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => toggleEdit(user.id)} 
                        style={{background: '#3b82f6', color: 'white', border: 'none', padding: '.5rem 1rem', borderRadius: '4px', marginRight: '.5rem', cursor: 'pointer'}}>Edit</button>
                      <button onClick={() => deleteUser(user.id)} 
                        style={{background: '#ef4444', color: 'white', border: 'none', padding: '.5rem 1rem', borderRadius: '4px', cursor: 'pointer'}}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
