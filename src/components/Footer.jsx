import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-miro-dark text-miro-light pt-24 pb-12 px-8 md:px-16 lg:px-24 border-t border-neutral-900 w-full relative">
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 pb-16 border-b border-neutral-800">
        
        {/* Columna 1 y 2 unificadas: Logo y claim */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="font-heading text-4xl font-bold tracking-tighter text-miro-orange">
            MIRO<span className="text-white">.</span>
          </div>
          <p className="font-body text-neutral-400 text-sm max-w-sm leading-relaxed">
            Dirección estratégica + Contenido cinematográfico. <br />
            Creamos identidades visuales que exigen atención inmediata.
          </p>
        </div>

        {/* Columna 3: Navegación simple */}
        <div className="flex flex-col gap-4">
          <h4 className="font-heading text-xs uppercase tracking-widest font-bold text-neutral-500">// MENÚ</h4>
          <ul className="flex flex-col gap-2 font-body text-sm font-medium uppercase tracking-wider">
            <li><a href="#" className="hover:text-miro-orange transition-colors">Inicio</a></li>
            <li><a href="#" className="hover:text-miro-orange transition-colors">Qué hacemos</a></li>
            <li><a href="#" className="hover:text-miro-orange transition-colors">Quiénes somos</a></li>
            <li><a href="#" className="hover:text-miro-orange transition-colors">Contacto</a></li>
          </ul>
        </div>

        {/* Columna 4: Datos de contacto y Redes abreviadas */}
        <div className="flex flex-col gap-4">
          <h4 className="font-heading text-xs uppercase tracking-widest font-bold text-neutral-500">// CONTACTO</h4>
          <div className="flex flex-col gap-1 font-body text-sm text-neutral-400 mb-4">
            <p className="hover:text-miro-light transition-colors cursor-pointer font-bold text-white mb-1">hola@miro.agency</p>
            <p>Barcelona, España</p>
          </div>
          
          {/* Enlaces RRSS en formato brutalista (siglas) */}
          <div className="flex gap-6 font-heading text-xs font-bold uppercase tracking-wider">
            <a href="#instagram" className="hover:text-miro-orange transition-colors border-b border-transparent hover:border-miro-orange pb-0.5">IG</a>
            <a href="#linkedin" className="hover:text-miro-orange transition-colors border-b border-transparent hover:border-miro-orange pb-0.5">LN</a>
            <a href="#vimeo" className="hover:text-miro-orange transition-colors border-b border-transparent hover:border-miro-orange pb-0.5">VM</a>
          </div>
        </div>

      </div>

      {/* Sub-footer: Créditos Legales */}
      <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs font-body text-neutral-600 gap-4">
        <p>© 2026 MIRO Agencia. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <a href="#privacidad" className="hover:text-neutral-400 transition-colors">Privacidad</a>
          <a href="#cookies" className="hover:text-neutral-400 transition-colors">Cookies</a>
        </div>
      </div>

    </footer>
  );
};