import { CAPITALS_INFO } from '../constants/capitals';

export function CapitalsList({ capitals, showName = true }: { capitals?: string[], showName?: boolean }) {
  if (!capitals || capitals.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {capitals.map(capId => {
        const info = CAPITALS_INFO[capId as keyof typeof CAPITALS_INFO];
        if (!info) return null;
        return (
          <div key={capId} className="flex items-center gap-1.5 bg-stone-100 text-stone-700 px-2.5 py-1 rounded-full text-xs font-medium" title={info.name}>
            <span>{info.icon}</span>
            {showName && <span>{info.name}</span>}
          </div>
        );
      })}
    </div>
  );
}
