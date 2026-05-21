import { 
  Smile, 
  Award, 
  Calendar, 
  Users, 
  Layers, 
  Zap, 
  Sparkles, 
  Sun, 
  Gem, 
  Grid, 
  Crown, 
  Scissors, 
  Shield, 
  Heart, 
  Activity, 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  ArrowUp, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  X, 
  Menu, 
  Languages, 
  Moon, 
  Cpu, 
  UserCheck, 
  ShieldCheck, 
  AlertCircle, 
  Trash2,
  Filter,
  Search,
  MessageSquare,
  HelpCircle
} from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 24 }: LucideIconProps) {
  switch (name.toLowerCase()) {
    case 'smile':
      return <Smile className={className} size={size} />;
    case 'award':
      return <Award className={className} size={size} />;
    case 'calendar':
      return <Calendar className={className} size={size} />;
    case 'users':
      return <Users className={className} size={size} />;
    case 'layers':
      return <Layers className={className} size={size} />;
    case 'zap':
      return <Zap className={className} size={size} />;
    case 'sparkles':
      return <Sparkles className={className} size={size} />;
    case 'sun':
      return <Sun className={className} size={size} />;
    case 'gem':
      return <Gem className={className} size={size} />;
    case 'grid':
      return <Grid className={className} size={size} />;
    case 'crown':
      return <Crown className={className} size={size} />;
    case 'scissors':
      return <Scissors className={className} size={size} />;
    case 'shield':
      return <Shield className={className} size={size} />;
    case 'heart':
      return <Heart className={className} size={size} />;
    case 'activity':
      return <Activity className={className} size={size} />;
    case 'phone':
      return <Phone className={className} size={size} />;
    case 'mappin':
      return <MapPin className={className} size={size} />;
    case 'mail':
      return <Mail className={className} size={size} />;
    case 'clock':
      return <Clock className={className} size={size} />;
    case 'arrowup':
      return <ArrowUp className={className} size={size} />;
    case 'check':
      return <Check className={className} size={size} />;
    case 'chevronright':
      return <ChevronRight className={className} size={size} />;
    case 'chevronleft':
      return <ChevronLeft className={className} size={size} />;
    case 'star':
      return <Star className={className} size={size} />;
    case 'x':
      return <X className={className} size={size} />;
    case 'menu':
      return <Menu className={className} size={size} />;
    case 'languages':
      return <Languages className={className} size={size} />;
    case 'moon':
      return <Moon className={className} size={size} />;
    case 'cpu':
      return <Cpu className={className} size={size} />;
    case 'usercheck':
      return <UserCheck className={className} size={size} />;
    case 'shieldcheck':
      return <ShieldCheck className={className} size={size} />;
    case 'alertcircle':
      return <AlertCircle className={className} size={size} />;
    case 'trash2':
      return <Trash2 className={className} size={size} />;
    case 'filter':
      return <Filter className={className} size={size} />;
    case 'search':
      return <Search className={className} size={size} />;
    case 'messagesquare':
      return <MessageSquare className={className} size={size} />;
    default:
      return <HelpCircle className={className} size={size} />;
  }
}
