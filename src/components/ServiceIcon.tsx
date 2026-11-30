import {
  Building2,
  Camera,
  Cloud,
  Cpu,
  HardDrive,
  Headphones,
  Layers,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Video,
  Wrench,
} from 'lucide-react';

interface ServiceIconProps {
  slug: string;
  className?: string;
}

export function ServiceIcon({slug, className = 'h-5 w-5'}: ServiceIconProps) {
  switch (slug) {
    case 'it-infrastructure-solutions':
      return <Server className={className} aria-hidden="true" />;
    case 'it-hardware-spares-supply':
      return <Cpu className={className} aria-hidden="true" />;
    case 'networking-solutions':
      return <Network className={className} aria-hidden="true" />;
    case 'cloud-solutions-migration':
      return <Cloud className={className} aria-hidden="true" />;
    case 'cybersecurity-solutions':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'email-solutions-migration':
      return <Mail className={className} aria-hidden="true" />;
    case 'annual-maintenance-contracts':
      return <Wrench className={className} aria-hidden="true" />;
    case 'managed-it-services-helpdesk':
      return <Headphones className={className} aria-hidden="true" />;
    case 'erp-business-applications':
      return <Layers className={className} aria-hidden="true" />;
    case 'cctv-surveillance-solutions':
      return <Camera className={className} aria-hidden="true" />;
    case 'conferencing-solutions':
      return <Video className={className} aria-hidden="true" />;
    case 'corporate-it-solutions':
      return <Building2 className={className} aria-hidden="true" />;
    default:
      return <HardDrive className={className} aria-hidden="true" />;
  }
}
