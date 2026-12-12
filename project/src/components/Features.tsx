import { BookHeart, MapPinned, Coffee, Stethoscope } from 'lucide-react';

const features = [
  {
    icon: BookHeart,
    title: 'Цифровой ветеринарный паспорт',
    text: 'Прививки, обработки, анализы и вес питомца — всегда под рукой. Умные напоминания не дадут пропустить ни одной даты.',
  },
  {
    icon: MapPinned,
    title: 'Карта опасностей',
    text: 'Сообщения об опасностях рядом: агрессивные животные, яд, клещи, оживлённые дороги без ограждений. Предупреждения появляются на маршруте.',
  },
  {
    icon: Coffee,
    title: 'Dog-friendly места',
    text: 'Находите кафе, магазины, парки и площадки, куда пускают с собаками. Честные отметки от владельцев — без лишних фильтров.',
  },
  {
    icon: Stethoscope,
    title: 'Клиники и экстренная помощь',
    text: 'Навигатор ближайших ветеринарных клиник с расписанием работы и отдельный раздел первой помощи в критической ситуации.',
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-forest">
            Возможности
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl md:leading-snug">
            Четыре помощника в одном приложении
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            ЛапаРядом собирает всё, что нужно владельцу собаки каждый день, в
            одном месте.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-3xl border border-sand bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-xl hover:shadow-forest/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white shadow-md transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-snug text-ink">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
