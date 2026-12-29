import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  MapPin,
  RefreshCw,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface WeatherCity {
  id: string;
  label: string;
  region: string;
  lat: number;
  lon: number;
}

const WEATHER_CITIES: WeatherCity[] = [
  { id: 'maputo', label: 'Maputo', region: 'Sede', lat: -25.9692, lon: 32.5732 },
  { id: 'matola', label: 'Matola', region: 'Maputo', lat: -25.9622, lon: 32.4589 },
  { id: 'xaixai', label: 'Xai-Xai', region: 'Gaza', lat: -25.0519, lon: 33.6442 },
  { id: 'inhambane', label: 'Inhambane', region: 'Inhambane', lat: -23.865, lon: 35.3833 },
  { id: 'beira', label: 'Beira', region: 'Sofala', lat: -19.8436, lon: 34.8389 },
  { id: 'chimoio', label: 'Chimoio', region: 'Manica', lat: -19.1164, lon: 33.4833 },
  { id: 'tete', label: 'Tete', region: 'Tete', lat: -16.1564, lon: 33.5867 },
  { id: 'quelimane', label: 'Quelimane', region: 'Zambézia', lat: -17.8786, lon: 36.8883 },
  { id: 'nampula', label: 'Nampula', region: 'Nampula', lat: -15.1165, lon: 39.2666 },
  { id: 'pemba', label: 'Pemba', region: 'Cabo Delgado', lat: -12.974, lon: 40.5178 },
  { id: 'lichinga', label: 'Lichinga', region: 'Niassa', lat: -13.3128, lon: 35.2406 },
  { id: 'nelspruit', label: 'Mbombela', region: 'África do Sul', lat: -25.4753, lon: 30.9694 },
  { id: 'johannesburg', label: 'Joanesburgo', region: 'África do Sul', lat: -26.2041, lon: 28.0473 },
];

interface WeatherData {
  fetchedAt: number;
  current: {
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    rainChance: number;
  };
  daily: {
    date: string;
    weatherCode: number;
    tempMax: number;
    tempMin: number;
    rainChance: number;
  }[];
}

function getCacheKey(cityId: string): string {
  return `mtsl_weather_v1_${cityId}`;
}

