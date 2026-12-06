import type { PilotStandings } from "@/hooks/useSeasonStandings"

type PodiumProps = {
  title: string | undefined
  season: string | undefined
  standings: PilotStandings[] | undefined
}

const Podium = ({ title, season, standings }: PodiumProps) => (
  <div className="relative mb-12 rounded-3xl overflow-hidden bg-surface-dark border border-white/10 shadow-2xl min-h-112.5 flex flex-col items-center justify-center godzilla-gradient">
    <div className="relative z-10 w-full h-full flex flex-col items-center pt-8 px-6 pb-12">
      <div className="flex flex-col items-center text-center mb-10">
        <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase leading-none drop-shadow-2xl">
          CAMPEÓN <span className="text-accent-orange">{title}</span>
        </h2>
        <p className="text-accent-orange/80 font-bold text-lg md:text-xl mt-2 tracking-widest uppercase">
          {season}
        </p>
      </div>
      <div className="flex items-end justify-center gap-3 md:gap-8 w-full max-w-4xl mt-auto">
        <div className="flex flex-col items-center w-1/3 max-w-45">
          <div className="podium-card w-full p-3 rounded-t-xl border-t border-x border-white/10 text-center">
            <span className="block text-white/50 text-xs font-bold uppercase mb-1">
              {standings?.at(1)?.pilot_name}
            </span>
            <div className="text-3xl font-black italic text-white/40">2</div>
            <div className="mt-2 py-1 px-3 bg-white/5 rounded-lg border border-white/10">
              <span className="text-white font-bold text-sm tracking-tight">
                {standings?.at(1)?.total_points} PTS
              </span>
            </div>
          </div>
          <div className="w-full h-24 bg-linear-to-b from-white/10 to-transparent border-x border-white/5"></div>
        </div>
        <div className="flex flex-col items-center w-1/3 max-w-60 -mb-2 relative">
          <div className="absolute -top-12 flex flex-col items-center">
            <span className="material-symbols-outlined text-accent-orange text-4xl mb-1 drop-shadow-[0_0_10px_rgba(255,92,0,0.8)]">
              emoji_events
            </span>
          </div>
          <div className="podium-card w-full p-4 rounded-t-2xl border-t border-x border-accent-orange/30 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-accent-orange/5"></div>
            <span className="relative block text-white font-black text-sm md:text-base uppercase tracking-tight mb-1">
              {standings?.at(0)?.pilot_name}
            </span>
            <div className="relative text-5xl md:text-6xl font-black italic text-accent-orange">
              1
            </div>
            <div className="relative mt-2 py-1.5 px-4 bg-accent-orange/20 rounded-xl border border-accent-orange/30">
              <span className="text-accent-orange font-black text-lg tracking-tighter">
                {standings?.at(0)?.total_points} PTS
              </span>
            </div>
          </div>
          <div className="w-full h-40 bg-linear-to-b from-accent-orange/20 to-transparent border-x border-accent-orange/10"></div>
        </div>
        <div className="flex flex-col items-center w-1/3 max-w-45">
          <div className="podium-card w-full p-3 rounded-t-xl border-t border-x border-white/10 text-center">
            <span className="block text-white/50 text-xs font-bold uppercase mb-1">
              {standings?.at(2)?.pilot_name}
            </span>
            <div className="text-3xl font-black italic text-white/20">3</div>
            <div className="mt-2 py-1 px-3 bg-white/5 rounded-lg border border-white/10">
              <span className="text-white font-bold text-sm tracking-tight">
                {standings?.at(2)?.total_points} PTS
              </span>
            </div>
          </div>
          <div className="w-full h-16 bg-linear-to-b from-white/10 to-transparent border-x border-white/5"></div>
        </div>
      </div>
    </div>
  </div>
)

export default Podium
