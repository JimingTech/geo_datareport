import React from 'react';

export const BLUE = '#004CE5';
export const NUM = "font-['Montserrat',sans-serif]";
export const PANEL = 'rounded-2xl border border-zinc-200 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.02)]';

export function PageTitle({ title, note }) {
  return (
    <div className="flex items-center shrink-0 mb-5">
      <div className="w-2 h-10 bg-[#004CE5] rounded-full shadow-[0_0_15px_rgba(0,76,229,0.25)]" />
      <h1 className="text-4xl font-black text-zinc-900 tracking-wider ml-4" style={{ textWrap: 'balance' }}>
        {title}
        {note && <span className="text-2xl font-bold text-zinc-400 ml-4">{note}</span>}
      </h1>
    </div>
  );
}
