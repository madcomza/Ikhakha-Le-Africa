interface ShieldGeometryBandProps {
  className?: string;
}

/**
 * Architectural geometric motif derived from the diamond lattice and
 * heritage colours of the Ikhaka Le Africa Nguni shield emblem.
 */
export function ShieldGeometryBand({className = ''}: ShieldGeometryBandProps) {
  return (
    <div
      aria-hidden="true"
      className={`grid grid-cols-12 h-1.5 w-full overflow-hidden ${className}`}
    >
      <div className="col-span-2 bg-[#1A1918]" />
      <div className="col-span-3 bg-[#0B6E43]" />
      <div className="col-span-1 bg-[#E5A91B]" />
      <div className="col-span-2 bg-[#C93B2F]" />
      <div className="col-span-2 bg-[#2A3B8F]" />
      <div className="col-span-2 bg-[#A67C4E]" />
    </div>
  );
}
