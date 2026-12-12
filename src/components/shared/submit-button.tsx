import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import SubmitError from '@/components/error/submit-error';
import { SendHorizontal } from 'lucide-react';

interface SubmitButtonProps {
  error: Error | null;
  text: string;
  title?: string;
  isValid: boolean;
  isSubmitting: boolean;
  isPending: boolean;
  link?: string;
  loading: string;
}
export default function SubmitButton({
  error,
  text,
  title,
  isValid,
  isSubmitting,
  isPending,
  link,
  loading,
}: SubmitButtonProps) {
  // Translation
  const t = useTranslations('');

  return (
    <div className="mt-0 flex flex-col gap-6 pt-9">
      {/* Button */}
      <div>
        <Button
          disabled={isPending || (!isValid && isSubmitting)}
          className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-brand-action to-interactive-primary text-white border-none py-6 text-base hover:opacity-90 shadow-lg shadow-brand-action/20"
        >
          {isPending ? t(loading) : t(text)} <SendHorizontal />
        </Button>

        {/* Optional Title */}
        {title && (
          <div className="mt-9 text-center">
            <p className="border-t-2 border-zinc-200 py-4 pt-5 text-center text-sm font-medium text-gray-600 first-letter:capitalize">
              {t.rich(title, {
                span: (chunk: React.ReactNode) =>
                  link ? (
                    <Link href={link}>
                      <span className="text-sm font-bold text-primary hover:underline">
                        {chunk}
                      </span>
                    </Link>
                  ) : (
                    <span className="text-black text-sm font-bold">{chunk}</span>
                  ),
              })}
            </p>
          </div>
        )}
      </div>
      {/* Error */}
      {error && (
        <div>
          <SubmitError errors={error} />
        </div>
      )}
    </div>
  );
}
