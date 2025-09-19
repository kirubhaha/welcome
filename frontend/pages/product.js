import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Product() {
  const router = useRouter();
  const { name } = router.query;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!name) return;
    fetch(`http://localhost:3001/product?name=${name}`)
      .then(r => r.json())
      .then(data => setProduct(data));
  }, [name]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{product.title}</h1>
      <p>{product.description}</p>
      <p>Price: {product.price}</p>
      <p>Rating: {product.rating}</p>
    </div>
  );
}
