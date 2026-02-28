export default function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const base = 'btn';
  const styles = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
  };
  const cls = [base, styles[variant] || styles.primary, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

