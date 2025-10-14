import "../../styles/atoms/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return <footer className="footer-global">© {year} ByteLab - Todos los derechos reservados</footer>;
}
