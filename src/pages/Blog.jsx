import bytevision from "../assets/images/VR ByteVision.webp"
import creator16oled from "../assets/images/Laptop Creator 16 OLED.webp"

export default function Blog() {
    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">¡Los mejores productos tecnologicos están por llegar!</h2>


            <div className="row align-items-center mb-5">
                <div className="col-md-6">
                    <img
                        src={bytevision}
                        alt="Gafas de realidad mixta"
                        className="img-fluid rounded"
                    />
                </div>
                <div className="col-md-6">
                    <p className="lead">Gafas de Realidad Mixta ByteVision</p>
                    <p >
                        ByteVision combina realidad virtual y aumentada en un solo visor ligero y elegante.
                        Su panel de alta densidad ofrece imágenes nítidas y colores vibrantes,
                        mientras que el passthrough a color permite ver tu entorno y superponer apps,
                        paneles y contenido 3D con precisión. Con seguimiento inside-out de 6 DoF y control manos/gestos,
                        ByteVision es ideal para productividad inmersiva, diseño 3D, entrenamiento, juegos y presentaciones impactantes.
                        El diseño ergonómico con almohadillas de espuma y correa ajustable permite sesiones largas sin fatiga, y el audio espacial
                        integrado te sumerge sin aislarte por completo.
                    </p>

                </div>
            </div>
            <div className="row align-items-center mb-5">
                <div className="col-md-6">
                    <img
                        src={creator16oled}
                        alt="Laptop OLED para creadores"
                        className="img-fluid rounded"
                    />
                </div>
                <div className="col-md-6 order-md-1">
                    <p className="lead">Laptop Creator 16″ OLED</p>
                    <p>
                        Potencia y fidelidad de color en un chasis delgado.
                        Su pantalla OLED de 16″ ofrece negros profundos, contraste infinito y
                        cobertura profesional de color para edición de foto/video y diseño 3D.
                        Con CPU de alto rendimiento, gráficos dedicados, SSD NVMe y memoria rápida,
                        abre proyectos pesados y exporta en menos tiempo.
                        El teclado retroiluminado y el trackpad de gran tamaño mejoran la comodidad,
                        mientras que su batería optimizada y la carga USB-C te acompañan todo el día.
                    </p>

                </div>
            </div>
        </div>
    );
}
