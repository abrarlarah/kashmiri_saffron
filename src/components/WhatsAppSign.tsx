import React from 'react';

interface WhatsAppSignProps {
  className?: string;
}

/**
 * Clean, scalable WhatsApp emblem (speech bubble + telephone handset).
 */
export const WhatsAppSign: React.FC<WhatsAppSignProps> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12.002 2C6.486 2 2 6.404 2 11.832c0 2.092.668 4.035 1.805 5.635L2.62 21.84l4.53-1.163A10.09 10.09 0 0 0 12.002 21.664C17.516 21.664 22 17.26 22 11.832 22 6.404 17.516 2 12.002 2Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M9.45 7.95c-.19-.41-.39-.42-.58-.43h-.49c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15 0 1.27.93 2.5 1.06 2.67.13.17 1.79 2.86 4.42 3.89 2.19.86 2.63.69 3.11.65.48-.05 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.17-.5-.3-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.67.85-.82 1.02-.15.17-.3.2-.56.07-.26-.13-1.1-.41-2.09-1.29-.77-.69-1.29-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.07-.13-.57-1.41-.8-1.91Z"
      fill="currentColor"
    />
  </svg>
);