function readCache(cityId: string): WeatherData | null {
  try {
    const raw = localStorage.getItem(getCacheKey(cityId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WeatherData;
    if (!parsed || !parsed.current || !Array.isArray(parsed.daily)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(cityId: string, data: WeatherData): void {
  try {
    localStorage.setItem(getCacheKey(cityId), JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

type WeatherLabels = TranslationContent['weather']['conditions'];

function mapWeatherMeta(code: number, labels: WeatherLabels) {
  if (code === 0) return { label: labels.clear, Icon: Sun, kind: 'clear' as const };
  if (code === 1) return { label: labels.mainlyClear, Icon: Sun, kind: 'clear' as const };
  if (code === 2) return { label: labels.partlyCloudy, Icon: CloudSun, kind: 'clear' as const };
  if (code === 3) return { label: labels.overcast, Icon: Cloud, kind: 'clear' as const };
  if (code === 45 || code === 48) return { label: labels.fog, Icon: CloudFog, kind: 'fog' as const };
  if (code >= 51 && code <= 57) return { label: labels.drizzle, Icon: CloudDrizzle, kind: 'rain' as const };
  if ((code >= 61 && code <= 65) || (code >= 80 && code <= 81))
    return { label: labels.rain, Icon: CloudRain, kind: 'rain' as const };
  if (code === 66 || code === 67 || code === 82)
    return { label: labels.heavyRain, Icon: CloudRain, kind: 'storm' as const };
  if (code >= 95 && code <= 99)
    return { label: labels.thunderstorm, Icon: CloudLightning, kind: 'storm' as const };
  return { label: labels.variable, Icon: CloudSun, kind: 'clear' as const };
}

function formatDayLabel(dateStr: string, idx: number, lang: Language, todayLabel: string): string {
  if (idx === 0) return todayLabel;
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const locale = lang === 'pt' ? 'pt-MZ' : lang === 'fr' ? 'fr-FR' : 'en-GB';
    return new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      timeZone: 'UTC',
    }).format(dt);
  } catch {
    return dateStr;
  }
}

function formatUpdatedTime(ts: number, lang: Language): string {
  try {
    const locale = lang === 'pt' ? 'pt-MZ' : lang === 'fr' ? 'fr-FR' : 'en-GB';
    return new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

interface WeatherSectionProps {
  t: TranslationContent['weather'];
  lang: Language;
}

export function WeatherSection({ t, lang }: WeatherSectionProps) {
  const [selectedCityId, setSelectedCityId] = useState<string>('maputo');
  const [data, setData] = useState<WeatherData | null>(() => readCache('maputo'));
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [usingCache, setUsingCache] = useState<boolean>(false);

  const city = WEATHER_CITIES.find((c) => c.id === selectedCityId) ?? WEATHER_CITIES[0];

  const fetchWeather = useCallback(async (targetCity: WeatherCity) => {
    setLoading(true);
    setError(false);
    setUsingCache(false);

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${targetCity.lat}&longitude=${targetCity.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&timezone=auto&forecast_days=5`;

    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      if (!json?.current || !json?.daily?.time) {
        throw new Error('Malformed Open-Meteo response');
      }

      const nextData: WeatherData = {
        fetchedAt: Date.now(),
        current: {
          temp: Math.round(Number(json.current.temperature_2m)),
          feelsLike: Math.round(Number(json.current.apparent_temperature)),
          humidity: Math.round(Number(json.current.relative_humidity_2m)),
          windSpeed: Math.round(Number(json.current.wind_speed_10m)),
          weatherCode: Number(json.current.weather_code ?? 0),
          rainChance: Math.round(Number(json.daily.precipitation_probability_max?.[0] ?? 0)),
        },
        daily: (json.daily.time as string[]).slice(0, 5).map((date, i) => ({
          date,
          weatherCode: Number(json.daily.weather_code?.[i] ?? 0),
          tempMax: Math.round(Number(json.daily.temperature_2m_max?.[i] ?? 0)),
          tempMin: Math.round(Number(json.daily.temperature_2m_min?.[i] ?? 0)),
          rainChance: Math.round(Number(json.daily.precipitation_probability_max?.[i] ?? 0)),
        })),
      };

      setData(nextData);
      writeCache(targetCity.id, nextData);
    } catch {
      const cached = readCache(targetCity.id);
      if (cached) {
        setData(cached);
        setUsingCache(true);
      } else {
        setData(null);
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const cached = readCache(city.id);
    if (cached) setData(cached);
    void fetchWeather(city);
  }, [city, fetchWeather]);

  const currentMeta = data ? mapWeatherMeta(data.current.weatherCode, t.conditions) : null;

  const advisory = (() => {
    if (!data || !currentMeta) return null;
    if (currentMeta.kind === 'storm') return { text: t.advisories.storm, level: 'warn' as const };
    if (currentMeta.kind === 'rain' || data.current.rainChance >= 65)
      return { text: t.advisories.rain, level: 'warn' as const };
    if (currentMeta.kind === 'fog') return { text: t.advisories.fog, level: 'warn' as const };
    if (data.current.windSpeed >= 32) return { text: t.advisories.wind, level: 'warn' as const };
    if (data.current.temp >= 34) return { text: t.advisories.heat, level: 'caution' as const };
    return { text: t.advisories.clear, level: 'ok' as const };
  })();

  const minRange = data ? Math.min(...data.daily.map((d) => d.tempMin)) : 0;
  const maxRange = data ? Math.max(...data.daily.map((d) => d.tempMax)) : 1;
  const span = Math.max(1, maxRange - minRange);

  return (
    <section
      id="meteorologia"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">{t.kicker}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void fetchWeather(city)}
            disabled={loading}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F2D59] transition-colors hover:border-[#0B7A85] hover:text-[#0B7A85] disabled:opacity-60 md:self-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#66DCE8]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            {t.refreshBtn}
          </button>
        </div>

        {/* City selector */}
        <div className="mt-6" role="tablist" aria-label={t.cityLabel}>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {WEATHER_CITIES.map((c) => {
              const active = c.id === city.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCityId(c.id)}
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-[#0B7A85] dark:bg-[#0B7A85]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#0B7A85] hover:text-[#0F2D59] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#66DCE8]'
                  }`}
                >
                  <MapPin className="h-3 w-3 opacity-80" aria-hidden="true" />
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main weather card */}
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {loading && !data ? (
            <div className="flex min-h-[220px] items-center justify-center p-8 text-sm text-slate-500 dark:text-slate-400">
              <RefreshCw className="mr-2 h-4 w-4 animate-spin text-[#0B7A85]" aria-hidden="true" />
              {t.loadingText}
            </div>
          ) : error && !data ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-8 text-center">
              <AlertTriangle className="h-7 w-7 text-amber-500" aria-hidden="true" />
              <p className="text-sm text-slate-600 dark:text-slate-300">{t.errorText}</p>
              <button
                type="button"
                onClick={() => void fetchWeather(city)}
                className="inline-flex min-h-[38px] items-center rounded-md bg-[#0F2D59] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1B4B8A] dark:bg-[#0B7A85]"
              >
                {t.retryBtn}
              </button>
            </div>
          ) : data && currentMeta ? (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Current conditions */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F2D59] to-[#0B7A85] p-6 text-white sm:p-8 lg:col-span-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/75">
                      {city.region}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold">{city.label}</h3>
                    <p className="mt-0.5 text-sm text-white/85">{currentMeta.label}</p>
                  </div>
                  <currentMeta.Icon className="h-12 w-12 shrink-0 text-[#9CECF4]" aria-hidden="true" />
                </div>

                <div className="my-6 flex items-baseline gap-2 tabular-nums">
                  <span className="text-5xl font-bold tracking-tight sm:text-6xl">
                    {data.current.temp}°
                  </span>
                  <span className="text-lg font-medium text-white/80">C</span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/20 pt-4 text-xs sm:grid-cols-4 lg:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-[#9CECF4]" aria-hidden="true" />
                    <div>
                      <p className="text-white/70">{t.feelsLike}</p>
                      <p className="font-semibold tabular-nums">{data.current.feelsLike}°C</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-[#9CECF4]" aria-hidden="true" />
                    <div>
                      <p className="text-white/70">{t.humidity}</p>
                      <p className="font-semibold tabular-nums">{data.current.humidity}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="h-4 w-4 text-[#9CECF4]" aria-hidden="true" />
                    <div>
                      <p className="text-white/70">{t.wind}</p>
                      <p className="font-semibold tabular-nums">{data.current.windSpeed} km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CloudRain className="h-4 w-4 text-[#9CECF4]" aria-hidden="true" />
                    <div>
                      <p className="text-white/70">{t.rainChance}</p>
                      <p className="font-semibold tabular-nums">{data.current.rainChance}%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5-day forecast + operational advisory */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0F2D59] dark:text-white">
                      {t.forecastTitle}
                    </h4>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.updatedAtLabel} {formatUpdatedTime(data.fetchedAt, lang)}
                      {usingCache ? ` · ${t.offlineCacheNote}` : ''}
                    </span>
                  </div>

                  <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                    {data.daily.map((day, idx) => {
                      const dMeta = mapWeatherMeta(day.weatherCode, t.conditions);
                      const leftPct = ((day.tempMin - minRange) / span) * 100;
                      const widthPct = Math.max(12, ((day.tempMax - day.tempMin) / span) * 100);
                      return (
                        <div
                          key={day.date}
                          className="grid grid-cols-12 items-center gap-2 py-2.5 text-sm"
                        >
                          <div className="col-span-4 font-semibold capitalize text-[#0F2D59] dark:text-slate-100 sm:col-span-3">
                            {formatDayLabel(day.date, idx, lang, t.todayLabel)}
                          </div>
                          <div className="col-span-3 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 sm:col-span-3">
                            <dMeta.Icon className="h-4 w-4 shrink-0 text-[#0B7A85] dark:text-[#66DCE8]" aria-hidden="true" />
                            <span className="tabular-nums">{day.rainChance}%</span>
                          </div>
                          <div className="hidden sm:col-span-4 sm:flex sm:items-center sm:gap-2">
                            <span className="w-7 text-right text-xs text-slate-500 tabular-nums dark:text-slate-400">
                              {day.tempMin}°
                            </span>
                            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                              <div
                                className="absolute top-0 h-full rounded-full bg-gradient-to-r from-[#0B7A85] to-[#C81E2B]"
                                style={{
                                  left: `${Math.min(88, leftPct)}%`,
                                  width: `${Math.min(100 - Math.min(88, leftPct), widthPct)}%`,
                                }}
                              />
                            </div>
                            <span className="w-7 text-xs font-semibold text-[#0F2D59] tabular-nums dark:text-white">
                              {day.tempMax}°
                            </span>
                          </div>
                          <div className="col-span-5 text-right text-xs font-semibold tabular-nums text-[#0F2D59] dark:text-white sm:hidden">
                            <span className="font-normal text-slate-500 dark:text-slate-400">
                              {day.tempMin}°
                            </span>{' '}
                            / {day.tempMax}°
                          </div>
                          <div className="hidden sm:col-span-2 sm:block sm:truncate sm:text-right sm:text-[11px] sm:text-slate-500 dark:sm:text-slate-400">
                            {dMeta.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {advisory && (
                  <div
                    className={`mt-5 rounded-lg border p-3.5 text-xs leading-relaxed sm:text-sm ${
                      advisory.level === 'warn'
                        ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-100'
                        : advisory.level === 'caution'
                          ? 'border-orange-200 bg-orange-50 text-orange-900 dark:border-orange-800/70 dark:bg-orange-950/50 dark:text-orange-100'
                          : 'border-[#0B7A85]/35 bg-[#E0F4F6] text-[#0F2D59] dark:border-[#0B7A85]/50 dark:bg-[#0B7A85]/15 dark:text-slate-100'
                    }`}
                  >
                    <p className="font-bold">{t.advisoryTitle}</p>
                    <p className="mt-1">{advisory.text}</p>
                  </div>
                )}

                <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-500">{t.sourceNote}</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
