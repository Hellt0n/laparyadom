import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const PLAN_NAME = 'Ранний доступ';
const PLAN_VALUE = 'early-access';
const PLAN_PRICE = 199;

export default function Preorder() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || !trimmedContact) {
      setStatus('error');
      setErrorMessage('Пожалуйста, заполните имя и контакт.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const { error } = await supabase.from('preorders').insert({
      name: trimmedName,
      contact: trimmedContact,
      plan: PLAN_VALUE,
    });

    if (error) {
      setStatus('error');
      setErrorMessage(
        'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.'
      );
      return;
    }

    setStatus('success');
  };

  return (
    <section id="preorder" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-forest">
            Предзаказ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl md:leading-snug">
            Забронируйте ранний доступ
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            Приложение находится на стадии подготовки. Предзаказ — это
            резервирование места среди первых пользователей, а не покупка уже
            доступного продукта.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 lg:grid-cols-5">
          <div className="flex flex-col rounded-3xl border border-forest/25 bg-cream p-8 shadow-lg shadow-forest/10 lg:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-forest">
                {PLAN_PRICE} ₽
              </span>
              <span className="text-lg font-medium text-ink/60">/ месяц</span>
            </div>
            <p className="mt-2 text-base font-semibold text-ink">
              Тариф «{PLAN_NAME}»
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              Предлагаемая цена для ранних пользователей. Итоговые условия
              могут измениться к моменту запуска — мы предупредим заранее.
            </p>
            <ul className="mt-6 space-y-3 border-t border-forest/15 pt-6">
              {[
                'Доступ к приложению сразу после запуска',
                'Все четыре раздела без ограничений',
                'Влияние на развитие: ваши пожелания — в первую очередь',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink/75">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-6 text-xs leading-relaxed text-ink/50">
              Оплата не производится: мы лишь резервируем за вами право
              раннего доступа и свяжемся до запуска.
            </p>
          </div>

          <div className="rounded-3xl border border-sand bg-white p-8 shadow-xl shadow-forest/5 lg:col-span-3">
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest/10">
                  <CheckCircle2 className="h-9 w-9 text-forest" aria-hidden />
                </span>
                <p className="mt-6 max-w-md text-xl font-bold text-ink">
                  Спасибо! Ваша заявка на ранний доступ принята.
                </p>
                <p className="mt-3 max-w-md text-base leading-relaxed text-ink/60">
                  Мы свяжемся с вами после подготовки приложения к запуску.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="preorder-name"
                      className="block text-sm font-semibold text-ink"
                    >
                      Имя
                    </label>
                    <input
                      id="preorder-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      className="mt-2 w-full rounded-2xl border border-sand bg-cream/60 px-4 py-3.5 text-base text-ink placeholder:text-ink/40 outline-none transition-all focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preorder-contact"
                      className="block text-sm font-semibold text-ink"
                    >
                      Номер телефона или электронная почта
                    </label>
                    <input
                      id="preorder-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+7 ... или you@example.com"
                      className="mt-2 w-full rounded-2xl border border-sand bg-cream/60 px-4 py-3.5 text-base text-ink placeholder:text-ink/40 outline-none transition-all focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/20"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-clay/30 bg-clay/10 px-4 py-3.5">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-clay" aria-hidden />
                      <p className="text-sm font-medium text-clay">{errorMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-4 text-base font-semibold text-white shadow-lg shadow-forest/25 transition-all hover:bg-forest-light hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {status === 'submitting' && (
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                    )}
                    Зарезервировать доступ
                  </button>

                  <p className="text-center text-xs leading-relaxed text-ink/50">
                    Отправляя заявку, вы соглашаетесь, что мы свяжемся с вами
                    по указанному контакту. Оплата сейчас не требуется.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
