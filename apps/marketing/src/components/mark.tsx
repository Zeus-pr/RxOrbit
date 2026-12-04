import { RING_D, RING_END } from '@/lib/ring';

export function Mark({ stroke = '#000000', size = 36 }: { stroke?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <path d={RING_D} fill="none" stroke={stroke} strokeWidth="28" />
      <circle cx={RING_END.x} cy={RING_END.y} r="16" fill="#9A4332" />
    </svg>
  );
}
