import "../../styles/atoms/fixedFooter.css";

export default function FixedFooter() {
  const year = new Date().getFullYear();
  return <footer className="footer-fixed">© {year} ByteLab - Todos los derechos reservados</footer>;
}
