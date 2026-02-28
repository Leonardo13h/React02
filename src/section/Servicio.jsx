
import { Truck, Package, Shield, Clock, MapPin, Headphones, Plane, Van, Car } from 'lucide-react';


  
  const Servicio = () => {
    const servicios = [
      { icon: <Truck size={40} />, titulo: 'Transporte de Carga', desc: 'Servicio nacional e internacional con flota propia', color: '#4361ee' },
      { icon: <Package size={40} />, titulo: 'Almacenamiento', desc: 'Bodegas climatizadas y seguras', color: '#f72585' },
      { icon: <Shield size={40} />, titulo: 'Carga Asegurada', desc: 'Protección total para tu mercancía', color: '#4cc9f0' },
      { icon: <Clock size={40} />, titulo: 'Entrega Express', desc: 'Servicio 24/48 horas', color: '#f8961e' },
      { icon: <MapPin size={40} />, titulo: 'Rastreo GPS', desc: 'Seguimiento en tiempo real', color: '#43aa8b' },
      { icon: <Headphones size={40} />, titulo: 'Soporte 24/7', desc: 'Atención al cliente permanente', color: '#9c89b8' },
      { icon: <Plane size={40} />, titulo: 'Servicio aereo', desc: 'Atención al cliente permanente', color: '#401f70' },
      { icon: < Van size={40} />, titulo: 'Linea Terrestre', desc: 'Servicio activo', color: '#e67e22' },
      { icon: < Car size={40} />, titulo: 'Servio privado', desc: 'Servicio express', color: '#e67e22' }
    ];
    return (
     <section className="py-5">
        <hr className='my-5' />
        <div className="container py-5">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3">NUESTROS SERVICIOS</span>
            <h2 className="display-5 fw-bold mb-3">Soluciones logísticas integrales</h2>
            <p className="lead text-secondary mx-auto" style={{ maxWidth: '700px' }}>
              Ofrecemos una amplia gama de servicios diseñados para cubrir todas tus necesidades de transporte y almacenamiento.
            </p>
          </div>

          <div className="row g-4">
            {servicios.map((servicio, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="card h-100 border-0 shadow-sm hover-lift">
                  <div className="card-body text-center p-4">
                    <div className="d-inline-flex p-3 rounded-3 mb-4"
                      style={{ backgroundColor: `${servicio.color}20`, color: servicio.color }}>
                      {servicio.icon}
                    </div>
                    <h3 className="h4 fw-bold mb-3">{servicio.titulo}</h3>
                    <p className="text-secondary mb-3">{servicio.desc}</p>
                    <a href="#" className="text-decoration-none fw-semibold" style={{ color: servicio.color }}>
                      Saber más →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <hr className='my-5' />

        <style jsx>{`
                .hover-lift:hover {
                    transform: translateY(-5px);
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
                }
            `}</style>
      </section>
    )
  }
  
  export default Servicio


