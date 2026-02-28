export default function StatusBox({ loading, error, success }) {
  if (loading) return <div className="status status--loading">Procesando...</div>;
  if (error) return <div className="status status--error">{error}</div>;
  if (success) return <div className="status status--success">{success}</div>;
  return null;
}

