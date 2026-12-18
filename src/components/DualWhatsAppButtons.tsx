import React from 'react';
import { useWhatsAppModal } from '../context/WhatsAppContext';
import { WhatsAppSign } from './WhatsAppSign';

interface DualWhatsAppButtonsProps {
  message: string;
  labelPrefix?: string;
  modalTitle?: string;
  modalSubtitle?: string;
  emailHref?: string;
  variant?: 'forest' | 'gold' | 'compact' | 'outline';
  layout?: 'row' | 'stack' | 'grid';
  className?: string;
}

/**
 * Unified 2-in-1 WhatsApp ordering button.
 * Displays one clean WhatsApp action without raw phone numbers,
 * opening the two-line WhatsApp selector modal on click.
 */
export const DualWhatsAppButtons: React.FC<DualWhatsAppButtonsProps> = ({
  message,
  labelPrefix = 'Order on WhatsApp',
  modalTitle = 'Order on WhatsApp',
  modalSubtitle = 'Select either KONG POSH WhatsApp line to continue.',
  emailHref,
  variant = 'forest',
  layout = 'grid',
  className = '',
}) => {
  const { openWhatsAppModal } = useWhatsAppModal();

  const buttonTheme =
    variant === 'gold'
      ? 'bg-[#C99A35] text-[#29251F] hover:bg-[#DFB963] font-semibold'
      : variant === 'outline'
        ? 'border border-[#F8F3E9]/45 text-[#F8F3E9] hover:border-[#DFB963] hover:bg-[#F8F3E9]/10 hover:text-[#DFB963] font-medium'
        : variant === 'compact'
          ? 'bg-[#263D32] text-[#F8F3E9] hover:bg-[#581D2B] font-medium'
          : 'bg-[#263D32] text-[#F8F3E9] shadow-sm hover:bg-[#581D2B] font-medium';

  const iconColor = variant === 'gold' ? 'text-[#29251F]' : 'text-[#25D366]';
  const widthClass = layout === 'row' ? 'w-auto' : 'w-full';

  return (
    <button
      type="button"
      onClick={() =>
        openWhatsAppModal({
          title: modalTitle,
          subtitle: modalSubtitle,
          message,
          emailHref,
        })
      }
      className={`inline-flex ${widthClass} items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 ${
        variant === 'compact' ? 'py-2.5 text-[11px]' : 'py-3.5 text-xs'
      } uppercase tracking-[0.16em] transition duration-300 ${buttonTheme} ${className}`}
    >
      <WhatsAppSign className={`h-4 w-4 shrink-0 ${iconColor}`} />
      <span>{labelPrefix}</span>
    </button>
  );
};
