import { useId, type ReactNode } from 'react';
import { districtShapes } from '../content/district-shapes';
import { coverageLabels, serviceAreas, type Coverage } from '../content/service-areas';
import { documentHref } from '../lib/paths';

const colors: Record<Coverage, string> = {
  core: 'var(--cool-soft)', extended: 'var(--warm-soft)', 'quotes-only': 'var(--surface)',
};
const coverageTypes = Object.keys(coverageLabels) as Coverage[];

export function CoverageMark({ coverage }: { coverage: Coverage }) {
  return <span className="inline-flex items-center gap-2 whitespace-nowrap">
    <span aria-hidden="true" className={`coverage-swatch coverage-${coverage} size-3 rounded-xs border border-muted`}/>
    {coverageLabels[coverage]}
  </span>;
}

export function DistrictMap({ teaser = false, children }: { teaser?: boolean; children?: ReactNode }) {
  const id = useId();
  return <figure className="stipple rounded-ui border border-line bg-surface p-2 sm:p-4">
    <svg viewBox="46 7 552 374" className={`mx-auto w-full ${teaser ? 'max-h-[405px]' : 'max-h-[550px]'}`}
      aria-labelledby={`${id}-label`} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <title id={`${id}-label`}>Schematic map of the Canberra and Queanbeyan service districts</title>
      <defs>
        <pattern id={`${id}-core`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".75" fill="var(--cool)" opacity=".38"/>
        </pattern>
        <pattern id={`${id}-extended`} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 12 0" stroke="var(--warm)" opacity=".38"/>
        </pattern>
        <pattern id={`${id}-quotes-only`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 6 0M0 0l6 6" stroke="var(--muted)" opacity=".42"/>
        </pattern>
      </defs>
      <path d="M405 12Q407 50 416 83t-4 65q-8 34 13 60 15 23-25 62-15 32 6 104"
        stroke="var(--muted)" strokeDasharray="5 6"/>
      <g fill="var(--muted)" stroke="none" fontFamily="var(--font-readout)" fontSize="13">
        <text x="380" y="34">ACT</text><text x="422" y="34">NSW</text>
      </g>
      {serviceAreas.map(area => {
        const shape = districtShapes[area.id];
        if (!shape) throw new Error(`districtShapes: missing map region "${area.id}"`);
        const target = `/service-areas/#${area.id}`;
        return <a key={area.id} href={teaser ? documentHref(target) : `#${area.id}`}
          aria-label={`${area.name}, ${coverageLabels[area.coverage]} coverage`} className="map-region">
          <path d={shape.path} fill={colors[area.coverage]} stroke="var(--muted)" className="district-shape"/>
          <path d={shape.path} fill={`url(#${id}-${area.coverage})`}/>
          <text x={shape.x} y={shape.y} textAnchor="middle" dominantBaseline="middle" fill="var(--ink)"
            fontFamily="var(--font-display)" fontWeight="725" fontSize="19">{area.name}</text>
        </a>;
      })}
      <path d="M214 171q25 4 39 1t26 7q15 9 46 1l40-5q-15 13-52 13-28 7-38 1t-36-6q-16 2-25-12Z" fill="var(--cool)"/>
      <text x="496" y="185" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="13">Lake Burley Griffin</text>
      <path d="M350 183h85" stroke="var(--cool)"/>
      <g transform="translate(350 266)" stroke="var(--ink)">
        <path d="M2 4h17v13H2zm17 4h7l5 6v3H19z" fill="var(--surface)"/>
        <circle cx="8" cy="18" r="3" fill="var(--surface)"/><circle cx="25" cy="18" r="3" fill="var(--surface)"/>
        <path d="M19 12h8"/>
      </g>
      <text x="366" y="303" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="15" fontWeight="650">Fyshwick depot</text>
    </svg>
    <figcaption className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line px-2 pt-2.5 pb-1 text-sm text-muted">
      {teaser ? children : <>{coverageTypes.map(coverage => <CoverageMark key={coverage} coverage={coverage}/>)}<span className="sm:ml-auto">{children}</span></>}
    </figcaption>
  </figure>;
}
