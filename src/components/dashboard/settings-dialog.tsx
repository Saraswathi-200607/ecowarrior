'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useApp } from '@/context/app-context';
import { Bell, Clock } from 'lucide-react';

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsDialog({ isOpen, onClose }: SettingsDialogProps) {
  const { t } = useApp();
  const { toast } = useToast();
  const [remindersEnabled, setRemindersEnabled] = useState(false);

  const handleSwitchChange = (checked: boolean) => {
    setRemindersEnabled(checked);
    if (checked) {
      toast({
        title: t('settings_reminders_on_toast_title'),
        description: t('settings_reminders_on_toast_desc'),
      });
      // Simulate a reminder notification after 5 seconds
      setTimeout(() => {
        toast({
          title: t('settings_reminder_toast_title'),
          description: t('settings_reminder_toast_desc'),
        });
      }, 5000);
    } else {
        toast({
            title: t('settings_reminders_off_toast_title'),
        });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('settings_title')}</DialogTitle>
          <DialogDescription>{t('settings_desc')}</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="reminders-switch" className="text-base font-medium">
                {t('settings_reminders_label')}
              </Label>
              <p className="text-sm text-muted-foreground">
                {t('settings_reminders_desc')}
              </p>
            </div>
            <Switch
              id="reminders-switch"
              checked={remindersEnabled}
              onCheckedChange={handleSwitchChange}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={onClose}>{t('dialog_close_button')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
