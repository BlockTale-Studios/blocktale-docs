import {
  Download,
  FileText,
  HelpCircle,
  Languages,
  LayoutGrid,
  Network,
  Package,
  Rocket,
  Server,
  Settings,
  SlidersHorizontal,
  Store,
  Swords,
  Terminal,
  Trophy,
  Webhook,
} from 'lucide-react';

interface DocIconProps {
  name: string;
  className?: string;
}

export function DocIcon({ name, className = 'size-4' }: DocIconProps) {
  switch (name) {
    case 'rocket':
      return <Rocket className={className} />;
    case 'help':
      return <HelpCircle className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'swords':
      return <Swords className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'download':
      return <Download className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'settings':
      return <Settings className={className} />;
    case 'layout':
      return <LayoutGrid className={className} />;
    case 'package':
      return <Package className={className} />;
    case 'languages':
      return <Languages className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'sliders':
      return <SlidersHorizontal className={className} />;
    case 'webhook':
      return <Webhook className={className} />;
    default:
      return <FileText className={className} />;
  }
}
