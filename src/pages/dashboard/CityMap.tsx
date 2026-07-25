import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Map, ZoomIn, ZoomOut, Navigation, Info } from 'lucide-react';
import { ModuleHeader } from '../../components/ui/ModuleHeader';

/* ── Types ── */
type MarkerType =
  | 'hospital' | 'police' | 'school' | 'bus'
  | 'waste' | 'electric' | 'water' | 'accident'
  | 'fire' | 'traffic';

interface CityMarker {
  id: string;
  type: MarkerType;
  name: string;
  lat: number;
  lng: number;
  status: 'active' | 'inactive' | 'alert';
  details: Record<string, string | number>;
}

const CFG: Record<MarkerType, { color: string; emoji: string; label: string }> = {
  hospital: { color: '#ef4444', emoji: '🏥', label: 'Hospital'        },
  police:   { color: '#3b82f6', emoji: '🚔', label: 'Police'          },
  school:   { color: '#10b981', emoji: '🏫', label: 'School'          },
  bus:      { color: '#8b5cf6', emoji: '🚌', label: 'Bus Stop'        },
  waste:    { color: '#64748b', emoji: '🗑️', label: 'Waste Hub'       },
  electric: { color: '#f59e0b', emoji: '⚡', label: 'Power Station'   },
  water:    { color: '#06b6d4', emoji: '💧', label: 'Water Plant'     },
  accident: { color: '#ef4444', emoji: '🚨', label: 'Accident'        },
  fire:     { color: '#f97316', emoji: '🔥', label: 'Fire Station'    },
  traffic:  { color: '#84cc16', emoji: '🚦', label: 'Traffic Signal'  },
};

const MARKERS: CityMarker[] = [
  { id:'h1', type:'hospital', name:'KEM Hospital',           lat:18.9998, lng:72.8415, status:'active',   details:{ Beds:2400, Available:680, ICU:'180 beds', Emergency:'24/7' } },
  { id:'h2', type:'hospital', name:'Lilavati Hospital',      lat:19.0510, lng:72.8292, status:'alert',    details:{ Beds:324,  Available:48,  ICU:'52 beds',  Note:'Near Capacity' } },
  { id:'h3', type:'hospital', name:'Nanavati Hospital',      lat:19.0880, lng:72.8344, status:'active',   details:{ Beds:350,  Available:92,  ICU:'60 beds',  Emergency:'24/7' } },
  { id:'h4', type:'hospital', name:'Hinduja Hospital',       lat:19.0468, lng:72.8394, status:'active',   details:{ Beds:351,  Available:120, ICU:'48 beds',  Emergency:'24/7' } },
  { id:'p1', type:'police',   name:'Crawford Market Police', lat:18.9460, lng:72.8347, status:'active',   details:{ Units:24, Personnel:180, Response:'6 min' } },
  { id:'p2', type:'police',   name:'Bandra Police Station',  lat:19.0596, lng:72.8295, status:'active',   details:{ Units:14, Personnel:95,  Response:'7 min' } },
  { id:'p3', type:'police',   name:'Andheri Police Station', lat:19.1197, lng:72.8465, status:'active',   details:{ Units:18, Personnel:120, Response:'8 min' } },
  { id:'s1', type:'school',   name:'Cathedral School',       lat:18.9375, lng:72.8318, status:'active',   details:{ Students:2100, Teachers:180, Rating:'4.8/5' } },
  { id:'s2', type:'school',   name:'Don Bosco School',       lat:19.0596, lng:72.8375, status:'active',   details:{ Students:3200, Teachers:210, Rating:'4.6/5' } },
  { id:'b1', type:'bus',      name:'CSMT Bus Terminal',      lat:18.9402, lng:72.8400, status:'active',   details:{ Routes:42, Buses:220, Frequency:'3 min' } },
  { id:'b2', type:'bus',      name:'Andheri Bus Depot',      lat:19.1136, lng:72.8697, status:'active',   details:{ Routes:28, Buses:140, Frequency:'5 min' } },
  { id:'b3', type:'bus',      name:'Kurla Bus Station',      lat:19.0728, lng:72.8826, status:'active',   details:{ Routes:18, Buses:90,  Frequency:'6 min' } },
  { id:'e1', type:'electric', name:'Dharavi Power Station',  lat:19.0413, lng:72.8526, status:'active',   details:{ Capacity:'1200 MW', Load:'87%', Transformers:36 } },
  { id:'e2', type:'electric', name:'Kurla Sub-Station',      lat:19.0728, lng:72.8726, status:'alert',    details:{ Capacity:'800 MW',  Status:'OUTAGE', Affected:'8,400 customers' } },
  { id:'e3', type:'electric', name:'Bandra Grid Station',    lat:19.0596, lng:72.8190, status:'active',   details:{ Capacity:'600 MW',  Load:'78%' } },
  { id:'w1', type:'water',    name:'Dharavi Pumping Station',lat:19.0390, lng:72.8540, status:'active',   details:{ Capacity:'450 ML/day', Output:'410 ML/day', Efficiency:'91%' } },
  { id:'w2', type:'water',    name:'Malad Water Treatment',  lat:19.1862, lng:72.8482, status:'inactive', details:{ Status:'Maintenance', Resume:'Tomorrow 6AM' } },
  { id:'wt1',type:'waste',    name:'Zone A Collection Hub',  lat:19.0295, lng:72.8481, status:'active',   details:{ Bins:'8,400', Trucks:42, Coverage:'94%' } },
  { id:'wt2',type:'waste',    name:'Zone B Overflow Alert',  lat:19.1540, lng:72.8500, status:'alert',    details:{ Bins:'12,000', Overflow:'42 bins full' } },
  { id:'a1', type:'accident', name:'Link Road Accident',     lat:19.1350, lng:72.8380, status:'alert',    details:{ Severity:'Major', Vehicles:3, Time:'09:42 AM' } },
  { id:'a2', type:'accident', name:'WE Highway Incident',    lat:19.0950, lng:72.8320, status:'alert',    details:{ Severity:'Minor', Vehicles:2, Time:'10:45 AM' } },
  { id:'f1', type:'fire',     name:'Dharavi Fire Station',   lat:19.0430, lng:72.8520, status:'active',   details:{ Units:8, Personnel:42, Response:'4 min' } },
  { id:'f2', type:'fire',     name:'Andheri Fire Brigade',   lat:19.1136, lng:72.8460, status:'active',   details:{ Units:6, Personnel:34, Response:'5 min' } },
  { id:'t1', type:'traffic',  name:'Bandra-Worli Signals',   lat:19.0290, lng:72.8175, status:'active',   details:{ Signals:84, Efficiency:'92%', Mode:'Adaptive' } },
  { id:'t2', type:'traffic',  name:'Andheri Traffic Control',lat:19.1197, lng:72.8350, status:'active',   details:{ Signals:120, Efficiency:'88%', Mode:'Adaptive' } },
];

