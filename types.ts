export interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
  onPrev?: () => void;
}

export interface DemoSite {
  name: string;
  url: string;
  description: string;
  tech: string;
  icon: string;
}

export interface QAItem {
  id: string;
  label: string;
  status: 'pending' | 'success' | 'error';
}