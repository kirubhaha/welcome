import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';



export default function Category() {
  const router = useRouter();
  const { name } = router.query;
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!name) return;
    fetch(`http://localhost:3001/category?name=${name}`)
      .then(r => r.json())
      .then(data => setProducts(data));
  }, [name]);

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{name} Products</h1>
      <ul>
        {products.map((p, i) => (
          <li key={i}>
            <a href={`/product?name=${encodeURIComponent(p.title)}`} style={{ color: 'green' }}>
              {p.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