const TILE_LAYERS = {
  dark:      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  light:     'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  streets:   'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
};
type TileKey = keyof typeof TILE_LAYERS;

const FILTER_LIST = [
  { key: 'all',      label: 'All'          },
  { key: 'hospital', label: '🏥 Hospital'  },
  { key: 'police',   label: '🚔 Police'    },
  { key: 'school',   label: '🏫 School'    },
  { key: 'bus',      label: '🚌 Bus'       },
  { key: 'waste',    label: '🗑️ Waste'     },
  { key: 'electric', label: '⚡ Electric'  },
  { key: 'water',    label: '💧 Water'     },
  { key: 'accident', label: '🚨 Accident'  },
  { key: 'fire',     label: '🔥 Fire'      },
  { key: 'traffic',  label: '🚦 Traffic'   },
];

/* ─────────────────────────────────────────────
   LeafletMap — loaded dynamically to avoid SSR
   and react-leaflet version issues
───────────────────────────────────────────── */
function LeafletMap({
  markers, tileUrl, onTileChange, tileKey,
}: {
  markers: CityMarker[];
  tileUrl: string;
  onTileChange: (k: TileKey) => void;
  tileKey: TileKey;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    /* dynamic import so it never breaks SSR / lazy load */
    import('leaflet').then(LModule => {
      const L = LModule.default;

      /* fix default icon */
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      /* init map once */
      if (!leafletMapRef.current) {
        const map = L.map(mapRef.current!, {
          center: [19.076, 72.8777],
          zoom: 12,
          zoomControl: false,
        });
        L.tileLayer(tileUrl, { attribution: '© OpenStreetMap © CARTO' }).addTo(map);
        leafletMapRef.current = map;
      }

      const map = leafletMapRef.current as ReturnType<typeof L.map>;

      /* remove old markers */
      markersRef.current.forEach((m: unknown) => (m as ReturnType<typeof L.marker>).remove());
      markersRef.current = [];

      /* add new markers */
      markers.forEach(m => {
        const cfg = CFG[m.type];
        const col = m.status === 'alert' ? '#b91c1c'
          : m.status === 'inactive' ? '#94a3b8'
          : cfg.color;

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="position:relative;width:36px;height:42px">
              <div style="
                width:32px;height:32px;border-radius:50% 50% 50% 0;
                background:${col};border:2.5px solid white;
                box-shadow:0 4px 12px rgba(0,0,0,0.35);
                transform:rotate(-45deg);
                display:flex;align-items:center;justify-content:center;">
                <span style="transform:rotate(45deg);font-size:14px;line-height:1">${cfg.emoji}</span>
              </div>
              ${m.status === 'alert' ? `
                <div style="
                  position:absolute;top:-3px;right:-3px;
                  width:11px;height:11px;background:#ef4444;
                  border-radius:50%;border:2px solid white;
                  box-shadow:0 0 0 2px rgba(239,68,68,0.3)">
                </div>` : ''}
            </div>`,
          iconSize:    [36, 42],
          iconAnchor:  [16, 42],
          popupAnchor: [0, -44],
        });

        const popupHtml = `
          <div style="font-family:Inter,sans-serif;padding:4px 2px;min-width:200px">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
              <span style="font-size:22px">${cfg.emoji}</span>
              <div>
                <div style="font-weight:700;font-size:13px;color:#0f172a;line-height:1.3">${m.name}</div>
                <span style="
                  display:inline-block;font-size:10px;font-weight:700;
                  padding:2px 8px;border-radius:20px;margin-top:3px;
                  background:${m.status === 'alert' ? '#fee2e2' : m.status === 'inactive' ? '#f1f5f9' : '#d1fae5'};
                  color:${m.status === 'alert' ? '#b91c1c' : m.status === 'inactive' ? '#64748b' : '#065f46'}">
                  ● ${m.status.toUpperCase()}
                </span>
              </div>
            </div>
            <div style="border-top:1px solid #e2e8f0;padding-top:8px">
              ${Object.entries(m.details).map(([k, v]) => `
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;gap:12px">
                  <span style="color:#64748b;text-transform:capitalize">${k.replace(/_/g,' ')}</span>
                  <span style="font-weight:600;color:#1e293b">${v}</span>
                </div>`).join('')}
            </div>
          </div>`;

        const marker = L.marker([m.lat, m.lng], { icon }).addTo(map);
        marker.bindPopup(popupHtml, { maxWidth: 260, className: 'city-popup' });
        markersRef.current.push(marker);
      });
    });

    return () => {
      /* cleanup only on full unmount */
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markers]);

  /* update tile layer when tileKey changes */
  useEffect(() => {
    if (!leafletMapRef.current) return;
    import('leaflet').then(LModule => {
      const L = LModule.default;
      const map = leafletMapRef.current as ReturnType<typeof L.map>;
      map.eachLayer((layer: unknown) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((layer as any)._url) map.removeLayer(layer as Parameters<typeof map.removeLayer>[0]);
      });
      L.tileLayer(tileUrl, { attribution: '© OpenStreetMap © CARTO' }).addTo(map);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tileUrl]);

  /* zoom controls */
  const zoom = (dir: 1 | -1) => {
    import('leaflet').then(LModule => {
      const L = LModule.default;
      if (!leafletMapRef.current) return;
      const map = leafletMapRef.current as ReturnType<typeof L.map>;
      dir === 1 ? map.zoomIn() : map.zoomOut();
    });
  };
  const reset = () => {
    import('leaflet').then(LModule => {
      const L = LModule.default;
      if (!leafletMapRef.current) return;
      const map = leafletMapRef.current as ReturnType<typeof L.map>;
      map.setView([19.076, 72.8777], 12);
    });
  };

  const btnBase = (active = false) =>
    `w-9 h-9 flex items-center justify-center rounded-xl border shadow-md text-sm font-bold transition-all
     ${active
       ? 'bg-blue-600 text-white border-blue-600'
       : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}`;

  return (
    <div className="relative w-full" style={{ height: 520 }}>
      {/* Leaflet map div */}
      <div ref={mapRef} className="w-full h-full rounded-b-2xl" style={{ zIndex: 1 }} />

      {/* overlay controls — above the map */}
      <div className="absolute top-3 right-3 z-[1000] flex flex-col gap-1.5 pointer-events-auto">
        <button className={btnBase()} onClick={() => zoom(1)}  title="Zoom in"> <ZoomIn  className="w-4 h-4"/> </button>
        <button className={btnBase()} onClick={() => zoom(-1)} title="Zoom out"><ZoomOut className="w-4 h-4"/> </button>
        <button className={btnBase()} onClick={reset}          title="Reset view"><Navigation className="w-4 h-4"/> </button>
        <div className="mt-1 flex flex-col gap-1">
          {(Object.keys(TILE_LAYERS) as TileKey[]).map(k => (
            <button key={k} onClick={() => onTileChange(k)} className={btnBase(tileKey === k)} title={k}>
              {k === 'dark' ? '🌙' : k === 'light' ? '☀️' : k === 'streets' ? '🗺️' : '🛰️'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN PAGE COMPONENT
══════════════════════════════════════════════ */
export function CityMap() {
  const [filter,  setFilter]  = useState<string>('all');
  const [tileKey, setTileKey] = useState<TileKey>('dark');
  const [selected, setSelected] = useState<CityMarker | null>(null);

  const visible = filter === 'all'
    ? MARKERS
    : MARKERS.filter(m => m.type === filter);

  const tileUrl = TILE_LAYERS[tileKey];

  const statCards = [
    { label:'Hospitals',   value: MARKERS.filter(m=>m.type==='hospital').length, emoji:'🏥', col:'text-red-500'     },
    { label:'Police',      value: MARKERS.filter(m=>m.type==='police').length,   emoji:'🚔', col:'text-blue-500'    },
    { label:'Schools',     value: MARKERS.filter(m=>m.type==='school').length,   emoji:'🏫', col:'text-emerald-500' },
    { label:'Live Alerts', value: MARKERS.filter(m=>m.status==='alert').length,  emoji:'🚨', col:'text-red-500'     },
  ];

  return (
    <div className="space-y-5">
      {/* ── Header ── */}
      <ModuleHeader
        title="Smart City Map"
        subtitle="Real interactive map · Mumbai · OpenStreetMap tiles · click any pin for info"
        icon={<Map className="w-5 h-5" />}
        color="text-blue-500"
        lastUpdated="Live"
        actions={
          <span className="flex items-center gap-1.5 text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-full font-semibold">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Live
          </span>
        }
      />

      {/* ── Stat chips ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }}
            className="bg-white dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700 p-4 flex items-center gap-3 shadow-card">
            <span className="text-2xl">{s.emoji}</span>
            <div>
              <div className={`text-2xl font-black ${s.col}`}>{s.value}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Filter chips ── */}
      <div className="flex gap-2 flex-wrap">
        {FILTER_LIST.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === f.key
                ? 'bg-blue-600 text-white'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* ── Map container ── */}
      <motion.div
        initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}
        className="bg-white dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden shadow-card"
      >
        <LeafletMap
          markers={visible}
          tileUrl={tileUrl}
          tileKey={tileKey}
          onTileChange={setTileKey}
        />

        {/* ── Legend ── */}
        <div className="px-5 py-4 border-t border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/80">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-3.5 h-3.5 text-surface-400" />
            <span className="text-xs font-bold text-surface-400 uppercase tracking-wider">Legend</span>
            <span className="ml-auto text-xs text-surface-400">{visible.length} markers visible</span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {Object.entries(CFG).map(([type, cfg]) => (
              <button key={type}
                onClick={() => setFilter(filter === type ? 'all' : type)}
                className={`flex items-center gap-1.5 text-xs transition-colors rounded px-1.5 py-0.5 ${
                  filter === type
                    ? 'text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-900/20'
                    : 'text-surface-500 dark:text-surface-400 hover:text-surface-800 dark:hover:text-white'
                }`}>
                <span>{cfg.emoji}</span>
                <span>{cfg.label}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <p className="text-center text-xs text-surface-400 dark:text-surface-600">
        🗺️ Powered by <strong>OpenStreetMap</strong> + <strong>CARTO</strong> — free, no API key ·
        Use <strong>🌙 ☀️ 🗺️ 🛰️</strong> buttons on the map to switch styles
      </p>
    </div>
  );
}
