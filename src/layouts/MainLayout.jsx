import { BRAND } from '../assets/brand.js';

export default function MainLayout({ children }) {
  return <>
    <a className="skip" href="#main">Saltar al contenido</a>
    <header className="topbar"><div className="shell nav">
      <a className="brand" href="#main" aria-label="Nexo, inicio"><span className="brand-mark" aria-hidden="true">N</span>{BRAND}</a>
      <span className="nav-link">Catálogo de productos</span>
      <span className="edition">PROYECTO WEB / 01</span>
    </div></header>
    <main id="main" className="shell main">{children}</main>
    <footer className="footer"><div className="shell footer-inner"><span><strong>{BRAND}</strong> · Catálogo interactivo</span><span>React · Vite · Axios</span><span>Proyecto académico · Sin ventas reales</span></div></footer>
  </>;
}
