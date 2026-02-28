export default function Card({ title, children, className = '' }) {
  return (
    <div className={['card', className].filter(Boolean).join(' ')}>
      {title ? <h3 className="card-title">{title}</h3> : null}
      <div>{children}</div>
    </div>
  );
}

