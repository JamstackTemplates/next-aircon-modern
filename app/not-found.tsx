import { BrokenDuct, ComfortDial, Isobars } from '../components/climate-art';
import { Action } from '../components/sections';

export default function NotFound() {
  return <section className="stipple relative isolate overflow-hidden border-b border-line bg-surface-2 text-center">
    <Isobars className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full opacity-35"/>
    <div className="wrap grid justify-items-center gap-5 py-11 sm:gap-6 sm:py-17">
      <div className="flex w-full max-w-lg items-center justify-center">
        <ComfortDial className="w-[44%]" reading="Err 404" error/>
        <BrokenDuct className="-ml-1 w-[56%]"/>
      </div>
      <h1 className="text-[clamp(2.65rem,6vw,5.2rem)] leading-none font-extrabold tracking-[-.06em]">This duct goes nowhere.</h1>
      <p className="text-muted">Choose where you’d like to go.</p>
      <div className="flex flex-wrap justify-center gap-2.5">
        <Action href="/">Home</Action><Action href="/repairs/" style="quiet">Repairs</Action><Action href="/quotes/" style="quiet">Install quotes</Action>
      </div>
    </div>
  </section>;
}
