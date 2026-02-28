'use client';

import { useEffect, useState } from 'react';
import StatusBox from '@/components/StatusBox';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { apiFetch } from '@/lib/api';
import { getToken } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();
  const [hasToken, setHasToken] = useState(false);

  // Crear
  const [nuevo, setNuevo] = useState({
    nombre: '',
    edad: '',
    tamaño: '',
    foto_url: '',
    descripcion: '',
  });
  const [createState, setCreateState] = useState({
    loading: false,
    error: '',
    success: '',
  });

  // Actualizar
  const [update, setUpdate] = useState({
    id: '',
    nombre: '',
    edad: '',
    tamaño: '',
    foto_url: '',
    disponible: '',
    descripcion: '',
  });
  const [updateState, setUpdateState] = useState({
    loading: false,
    error: '',
    success: '',
  });

  // Borrar
  const [deleteId, setDeleteId] = useState('');
  const [deleteState, setDeleteState] = useState({
    loading: false,
    error: '',
    success: '',
  });

  // Foto API externa
  const [fotoRandom, setFotoRandom] = useState('');
  const [fotoState, setFotoState] = useState({
    loading: false,
    error: '',
    success: '',
  });

  // Solicitudes
  const [solicitudes, setSolicitudes] = useState([]);
  const [solState, setSolState] = useState({
    loading: false,
    error: '',
  });

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace('/login');
      return;
    }
    setHasToken(true);
    // cargar solicitudes al entrar
    loadSolicitudes();
  }, [router]);

  const handleCreate = async (ev) => {
    ev.preventDefault();
    setCreateState({ loading: true, error: '', success: '' });
    try {
      const body = {
        nombre: nuevo.nombre.trim(),
        edad: Number(nuevo.edad),
        tamaño: nuevo.tamaño.trim(),
        foto_url: nuevo.foto_url.trim(),
        descripcion: nuevo.descripcion.trim() || null,
      };
      await apiFetch('/perros', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setCreateState({
        loading: false,
        error: '',
        success: 'Perrito creado correctamente',
      });
      setNuevo({
        nombre: '',
        edad: '',
        tamaño: '',
        foto_url: '',
        descripcion: '',
      });
    } catch (err) {
      setCreateState({
        loading: false,
        error: err.message || 'Error al crear perrito',
        success: '',
      });
    }
  };

  const handleUpdate = async (ev) => {
    ev.preventDefault();
    setUpdateState({ loading: true, error: '', success: '' });
    try {
      const id = Number(update.id);
      if (Number.isNaN(id)) {
        throw new Error('ID inválido');
      }
      const body = {};
      if (update.nombre) body.nombre = update.nombre.trim();
      if (update.edad) body.edad = Number(update.edad);
      if (update.tamaño) body.tamaño = update.tamaño.trim();
      if (update.foto_url) body.foto_url = update.foto_url.trim();
      if (update.descripcion) body.descripcion = update.descripcion.trim();
      if (update.disponible !== '') {
        body.disponible = update.disponible === 'true';
      }

      await apiFetch(`/perros/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
      });
      setUpdateState({
        loading: false,
        error: '',
        success: 'Perrito actualizado correctamente',
      });
    } catch (err) {
      setUpdateState({
        loading: false,
        error: err.message || 'Error al actualizar perrito',
        success: '',
      });
    }
  };

  const handleDelete = async (ev) => {
    ev.preventDefault();
    setDeleteState({ loading: true, error: '', success: '' });
    try {
      const id = Number(deleteId);
      if (Number.isNaN(id)) throw new Error('ID inválido');
      await apiFetch(`/perros/${id}`, { method: 'DELETE' });
      setDeleteState({
        loading: false,
        error: '',
        success: 'Perrito borrado (si no tenía solicitudes asociadas)',
      });
    } catch (err) {
      setDeleteState({
        loading: false,
        error: err.message || 'Error al borrar perrito',
        success: '',
      });
    }
  };

  const handleRandomPhoto = async () => {
    setFotoState({ loading: true, error: '', success: '' });
    try {
      const data = await apiFetch('/perros/random-photo');
      setFotoRandom(data.foto_url);
      setFotoState({
        loading: false,
        error: '',
        success: 'Foto obtenida. Copia la URL para usarla al crear/editar perrito.',
      });
    } catch (err) {
      setFotoState({
        loading: false,
        error: err.message || 'Error al obtener foto',
        success: '',
      });
    }
  };

  const loadSolicitudes = async () => {
    setSolState((s) => ({ ...s, loading: true, error: '' }));
    try {
      const data = await apiFetch('/solicitudes?page=1&limit=20');
      setSolicitudes(data.data || data.rows || []);
      setSolState({ loading: false, error: '' });
    } catch (err) {
      setSolState({
        loading: false,
        error: err.message || 'Error al cargar solicitudes',
      });
    }
  };

  if (!hasToken) return null;

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Panel administrador</h1>

      <Card title="Crear perrito">
        <form className="form" onSubmit={handleCreate}>
          <div className="form-row">
            <label className="form-label">Nombre</label>
            <Input
              value={nuevo.nombre}
              onChange={(e) => setNuevo((p) => ({ ...p, nombre: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Edad (años)</label>
            <Input
              type="number"
              value={nuevo.edad}
              onChange={(e) => setNuevo((p) => ({ ...p, edad: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Tamaño</label>
            <Input
              value={nuevo.tamaño}
              onChange={(e) => setNuevo((p) => ({ ...p, tamaño: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Foto URL</label>
            <Input
              value={nuevo.foto_url}
              onChange={(e) => setNuevo((p) => ({ ...p, foto_url: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Descripción</label>
            <textarea
              className="input"
              rows={3}
              value={nuevo.descripcion}
              onChange={(e) => setNuevo((p) => ({ ...p, descripcion: e.target.value }))}
            />
          </div>
          <StatusBox
            loading={createState.loading}
            error={createState.error}
            success={createState.success}
          />
          <Button type="submit" variant="primary" disabled={createState.loading}>
            {createState.loading ? 'Creando...' : 'Crear perrito'}
          </Button>
        </form>
      </Card>

      <Card title="Actualizar perrito">
        <form className="form" onSubmit={handleUpdate}>
          <div className="form-row">
            <label className="form-label">ID del perrito</label>
            <Input
              value={update.id}
              onChange={(e) => setUpdate((p) => ({ ...p, id: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Nombre (opcional)</label>
            <Input
              value={update.nombre}
              onChange={(e) => setUpdate((p) => ({ ...p, nombre: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Edad (opcional)</label>
            <Input
              type="number"
              value={update.edad}
              onChange={(e) => setUpdate((p) => ({ ...p, edad: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Tamaño (opcional)</label>
            <Input
              value={update.tamaño}
              onChange={(e) => setUpdate((p) => ({ ...p, tamaño: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">Foto URL (opcional)</label>
            <Input
              value={update.foto_url}
              onChange={(e) => setUpdate((p) => ({ ...p, foto_url: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <label className="form-label">
              Disponible (opcional: deja vacío para no cambiar)
            </label>
            <select
              className="input"
              value={update.disponible}
              onChange={(e) => setUpdate((p) => ({ ...p, disponible: e.target.value }))}
            >
              <option value="">No cambiar</option>
              <option value="true">Sí</option>
              <option value="false">No</option>
            </select>
          </div>
          <div className="form-row">
            <label className="form-label">Descripción (opcional)</label>
            <textarea
              className="input"
              rows={3}
              value={update.descripcion}
              onChange={(e) => setUpdate((p) => ({ ...p, descripcion: e.target.value }))}
            />
          </div>
          <StatusBox
            loading={updateState.loading}
            error={updateState.error}
            success={updateState.success}
          />
          <Button type="submit" variant="primary" disabled={updateState.loading}>
            {updateState.loading ? 'Actualizando...' : 'Actualizar perrito'}
          </Button>
        </form>
      </Card>

      <Card title="Borrar perrito">
        <form className="form" onSubmit={handleDelete}>
          <div className="form-row">
            <label className="form-label">ID del perrito</label>
            <Input
              value={deleteId}
              onChange={(e) => setDeleteId(e.target.value)}
              placeholder="ID"
            />
          </div>
          <StatusBox
            loading={deleteState.loading}
            error={deleteState.error}
            success={deleteState.success}
          />
          <Button type="submit" variant="primary" disabled={deleteState.loading}>
            {deleteState.loading ? 'Borrando...' : 'Borrar perrito'}
          </Button>
        </form>
      </Card>

      <Card title="Obtener foto de perro (API externa)">
        <div className="form">
          <Button
            type="button"
            variant="secondary"
            onClick={handleRandomPhoto}
            disabled={fotoState.loading}
          >
            {fotoState.loading ? 'Cargando...' : 'Obtener foto de perro'}
          </Button>
          <StatusBox
            loading={fotoState.loading}
            error={fotoState.error}
            success={fotoState.success}
          />
          {fotoRandom && (
            <div>
              <p className="form-label">URL:</p>
              <code style={{ fontSize: '0.8rem' }}>{fotoRandom}</code>
              <div style={{ marginTop: 8 }}>
                <img
                  src={fotoRandom}
                  alt="Perro aleatorio"
                  style={{ maxWidth: 240, borderRadius: 10 }}
                />
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="Solicitudes de adopción">
        <Button
          type="button"
          variant="secondary"
          onClick={loadSolicitudes}
          disabled={solState.loading}
        >
          {solState.loading ? 'Actualizando...' : 'Refrescar lista'}
        </Button>
        <StatusBox loading={solState.loading} error={solState.error} />
        <div style={{ marginTop: 12, maxHeight: 320, overflowY: 'auto' }}>
          {solicitudes.map((s) => (
            <div
              key={s.id}
              style={{
                padding: '0.6rem 0',
                borderBottom: '1px solid var(--color-border)',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <strong>Perrito ID:</strong> {s.perrito_id}
              </div>
              <div>
                <strong>Solicitante:</strong> {s.nombre_solicitante}
              </div>
              <div>
                <strong>Estado:</strong> {s.estado}
              </div>
              <div>
                <strong>Contacto:</strong> {s.telefono} · {s.correo}
              </div>
            </div>
          ))}
          {solicitudes.length === 0 && !solState.loading && !solState.error && (
            <p style={{ color: 'var(--color-muted)' }}>No hay solicitudes todavía.</p>
          )}
        </div>
      </Card>
    </div>
  );
}

