import { useEffect, useState } from 'react';

export default function Home() {
  const [nav, setNav] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/navigation')
      .then(r => r.json())
      .then(data => setNav(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Navigation</h1>
      <ul>
        {nav.map((n, i) => (
          <li key={i}>
            <a href={`/category?name=${encodeURIComponent(n.title)}`} style={{ color: 'blue' }}>
              {n.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
