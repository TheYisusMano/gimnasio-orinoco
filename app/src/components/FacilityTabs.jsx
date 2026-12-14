import { useRef, useState } from 'react';
import { Camera, Dumbbell, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FLOORPLAN_ZONES } from '@/data/orinocoData';

export default function FacilityTabs({ activeZoneId, onSelectZone }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  const zoneById = Object.fromEntries(FLOORPLAN_ZONES.map((z) => [z.id, z]));

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  const renderRoomButton = (id, extraClass = '') => {
    const r = zoneById[id];
    const active = activeZoneId === r.id;
    return (
      <button
        type="button"
        onClick={() => onSelectZone(r.id)}
        aria-pressed={active}
        className={`flex flex-col justify-between rounded-lg border p-3 text-left transition-colors cursor-pointer ${extraClass} ${
          active
            ? 'border-accent-brand bg-accent-brand text-white'
            : 'border-border bg-card text-foreground hover:bg-muted'
        }`}
      >
        <span
          className={`font-mono text-[11px] font-semibold ${
            active ? 'text-white/80' : 'text-muted-foreground'
          }`}
        >
          ZONA {r.code}
        </span>
        <div>
          <strong className="block text-sm font-bold leading-tight">{r.shortName}</strong>
          <span
            className={`mt-0.5 block text-xs leading-snug ${
              active ? 'text-white/85' : 'text-muted-foreground'
            }`}
          >
            {r.tags[0]}
          </span>
        </div>
      </button>
    );
  };

  return (
    <section id="recorrido" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-border bg-muted/40">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-2xl sm:text-3xl">
                Mapa interactivo de nuestras 5 zonas
              </CardTitle>
              <CardDescription className="mt-1 text-base">
                Cambia de pestaña o toca cualquier espacio del plano para ver el área y su equipo.
              </CardDescription>
            </div>
            <Badge variant="outline" className="font-mono">
              5 AMBIENTES REALES
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-6">
          <Tabs
            value={activeZoneId}
            onValueChange={(val) => {
              setPlaying(false);
              onSelectZone(val);
            }}
          >
            <TabsList className="w-full justify-start">
              {FLOORPLAN_ZONES.map((z) => (
                <TabsTrigger key={z.id} value={z.id}>
                  <span className="font-mono text-xs opacity-70">{z.code}</span>
                  <span>{z.shortName}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
              {/* Interactive native Tailwind architectural map (legible at all widths) */}
              <div className="rounded-xl border border-border bg-muted/40 p-3 sm:p-4 lg:col-span-6">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span>Planta del local (toca una sala)</span>
                  <span>Escala proporcional</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12">
                  {renderRoomButton('banos', 'col-span-2 min-h-[60px] sm:col-span-6 sm:col-start-3 sm:row-start-1')}
                  {renderRoomButton(
                    'actividades',
                    'row-span-2 min-h-[184px] sm:col-span-4 sm:col-start-1 sm:row-start-2 sm:row-span-2 sm:min-h-[210px]'
                  )}
                  {renderRoomButton('tren-superior', 'min-h-[86px] sm:col-span-5 sm:col-start-5 sm:row-start-2 sm:min-h-[96px]')}
                  {renderRoomButton('tren-inferior', 'min-h-[86px] sm:col-span-5 sm:col-start-5 sm:row-start-3 sm:min-h-[96px]')}
                  {renderRoomButton(
                    'recepcion',
                    'col-span-2 min-h-[68px] sm:col-span-3 sm:col-start-10 sm:row-start-2 sm:row-span-2 sm:min-h-[210px]'
                  )}
                </div>
              </div>

              {/* Tab Content Media + Detail Stage */}
              <div className="lg:col-span-6">
                {FLOORPLAN_ZONES.map((z) => (
                  <TabsContent key={z.id} value={z.id} className="mt-0 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-2xl font-bold tracking-tight text-foreground">
                        {z.name}
                      </h4>
                      <Badge variant="brand">ZONA {z.code}</Badge>
                    </div>

                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-brand">
                      <Dumbbell size={15} aria-hidden="true" />
                      <span>{z.subtitle}</span>
                    </p>

                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {z.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {z.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="overflow-hidden rounded-xl border border-border bg-muted/30">
                      {z.media.kind === 'image' && (
                        <figure>
                          <img
                            src={z.media.src}
                            alt={z.media.alt}
                            loading="eager"
                            className="aspect-video w-full object-cover"
                          />
                          <figcaption className="border-t border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
                            {z.media.caption}
                          </figcaption>
                        </figure>
                      )}

                      {z.media.kind === 'video' && (
                        <div>
                          <div className="relative bg-zinc-950">
                            <video
                              ref={videoRef}
                              src={`${z.media.src}#t=0.5`}
                              muted={muted}
                              loop
                              playsInline
                              preload="auto"
                              className="aspect-video w-full object-cover"
                              onPlay={() => setPlaying(true)}
                              onPause={() => setPlaying(false)}
                            />
                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                              <Button type="button" size="sm" variant="default" onClick={togglePlay}>
                                {playing ? (
                                  <>
                                    <Pause size={14} aria-hidden="true" />
                                    <span>Pausar</span>
                                  </>
                                ) : (
                                  <>
                                    <Play size={14} aria-hidden="true" />
                                    <span>Ver peso muerto</span>
                                  </>
                                )}
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="secondary"
                                onClick={toggleMute}
                                aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
                              >
                                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                              </Button>
                            </div>
                          </div>
                          <p className="border-t border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
                            {z.media.caption}
                          </p>
                        </div>
                      )}

                      {z.media.kind === 'placeholder' && (
                        <div className="flex items-start gap-3 p-5">
                          <Camera
                            size={20}
                            className="mt-0.5 shrink-0 text-muted-foreground"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-semibold text-foreground">{z.media.label}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{z.media.note}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                ))}
              </div>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}
