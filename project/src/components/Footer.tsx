import { PawPrint, Mail, Phone, Send } from 'lucide-react';

const contacts = [
  { icon: Mail, label: 'laparyadom@mail.ru', href: 'mailto:laparyadom@mail.ru' },
  { icon: Send, label: 'Telegram: @laparyadom', href: 'https://t.me/laparyadom' },
];

export default function Footer() {
  return (
    <footer id="contacts" className="bg-forest text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                <PawPrint className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-xl font-bold tracking-tight">ЛапаРядом</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Цифровой помощник для владельцев собак: здоровье питомца,
              безопасные прогулки и ветеринарная помощь — в одном приложении.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              О проекте
            </h3>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Приложение находится на стадии подготовки к запуску. Сейчас мы
              собираем заявки на ранний доступ, чтобы понять, насколько
              продукт нужен владельцам собак. Оплата не производится, а
              заявка ни к чему вас не обязывает.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              Контакты
            </h3>
            <ul className="mt-5 space-y-3">
              {contacts.map(({ icon: Icon, label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex items-center gap-2.5 text-sm font-medium text-white/85 transition-colors hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5 text-sm text-white/60">
                <Phone className="h-4 w-4" aria-hidden />
                Поддержка отвечает ежедневно с 9:00 до 21:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ЛапаРядом. Приложение в разработке.</p>
          <p>Предзаказ — резервирование доступа, а не покупка продукта.</p>
        </div>
      </div>
    </footer>
  );
}
