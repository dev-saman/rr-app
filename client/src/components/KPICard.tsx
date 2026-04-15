interface KPICardProps {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'yellow' | 'red';
  onClick?: () => void;
}

const colorClasses = {
  blue: 'text-blue-600',
  green: 'text-green-600',
  yellow: 'text-yellow-600',
  red: 'text-red-600',
};

export function KPICard({
  label,
  value,
  icon,
  color = 'blue',
  onClick,
}: KPICardProps) {
  return (
    <div
      onClick={onClick}
      className={`card-base flex flex-col items-center justify-center py-4 ${onClick ? 'cursor-pointer hover:shadow-md' : ''}`}
    >
      {icon && <div className={`mb-2 ${colorClasses[color]}`}>{icon}</div>}
      <div className="kpi-number">{value}</div>
      <div className="kpi-label mt-1">{label}</div>
    </div>
  );
}
