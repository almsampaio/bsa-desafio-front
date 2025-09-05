import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export const Autoplay = () => {
  return (
    <div className="flex items-center bg-slate-800 justify-between p-4 gap-2 rounded-lg">
      <Label htmlFor="airplane-mode">Autoplay</Label>
      <Switch id="airplane-mode" />
    </div>
  );
};
