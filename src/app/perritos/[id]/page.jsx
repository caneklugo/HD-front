'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import StatusBox from '@/components/StatusBox';
import { apiFetch } from '@/lib/api';

export default function PerritoDetailPage() {
  const params = useParams();
  const id = Number(params?.id);
  const router = useRouter();

  const [perro, setPerro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [nombreSolicitante, setNombreSolicitante] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await apiFetch(`/perritos/${id}`);
        setPerro(data);
      } catch (err) {
        setError(err.message || 'Error al cargar perrito');
      } finally {
        setLoading(false);
      }
    };
    if (!Number.isNaN(id)) load();
  }, [id]);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!nombreSolicitante || !telefono || !correo) {
      setFormError('Nombre, teléfono y correo son obligatorios');
      return;
    }

    try {
      setFormLoading(true);
      await apiFetch('/solicitudes', {
        method: 'POST',
        body: JSON.stringify({
          perrito_id: id,
          nombre_solicitante: nombreSolicitante,
          telefono,
          correo,
          mensaje,
        }),
      });
      setFormSuccess('Solicitud enviada correctamente');
      setNombreSolicitante('');
      setTelefono('');
      setCorreo('');
      setMensaje('');
    } catch (err) {
      setFormError(err.message || 'Error al enviar la solicitud');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) return <StatusBox loading />;

  if (error || !perro) {
    return (
      <div>
        <StatusBox error={error || 'Perrito no encontrado'} />
        <Button variant="secondary" onClick={() => router.push('/')}>
          Volver
        </Button>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)' }}>
      <Card title={perro.nombre}>
        {perro.foto_url && (
          <img
            src={perro.foto_url}
            alt={perro.nombre}
            style={{ width: '100%', borderRadius: 10, marginBottom: 12 }}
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
        {perro.descripcion && (
          <p style={{ marginTop: 8 }}>{perro.descripcion}</p>
        )}
        <Button variant="secondary" style={{ marginTop: 10 }} onClick={() => router.push('/')}>
          Volver a la galería
        </Button>
      </Card>

      <Card title="Enviar solicitud de adopción">
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-label">Nombre completo *</label>
            <Input
              value={nombreSolicitante}
              onChange={(e) => setNombreSolicitante(e.target.value)}
              placeholder="Tu nombre"
            />
          </div>
          <div className="form-row">
            <label className="form-label">Teléfono *</label>
            <Input
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="Tu teléfono"
            />
          </div>
          <div className="form-row">
            <label className="form-label">Correo electrónico *</label>
            <Input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="tu@correo.com"
            />
          </div>
          <div className="form-row">
            <label className="form-label">Mensaje (opcional)</label>
            <textarea
              className="input"
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Cuéntanos sobre ti y por qué quieres adoptar."
            />
          </div>
          <StatusBox loading={formLoading} error={formError} success={formSuccess} />
          <Button type="submit" variant="primary" disabled={formLoading}>
            {formLoading ? 'Enviando...' : 'Enviar solicitud'}
          </Button>
        </form>
      </Card>
    </div>
  );
}

