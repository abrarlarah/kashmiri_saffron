import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PHONE_LINES } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface DualWhatsAppButtonsProps {
  message: string;
  labelPrefix?: string;
  variant?: 'forest' | 'gold' | 'compact' | 'outline';
  layout?: 'row' | 'stack' | 'grid';
  className?: string;
}

export const DualWhatsAppButtons: React.FC<DualWhatsAppButtonsProps> = ({
  message,
  labelPrefix = 'WhatsApp',
  variant = 'forest',
  layout = 'grid',
  className = '',
}) => {
  const containerClasses =
    layout === 'stack'
      ? 'flex flex-col gap-2.5'
      : layout === 'row'
        ? 'flex flex-wrap gap-3'
        : 'grid gap-2.5 sm:grid-cols-2';

  const buttonTheme =
    variant === 'gold'
      ? 'bg-[#C99A35] text-[#29251F] hover:bg-[#DFB963] font-semibold'
      : variant === 'outline'
        ? 'border border-[#F8F3E9]/35 text-[#F8F3E9] hover:border-[#DFB963] hover:text-[#DFB963] font-medium'
        : variant === 'compact'
          ? 'bg-[#263D32] text-[#F8F3E9] hover:bg-[#581D2B] font-medium'
          : 'bg-[#263D32] text-[#F8F3E9] shadow-sm hover:bg-[#581D2B] font-medium';

  const iconColor = variant === 'gold' ? 'text-[#29251F]' : 'text-[#DFB963]';

  return (
    <div className={`${containerClasses} ${className}`}>
      {PHONE_LINES.map((line) => (
        <a
          key={line.rawDigits}
          href={buildWhatsAppUrl(message, line)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 rounded-full px-5 ${
            variant === 'compact' ? 'py-2.5 text-[11px]' : 'py-3.5 text-xs'
          } uppercase tracking-[0.14em] transition duration-300 ${buttonTheme}`}
        >
          <MessageCircle className={`h-4 w-4 shrink-0 ${iconColor}`} />
          <span>
            {labelPrefix} · {line.display}
          </span>
        </a>
      ))}
    </div>
  );
};
