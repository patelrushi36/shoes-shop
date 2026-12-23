export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: '#fff', fontSize: '1.1rem' }}>StrideHub</strong>
          <p style={{ fontSize: '0.88rem', marginTop: '4px' }}>
            Modern footwear for running, street, court, and everyday comfort.
          </p>
        </div>
        <p style={{ fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} StrideHub Shoes Shop. Built with React, Express &amp; MongoDB.
        </p>
      </div>
    </footer>
  );
}
