'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import StatusBox from '@/components/StatusBox';
import { apiFetch } from '@/lib/api';

export default function HomePage() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await apiFetch('/perritos?page=1&limit=12');
        setDogs(data.data || []);
      } catch (err) {
        setError(err.message || 'Error al cargar perritos');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <section>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Huellitas Digitales</h1>
        <p style={{ color: 'var(--color-muted)', maxWidth: 600 }}>
          Explora a nuestros perritos en adopción y encuentra a tu nuevo mejor amigo.
        </p>
      </section>

      <StatusBox loading={loading} error={error} />

      <section className="dogs-grid">
        {dogs.map((perro) => (
          <Card key={perro.id} title={perro.nombre}>
            {perro.foto_url && (
              <img
                src={perro.foto_url}
                alt={perro.nombre}
                style={{
                  width: '100%',
                  height: 180,
                  objectFit: 'cover',
                  borderRadius: 10,
                  marginBottom: 8,
                }}
              />
            )}
            <p>
              <strong>Edad:</strong> {perro.edad} años
            </p>
            <p>
              <strong>Tamaño:</strong> {perro['tamaño']}
            </p>
            <p>
              <strong>Disponible:</strong> {perro.disponible ? 'Sí' : 'No'}
            </p>
            <Link href={`/perritos/${perro.id}`}>
              <Button variant="primary" style={{ marginTop: 8 }}>
                Ver detalles
              </Button>
            </Link>
          </Card>
        ))}
      </section>
    </div>
  );
}

