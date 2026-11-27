import { useId, type ReactNode } from 'react';
import type { SystemKind } from '../content/system-kinds';

const palette = {
  ink: 'var(--ink)', muted: 'var(--muted)', line: 'var(--line)', surface: 'var(--surface)',
  gypsum: 'var(--surface-2)', cool: 'var(--cool)', frost: 'var(--cool-soft)',
  warm: 'var(--warm)', ember: 'var(--warm-soft)', lcd: 'var(--lcd)', digits: 'var(--lcd-ink)',
};

function Drawing({ viewBox, children, className, label }: {
  viewBox: string; children: ReactNode; className?: string; label?: string;
}) {
  return <svg viewBox={viewBox} className={className} role={label ? 'img' : undefined}
    aria-label={label} aria-hidden={label ? undefined : true} fill="none" stroke={palette.ink}
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

export function ComfortDial({ className, reading = '22.0°', error = false }: {
  className?: string; reading?: string; error?: boolean;
}) {
  const id = useId();
  return <Drawing viewBox="0 0 320 320" className={className}>
    <defs><linearGradient id={id}><stop stopColor={palette.cool}/><stop offset="1" stopColor={palette.warm}/></linearGradient></defs>
    <circle cx="160" cy="164" r="153" fill={palette.gypsum}/>
    <circle cx="160" cy="159" r="151" fill={palette.surface}/>
    <circle cx="160" cy="159" r="134" stroke={palette.line}/>
    <path d="M58 246A134 134 0 1 1 262 246" stroke={`url(#${id})`} strokeWidth="9"/>
    {Array.from({ length: 36 }, (_, tick) => <path key={tick} d={tick % 3 === 0 ? 'M160 37v13' : 'M160 37v7'}
      transform={`rotate(${-132 + tick * 264 / 35} 160 159)`} stroke={tick % 3 === 0 ? palette.ink : palette.muted}/>)}
    <circle cx="160" cy="159" r="98" fill={palette.gypsum} stroke={palette.line}/>
    <path d="M160 163L160 63" stroke={error ? palette.warm : palette.ink} strokeWidth="5"
      transform={`rotate(${error ? 153 : 31} 160 159)`}/>
    <circle cx="160" cy="159" r="10" fill={palette.surface}/>
    <circle cx="160" cy="159" r="3" fill={palette.ink} stroke="none"/>
    <rect x="81" y="189" width="158" height="58" rx="6" fill={palette.lcd} stroke={palette.muted}/>
    <path d="M86 196v43h148" stroke={palette.digits} opacity=".28"/>
    <text x="160" y="230" textAnchor="middle" fill={palette.digits} stroke="none" fontFamily="var(--font-readout)"
      fontWeight="650" fontSize={error ? '33' : '40'}>{reading}</text>
    <path d="M143 274h34M152 284h16" stroke={palette.muted}/>
  </Drawing>;
}

function SplitHead({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M5 0h124q5 0 5 6l-3 21-10 7H11L2 27 0 6q0-6 5-6Z" fill={palette.surface}/>
    <path d="M2 24h130m-118 4h105m-101 3h97"/>
    <rect x="98" y="6" width="25" height="12" rx="2" fill={palette.lcd} stroke={palette.muted} strokeWidth="1"/>
    <text x="111" y="15" textAnchor="middle" fill={palette.digits} stroke="none" fontFamily="var(--font-readout)" fontSize="9">24°</text>
  </g>;
}

function Fan({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <g transform={`translate(${cx} ${cy}) scale(${r / 40})`}>
    <circle r="40" fill={palette.frost}/>
    {[0, 90, 180, 270].map(angle => <path key={angle} d="M5 0C23-2 34-14 27-25 15-37 5-22 0-6"
      transform={`rotate(${angle})`} fill={palette.cool} stroke="none" opacity=".66"/>)}
    {[10, 17, 24, 31, 37].map(radius => <circle key={radius} r={radius} strokeWidth="1.3"/>)}
    {[0, 60, 120, 180, 240, 300].map(angle => <path key={angle} d="M0-7Q9-26 0-40"
      transform={`rotate(${angle})`} strokeWidth="1.3"/>)}
    <circle r="7" fill={palette.surface}/>
  </g>;
}

function CondenserUnit() {
  return <g>
    <path d="M10 12 21 4h101l14 8v71l-12 9H10Z" fill={palette.gypsum}/>
    <rect x="10" y="12" width="113" height="80" rx="4" fill={palette.surface}/>
    <path d="M124 13h10m-7 11h8m-8 7h8m-8 7h8m-8 7h8m-8 7h8m-8 7h8m-8 7h8m-8 7h8M17 92v6h14v-6m72 0v6h14v-6"/>
    <Fan cx={54} cy={52} r={31}/>
    <path d="M94 29h18v9H94zm2 26h14m-14 6h14m-14 6h9" stroke={palette.muted}/>
  </g>;
}

export function Condenser({ className }: { className?: string }) {
  return <Drawing viewBox="0 0 146 106" className={className}><CondenserUnit/></Drawing>;
}

function Slot({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect width="93" height="17" rx="3" fill={palette.surface}/>
    <path d="M8 5h77M8 9h77M8 13h77" stroke={palette.muted} strokeWidth="1.25"/>
  </g>;
}

export function GrilleMotif({ className }: { className?: string }) {
  return <Drawing viewBox="0 0 224 126" className={className}>
    <path d="m18 38 24-16h151l15 15v58l-22 10H18Z" fill={palette.frost}/>
    <rect x="18" y="38" width="174" height="67" rx="8" fill={palette.surface}/>
    <rect x="28" y="47" width="154" height="49" rx="5" fill={palette.gypsum}/>
    {[56, 65, 74, 83].map(y => <path key={y} d={`M37 ${y}h136l-4 4H37Z`} fill={palette.ink}/>)}
    <path d="M53 115q13-9 28 0t28 0m10 5q13-9 28 0t28 0" stroke={palette.warm}/>
  </Drawing>;
}

export function Isobars({ className }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 680 100" preserveAspectRatio="none"
    fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
    <path d="M-30 73C115 119 161-20 309 28s188 70 402-2" stroke={palette.cool}/>
    <path d="M-30 88C115 134 161-5 309 43s188 70 402-2" stroke={palette.cool} opacity=".65"/>
    <path d="M-30 103C115 149 161 10 309 58s188 70 402-2" stroke={palette.warm} opacity=".65"/>
    <path d="M-30 118C115 164 161 25 309 73s188 70 402-2" stroke={palette.warm}/>
  </svg>;
}

/**
 * Section border drawn as weather-map isobars: the lower section's colour rises in a soft front,
 * shadowed by three contour lines that shift from cool to warm across the page. Set the upper
 * section's colour with a bg-* class and the lower one with `fill` (a CSS colour or var).
 */
export function ContourEdge({ className = '', fill, flip = false }: { className?: string; fill: string; flip?: boolean }) {
  const id = useId();
  return <svg aria-hidden="true" className={`contour-edge block w-full ${className}`} viewBox="0 0 1440 96"
    preserveAspectRatio="none" fill="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <defs><linearGradient id={id} x1="0" x2="1"><stop stopColor="var(--cool)"/><stop offset=".55" stopColor="var(--line)"/><stop offset="1" stopColor="var(--warm)"/></linearGradient></defs>
    <path d="M0 18C180 2 300 46 486 40S800 0 1010 14s290 52 430 26" stroke={`url(#${id})`} strokeWidth="1" opacity=".55" vectorEffect="non-scaling-stroke"/>
    <path d="M0 34C190 18 310 60 494 54S806 16 1014 30s286 50 426 26" stroke={`url(#${id})`} strokeWidth="1.25" opacity=".8" vectorEffect="non-scaling-stroke"/>
    <path d="M0 50C200 34 320 74 502 68S812 32 1018 46s282 48 422 24" stroke={`url(#${id})`} strokeWidth="2" vectorEffect="non-scaling-stroke"/>
    <path d="M0 62C210 46 330 86 510 80S818 44 1022 58s278 46 418 22V96H0Z" fill={fill}/>
  </svg>;
}

/** Faint airflow streamlines for large section backgrounds: cool on the left, warm on the right. */
export function Streamlines({ className }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 1200 400" preserveAspectRatio="none" fill="none"
    strokeWidth="1.2" strokeLinecap="round">
    {[0, 1, 2, 3, 4, 5].map(i => <path key={`c${i}`} vectorEffect="non-scaling-stroke" stroke="var(--cool)" opacity={0.5 - i * 0.06}
      d={`M-20 ${60 + i * 34}C120 ${20 + i * 34} 220 ${130 + i * 30} 380 ${100 + i * 32}S560 ${40 + i * 36} 640 ${90 + i * 34}`}/>)}
    {[0, 1, 2, 3, 4, 5].map(i => <path key={`w${i}`} vectorEffect="non-scaling-stroke" stroke="var(--warm)" opacity={0.5 - i * 0.06}
      d={`M560 ${150 + i * 34}C700 ${110 + i * 34} 820 ${220 + i * 30} 960 ${190 + i * 32}S1140 ${120 + i * 36} 1220 ${170 + i * 34}`}/>)}
  </svg>;
}

export function LouvreDivider({ className }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 720 34" preserveAspectRatio="none" fill={palette.gypsum}
    stroke={palette.line} strokeWidth="1">
    {[1, 7, 13, 19, 25].map(y => <path key={y} d={`M0 ${y}h720l-12 4H12Z`}/>)}
  </svg>;
}

const systemDiagrams = {
  'wall-split': <>
      <path d="M9 15h102v54H9Z" fill={palette.frost} stroke={palette.line}/>
      <g transform="translate(21 22) scale(.58)"><SplitHead/></g>
      <path d="M34 48q14 17 44 12m-37-14q13 12 44 9m-27-10q12 7 33 5" stroke={palette.cool}/>
  </>,
  'floor-console': <>
      <path d="M18 7h84v42H18Z" fill={palette.frost}/><path d="M60 7v42M18 27h84M8 69h104" stroke={palette.muted}/>
      <rect x="34" y="39" width="52" height="29" rx="4" fill={palette.surface}/>
      <path d="M40 45h40m-40 4h40m-40 13h40" stroke={palette.muted}/>
  </>,
  'multi-split': <>
      <path d="M47 52h22m-10 0V29m-33 0h68m-68 0V18m33 11V18m35 11V18" stroke={palette.cool}/>
      {[10, 45, 80].map(x => <g key={x} transform={`translate(${x} 10) scale(.23)`}><SplitHead/></g>)}
      <g transform="translate(61 37) scale(.38)"><CondenserUnit/></g>
  </>,
  'bulkhead': <>
      <path d="M9 13h102v13H75v25H9Z" fill={palette.gypsum}/>
      <path d="M17 23h29v13h57v10H35V33H17Z" fill={palette.surface}/>
      <g transform="translate(69 45) scale(.44)"><Slot/></g>
      <path d="M80 57q-8 5 0 10m11-10q-8 5 0 10m11-10q-8 5 0 10" stroke={palette.warm}/>
  </>,
  'zoned': <>
      <path d="M15 11h91v58H15Z" fill={palette.ember}/>
      <path d="M15 11h44v28H15Zm44 28h47v30H59Z" fill={palette.frost}/>
      <path d="M59 11v58M15 39h91m-71-15h9m32 0h9m-50 31h9m32 0h9" stroke={palette.muted}/>
  </>,
} satisfies Record<SystemKind, ReactNode>;

export function SystemDiagram({ kind, className }: { kind: SystemKind; className?: string }) {
  return <Drawing viewBox="0 0 120 80" className={className}>{systemDiagrams[kind]}</Drawing>;
}

export function CeilingPlan({ children }: { children: ReactNode }) {
  return <figure className="flex flex-col justify-center">
    <Drawing viewBox="0 0 426 320" className="w-full" label="Four-bedroom ceiling plan with five zones, ceiling outlets and central return air">
      <path d="M24 26h350v259H24Z" fill={palette.gypsum} stroke={palette.line}/>
      <path d="M34 36h109v108H34z" fill={palette.frost}/>
      <path d="M143 36h103v108H143z" fill={palette.frost}/>
      <path d="M246 36h118v108H246z" fill={palette.ember}/>
      <path d="M34 181h109v94H34z" fill={palette.frost}/>
      <path d="M143 181h221v94H143z" fill={palette.ember}/>
      <path d="M34 144h330v37H34Z" fill={palette.surface}/>
      <path d="M52 164h288M86 164V76m109 88V76m109 88V76m-218 88v74m109-74v74m109-74v74"
        stroke={palette.cool} strokeWidth="6" strokeDasharray="5 6"/>
      {[[67, 70], [176, 70], [285, 70], [67, 230], [176, 230], [285, 230]].map(([x, y]) =>
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(.42)`}><Slot/></g>)}
      <rect x="168" y="151" width="57" height="25" rx="3" fill={palette.surface}/>
      <path d="M175 157h43m-43 5h43m-43 5h43m-43 5h43" stroke={palette.muted}/>
      {[[88, 113], [195, 113], [305, 113], [88, 205], [252, 205]].map(([x, y], i) => <g key={x + y}>
        <circle cx={x} cy={y} r="12" fill={palette.surface} stroke={palette.muted} strokeWidth="1"/>
        <text x={x} y={y + 5} fontFamily="var(--font-readout)" fontSize="13" fill={palette.ink} stroke="none" textAnchor="middle">{i + 1}</text>
      </g>)}
      <path d="M364 76h29l31-23m-60 111h60m-60 74h29l31 23" stroke={palette.muted}/>
      <path d="M24 299h350m-350-6v12m350-12v12" stroke={palette.line}/>
    </Drawing>
    <figcaption className="mt-2 text-sm text-muted">{children}</figcaption>
  </figure>;
}

export function BrokenDuct({ className }: { className?: string }) {
  return <Drawing viewBox="0 0 340 208" className={className}>
    <path d="M9 28h181q26 0 26 26v40h78q27 0 27 28v58h-40v-46h-79q-25 0-25-27V67H9Z" fill={palette.frost}/>
    <path d="M9 38h178q18 0 18 18v44m-185-72v39m142-39v39m15 8h39m-39 16h39m16 3v40m41-40v40m8 6h40m-40 11h40" stroke={palette.muted}/>
    <ellipse cx="301" cy="180" rx="20" ry="8" fill={palette.gypsum}/>
    <ellipse cx="301" cy="180" rx="14" ry="4" fill={palette.ink}/>
    <path d="M295 196v9m12-9 6 8m-26-10-6 7" stroke={palette.warm}/>
  </Drawing>;
}

export function MapMotif({ className }: { className?: string }) {
  return <Drawing viewBox="0 0 208 146" className={className}>
    <path d="m12 38 57-16 59 19 65-21v91l-65 21-59-19-57 16Z" fill={palette.surface}/>
    <path d="M12 38 69 22v91l-57 16Zm116 3 65-21v91l-65 21Z" fill={palette.frost}/>
    <path d="M69 22v91m59-72v91" stroke={palette.muted}/>
    <path d="M23 83q27-30 52-12t53 5 51-23m-156 40q27-30 52-12t53 5 51-23m-156 40q27-30 52-12t53 5 51-23"
      stroke={palette.cool} strokeWidth="1.6"/>
    <path d="M129 14c-16 0-29 13-29 29 0 20 29 48 29 48s29-28 29-48c0-16-13-29-29-29Z" fill={palette.ember}/>
    <circle cx="129" cy="43" r="11" fill={palette.surface}/>
  </Drawing>;
}

export function EnquiryMotif({ className }: { className?: string }) {
  return <Drawing viewBox="0 0 194 126" className={className}>
    <path d="M23 20h145v87H23z" fill={palette.frost}/>
    <rect x="17" y="15" width="150" height="88" rx="8" fill={palette.surface}/>
    <rect x="29" y="27" width="126" height="57" rx="4" fill={palette.lcd} stroke={palette.muted}/>
    <path d="M45 39h47v32H45zm0 0 23.5 18L92 39m12 7h34m-34 10h34m-34 10h23" stroke={palette.digits}/>
    <path d="M128 93h24m-118 0h13m6 0h13" stroke={palette.muted}/>
    <path d="M67 114h88m8 0h14" stroke={palette.warm}/>
  </Drawing>;
}
