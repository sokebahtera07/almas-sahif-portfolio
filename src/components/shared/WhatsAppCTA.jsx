import { Button } from '../ui/Button';
import { WHATSAPP_URL } from '../../utils/constants';

export const WhatsAppCTA = ({
  label = "Let's Work Together",
  size = 'md',
  className = '',
  icon = true,
  onClick,
}) => {
  return (
    <Button
      variant="primary"
      size={size}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
    >
      <span>{label}</span>
      {icon && (
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          arrow_outward
        </span>
      )}
    </Button>
  );
};