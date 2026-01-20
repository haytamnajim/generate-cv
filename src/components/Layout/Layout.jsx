import React from 'react';

const Layout = ({ children, title }) => {
    return (
        <div className="container">
            <div className="card">
                <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-color)' }}>
                    {title || "Générateur de CV"}
                </h1>
                {children}
            </div>
            <footer style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                &copy; {new Date().getFullYear()} Generator CV Pro
            </footer>
        </div>
    );
};

export default Layout;
