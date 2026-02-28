import { Patient } from '@/lib/types';

interface RiskBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export const getRiskLevel = (score: number) => {
  if (score >= 75) return { label: 'High', className: 'risk-badge-high' };
  if (score >= 50) return { label: 'Moderate', className: 'risk-badge-moderate' };
  return { label: 'Low', className: 'risk-badge-low' };
};

const RiskBadge = ({ score, size = 'sm' }: RiskBadgeProps) => {
  const risk = getRiskLevel(score);
  const sizeClass = size === 'lg' ? 'text-sm px-3 py-1' : size === 'md' ? 'text-xs px-2.5 py-0.5' : 'text-[11px] px-2 py-0.5';

  return (
    <span className={`${risk.className} ${sizeClass} inline-flex items-center gap-1`}>
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${score >= 75 ? 'bg-destructive' : score >= 50 ? 'bg-warning' : 'bg-success'}`} />
      {risk.label} ({score})
    </span>
  );
};

export default RiskBadge;
