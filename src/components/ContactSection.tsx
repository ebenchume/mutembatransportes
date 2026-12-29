import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { MTSL_CONTACT } from '../data/mtslData';

export function ContactSection() {
  const { lat, lon } = MTSL_CONTACT.mapCoords;
  const bbox = `${lon - 0.008},${lat - 0.006},${lon + 0.008},${lat + 0.006}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Av. Ho Chi Min 106, Bairro do Alto-Maé, Maputo, Moçambique'
  )}`;

  return (
    <section id="contactos" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#0B7A85]">Contactos</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] sm:text-4xl">
                Fale com a MTSL em Maputo
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                A nossa sede encontra-se no Bairro do Alto-Maé, com disponibilidade para
                atendimento telefónico, WhatsApp e correio electrónico.
              </p>

              <ul className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                <li className="flex items-start gap-3 py-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Telefones</p>
                    <div className="mt-1 flex flex-col gap-1 font-semibold text-[#0F2D59] tabular-nums">
                      <a
                        href={`tel:+${MTSL_CONTACT.phonePrimaryRaw}`}
                        className="hover:text-[#0B7A85] transition-colors"
                      >
                        {MTSL_CONTACT.phonePrimary}
                      </a>
                      <a
                        href={`tel:+${MTSL_CONTACT.phoneSecondaryRaw}`}
                        className="hover:text-[#0B7A85] transition-colors"
                      >
                        {MTSL_CONTACT.phoneSecondary}
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <a
                      href={`mailto:${MTSL_CONTACT.email}`}
                      className="mt-1 inline-block font-semibold text-[#0F2D59] hover:text-[#0B7A85] transition-colors break-all"
                    >
                      {MTSL_CONTACT.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Endereço</p>
                    <p className="mt-1 font-semibold text-[#0F2D59]">{MTSL_CONTACT.address}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2D59] transition-colors hover:border-[#0B7A85] hover:text-[#0B7A85]"
              >
                Ver direcções no mapa
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white h-full min-h-[320px] lg:min-h-[420px]">
              <iframe
                title="Mapa da sede da MTSL na Av. Ho Chi Min, Bairro do Alto-Maé, Maputo"
                src={osmEmbedUrl}
                loading="lazy"
                className="h-full min-h-[320px] w-full border-0 lg:min-h-[420px]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
