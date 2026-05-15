function AuthFormCard({ title, subtitle, children }) {
  return (
    <div className="auth-wrapper">
      <div className="auth-header">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="modern-card">{children}</div>
    </div>
  );
}

export default AuthFormCard;
