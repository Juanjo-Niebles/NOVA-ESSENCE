import Link from "next/link";
import { enlaceWhatsapp, producto } from "@/content/producto";
import { IcoFacebook, IcoInstagram, IcoTiktok, IcoWhatsapp } from "./Iconos";

export default function PiePagina() {
  return (
    <>
      <footer className="footer" id="contacto">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="logo-w"><img src="/logo.svg" alt={producto.nombre} /></div>
              <p style={{ maxWidth: 300, margin: "18px 0 0" }}>Perfumes originales en botella y decants para que encuentres tu esencia.</p>
              <div className="social">
                <a href="#" aria-label="Instagram"><IcoInstagram /></a>
                <a href="#" aria-label="TikTok"><IcoTiktok /></a>
                <a href="#" aria-label="Facebook"><IcoFacebook /></a>
              </div>
            </div>
            <div>
              <h4>Tienda</h4>
              <ul>
                <li><Link href="/#categorias">Hombres</Link></li>
                <li><Link href="/#categorias">Mujeres</Link></li>
                <li><Link href="/#decants">Decants</Link></li>
                <li><Link href="/#colecciones">Árabes</Link></li>
                <li><Link href="/#colecciones">Diseñador</Link></li>
              </ul>
            </div>
            <div>
              <h4>Ayuda</h4>
              <ul>
                <li><a href="#">Envíos y entregas</a></li>
                <li><a href="#">Cambios y devoluciones</a></li>
                <li><a href="#">Preguntas frecuentes</a></li>
                <li><a href={enlaceWhatsapp()}>Contacto por WhatsApp</a></li>
              </ul>
            </div>
            <div>
              <h4>Medios de pago</h4>
              <div className="pay"><span>VISA</span><span>MASTERCARD</span><span>PSE</span><span>NEQUI</span><span>CONTRA ENTREGA</span></div>
            </div>
          </div>
          <div className="copy">
            <span>© 2026 {producto.nombre}. Todos los derechos reservados.</span>
            <span>Hecho en NEXT</span>
          </div>
        </div>
      </footer>
      <a className="wa-float" href={enlaceWhatsapp()} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
        <IcoWhatsapp />
      </a>
    </>
  );
}
