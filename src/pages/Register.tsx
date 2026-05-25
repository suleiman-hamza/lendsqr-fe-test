// src/pages/Register.tsx
export const Register = () => {
  const handleSubmit = (e: React.FormEvent) => e.preventDefault();

  return (
    <div>
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '300px' }}>
        <label>
          Full Name:
          <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </label>

        <label>
          Email:
          <input type="email" placeholder="you@example.com" style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </label>
        
        <label>
          Password:
          <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </label>

        <button type="submit" style={{ padding: '10px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;