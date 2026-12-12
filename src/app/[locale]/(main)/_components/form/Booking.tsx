'use client';

import Section from '@/components/shared/section';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { bookingSchema, BookingType } from './booking.schema';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import useWhatsApp from './hooks/useWhatsApp';
import {
  Loader2,
  CalendarDays,
  Clock,
  User,
  Mail,
  Phone,
  StickyNote,
  Stethoscope,
} from 'lucide-react';
import { data } from '../../../../../../public/data/data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function Booking() {
  const t = useTranslations('booking');
  const sTranslation = useTranslations('services.items');

  const { sendToWhatsApp } = useWhatsApp();
  const { services } = data;
  const form = useForm<BookingType>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      note: '',
    },
  });

  const onSubmit = async (data: BookingType) => {
    sendToWhatsApp(data);
  };

  return (
    <div id="booking" className="relative w-full overflow-hidden">
      <div className="relative z-10 mx-auto flex w-full flex-col items-start">
        {/* Header removed: top-level page already provides booking section header */}

        {/* Form Card */}
        <div className="bg-card/80 border-border/60 shadow-accent/5 w-full rounded-3xl border p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* ── Personal Info ───────────────────────────────── */}
              <div>
                <h3 className="text-foreground border-border mb-5 flex items-center gap-2 border-b pb-3 text-base font-semibold">
                  <span className="bg-secondary/20 text-foreground flex h-7 w-7 items-center justify-center rounded-full">
                    <User size={15} />
                  </span>
                  {t('details.name')}
                </h3>
                <div className="grid h-full w-full gap-5 md:grid-cols-2">
                  {/* Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground flex items-center gap-1.5 font-medium">
                          <User size={13} className="text-foreground" />
                          {t('details.name')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder={t('placeholders.name_placeholder')}
                            autoComplete="name"
                            className="bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent h-11 transition-all"
                            {...field}
                          />
                        </FormControl>
                        {form.formState.errors.name && (
                          <p className="text-destructive mt-1 flex items-center gap-1 text-xs">
                            <span className="bg-destructive inline-block h-1 w-1 rounded-full" />
                            {t(form.formState.errors.name.message as any)}
                          </p>
                        )}
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground flex items-center gap-1.5 font-medium">
                          <Phone size={13} className="text-foreground" />
                          {t('details.phone')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+20 100 000 0000"
                            autoComplete="tel"
                            className="bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent h-11 transition-all"
                            {...field}
                          />
                        </FormControl>
                        {form.formState.errors.phone && (
                          <p className="text-destructive mt-1 flex items-center gap-1 text-xs">
                            <span className="bg-destructive inline-block h-1 w-1 rounded-full" />
                            {t(form.formState.errors.phone.message as any)}
                          </p>
                        )}
                      </FormItem>
                    )}
                  />

                  {/* Date */}
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground flex items-center gap-1.5 font-medium">
                          <CalendarDays size={13} className="text-foreground" />
                          {t('details.date')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            className="bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent h-11 transition-all"
                            {...field}
                          />
                        </FormControl>
                        {form.formState.errors.date && (
                          <p className="text-destructive mt-1 flex items-center gap-1 text-xs">
                            <span className="bg-destructive inline-block h-1 w-1 rounded-full" />
                            {t(form.formState.errors.date.message as any)}
                          </p>
                        )}
                      </FormItem>
                    )}
                  />

                  {/* Time */}
                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-muted-foreground flex items-center gap-1.5 font-medium">
                          <Clock size={13} className="text-foreground" />
                          {t('details.Time')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            className="bg-background border-border/70 focus-visible:ring-primary/30 focus-visible:border-primary h-11 transition-all"
                            {...field}
                          />
                        </FormControl>
                        {form.formState.errors.time && (
                          <p className="text-destructive mt-1 flex items-center gap-1 text-xs">
                            <span className="bg-destructive inline-block h-1 w-1 rounded-full" />
                            {t(form.formState.errors.time.message as any)}
                          </p>
                        )}
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* ── Services ────────────────────────────────────── */}
              <div>
                <h3 className="text-foreground border-border mb-5 flex items-center gap-2 border-b pb-3 text-base font-semibold">
                  <span className="bg-secondary/20 text-foreground flex h-7 w-7 items-center justify-center rounded-full">
                    <Stethoscope size={15} />
                  </span>
                  {t('details.service')}
                </h3>
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="bg-background border-border/70 focus:ring-primary/20 focus:border-primary h-11">
                            <SelectValue
                              placeholder={t(
                                'placeholders.service_placeholder',
                              )}
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-popover border-border border">
                          {services.map((s) => (
                            <SelectItem
                              key={s.id}
                              value={s.id}
                              className="hover:bg-accent cursor-pointer"
                            >
                              {sTranslation(`${s.id}.title`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {form.formState.errors.service && (
                        <p className="text-destructive mt-2 flex items-center gap-1 text-xs">
                          <span className="bg-destructive inline-block h-1 w-1 rounded-full" />
                          {t(form.formState.errors.service.message as any)}
                        </p>
                      )}
                    </FormItem>
                  )}
                />
              </div>

              {/* ── Notes ──────────────────────────────────────── */}
              <div>
                <h3 className="text-foreground border-border mb-5 flex items-center gap-2 border-b pb-3 text-base font-semibold">
                  <span className="bg-secondary/20 text-foreground flex h-7 w-7 items-center justify-center rounded-full">
                    <StickyNote size={15} />
                  </span>
                  {t('details.note')}
                </h3>
                <FormField
                  control={form.control}
                  name="note"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder={t('details.note')}
                          className="bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent min-h-[130px] resize-none transition-all"
                          {...field}
                        />
                      </FormControl>
                      {form.formState.errors.note && (
                        <p className="text-destructive mt-1 flex items-center gap-1 text-xs">
                          <span className="bg-destructive inline-block h-1 w-1 rounded-full" />
                          {t(form.formState.errors.note.message as any)}
                        </p>
                      )}
                    </FormItem>
                  )}
                />
              </div>

              {/* ── Submit ─────────────────────────────────────── */}
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="bg-primary text-primary-foreground shadow-primary/25 animate-cta-pulse h-13 w-full rounded-2xl text-base font-bold shadow-lg transition-all duration-300 hover:scale-[1.01] hover:opacity-90"
              >
                {form.formState.isSubmitting ? (
                  <span className="flex items-center gap-2">
                    {t('loading')}
                    <Loader2 size={18} className="animate-spin" />
                  </span>
                ) : (
                  t('confirm')
                )}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}

export default Booking;
