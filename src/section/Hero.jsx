import React from 'react'
import { Truck, Shield, Clock, MapPin } from 'lucide-react';
const Hero = () => {
  return (
     <section className="min-vh-100 d-flex align-items-center bg-white overflow-hidden">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        {/* Columna izquierda - Contenido */}
                        <div className="col-lg-6">
                            <div className="pe-lg-5">
                                <span className="badge bg-warning text-dark px-3 py-2 mb-4 fw-semibold">
                                    ★ 15 AÑOS DE EXPERIENCIA
                                </span>

                                <h1 className="display-4 fw-bold mb-4 lh-1 text-dark">
                                    Transporte seguro y <span className="text-warning">confiable</span> en todo el país
                                </h1>

                                <p className="lead text-secondary mb-5 fs-4">
                                    Somos tu socio estratégico en logística, ofreciendo soluciones de transporte terrestre con tecnología de punta y el mejor equipo humano.
                                </p>

                                {/* Features */}
                                <div className="row g-4 mb-5">
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-warning bg-opacity-10 p-3 rounded-3">
                                                <Truck size={28} className="text-warning" />
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-1">Flota propia</h5>
                                                <p className="text-secondary mb-0">20+ unidades</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-warning bg-opacity-10 p-3 rounded-3">
                                                <Shield size={28} className="text-warning" />
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-1">Seguro incluido</h5>
                                                <p className="text-secondary mb-0">Cobertura total</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-warning bg-opacity-10 p-3 rounded-3">
                                                <Clock size={28} className="text-warning" />
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-1">Entrega puntual</h5>
                                                <p className="text-secondary mb-0">99% cumplimiento</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-warning bg-opacity-10 p-3 rounded-3">
                                                <MapPin size={28} className="text-warning" />
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-1">GPS en vivo</h5>
                                                <p className="text-secondary mb-0">Rastreo 24/7</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Botones */}
                                <div className="d-flex gap-3">
                                    <a href="#contacto" className="btn btn-warning btn-lg px-4 fw-semibold">
                                        Cotizar ahora
                                    </a>
                                    <a href="#servicios" className="btn btn-outline-secondary btn-lg px-4">
                                        Conocer más
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Columna derecha - Imagen con estadísticas */}
                        <div className="col-lg-6">
                            <div className="position-relative">
                                <img
                                    src="img/semi-truck-highway-sunset.jpg"
                                    alt="Camión ACME"
                                    className="img-fluid rounded-4 shadow-lg"
                                />

                                {/* Tarjeta flotante */}
                                <div className="position-absolute bottom-0 start-0 bg-white p-4 rounded-4 shadow m-4" style={{ maxWidth: '250px' }}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div>
                                            <h2 className="display-6 fw-bold text-warning mb-0">+15</h2>
                                            <p className="text-secondary mb-0">Años de experiencia</p>
                                        </div>
                                        <div className="vr" style={{ height: '50px' }}></div>
                                        <div>
                                            <h2 className="display-6 fw-bold text-warning mb-0">5k</h2>
                                            <p className="text-secondary mb-0">Clientes satisfechos</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}

export default Hero