import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { MTSL_CONTACT } from '../data/mtslData';
import type { TranslationContent } from '../data/translations';

interface ContactSectionProps {
  t: TranslationContent['contact'];
}

export function ContactSection({ t }: ContactSectionProps) {
  const { lat, lon } = MTSL_CONTACT.mapCoords;
  const bbox = `${lon - 0.008},${lat - 0.006},${lon + 0.008},${lat + 0.006}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Av. Ho Chi Min 106, Bairro do Alto-Maé, Maputo, Moçambique'
  )}`;

  return (
    <section
      id="contactos"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">{t.kicker}</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
                {t.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.subtitle}
              </p>

              <ul className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm dark:divide-slate-800 dark:border-slate-800">
                <li className="flex items-start gap-3 py-4">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85] dark:text-[#66DCE8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.phonesLabel}
                    </p>
                    <div className="mt-1 flex flex-col gap-1 font-semibold text-[#0F2D59] dark:text-white tabular-nums">
                      <a
                        href={`tel:+${MTSL_CONTACT.phonePrimaryRaw}`}
                        className="hover:text-[#0B7A85] dark:hover:text-[#66DCE8] transition-colors"
                      >
                        {MTSL_CONTACT.phonePrimary}
                      </a>
                      <a
                        href={`tel:+${MTSL_CONTACT.phoneSecondaryRaw}`}
                        className="hover:text-[#0B7A85] dark:hover:text-[#66DCE8] transition-colors"
                      >
                        {MTSL_CONTACT.phoneSecondary}
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-4">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85] dark:text-[#66DCE8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.emailLabel}
                    </p>
                    <a
                      href={`mailto:${MTSL_CONTACT.email}`}
                      className="mt-1 inline-block font-semibold text-[#0F2D59] dark:text-white hover:text-[#0B7A85] dark:hover:text-[#66DCE8] transition-colors break-all"
                    >
                      {MTSL_CONTACT.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85] dark:text-[#66DCE8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.addressLabel}
                    </p>
                    <p className="mt-1 font-semibold text-[#0F2D59] dark:text-white">
                      {MTSL_CONTACT.address}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2D59] transition-colors hover:border-[#0B7A85] hover:text-[#0B7A85] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#66DCE8] dark:hover:text-[#66DCE8]"
              >
                {t.directionsBtn}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white h-full min-h-[320px] lg:min-h-[420px] dark:border-slate-800 dark:bg-slate-900">
              <iframe
                title={t.mapTitle}
                src={osmEmbedUrl}
                loading="lazy"
                className="h-full min-h-[320px] w-full border-0 lg:min-h-[420px] dark:brightness-90 dark:contrast-110"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
