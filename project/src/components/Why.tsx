import { ClipboardList, Map, Search, Cross } from 'lucide-react';

const scattered = [
  { icon: ClipboardList, label: 'Прививки и анализы — в бумажном паспорте' },
  { icon: Map, label: 'Опасные участки — только из разговоров на площадке' },
  { icon: Search, label: 'Dog-friendly места — в десятке разных сервисов' },
  { icon: Cross, label: 'Клиники — через поиск и звонки наугад' },
];

export default function Why() {
  return (
    <section id="why" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-[2rem] shadow-xl shadow-forest/10">
            <img
              src="https://images.pexels.com/photos/5748589/pexels-photo-5748589.jpeg?auto=compress&cs=tinysrgb&h=750&w=1080"
              alt="Владелец отдыхает в парке с собакой и телефоном в руках"
              className="h-64 w-full object-cover sm:h-80"
              loading="lazy"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-forest">
            Почему ЛапаРядом?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl md:leading-snug">
            Забота о собаке не должна быть хаосом
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            Информация о здоровье питомца, подходящих местах для прогулок и
            ветеринарных клиниках часто разбросана по разным сервисам.
            Владельцу приходится держать всё в голове — и всё равно что-то
            теряется.
          </p>

          <ul className="mt-8 space-y-3">
            {scattered.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-sand bg-white px-4 py-3.5 shadow-sm"
              >
                <Icon className="h-5 w-5 shrink-0 text-forest" aria-hidden />
                <span className="text-sm font-medium text-ink/80">{label}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 rounded-2xl bg-forest px-6 py-5 text-base font-medium leading-relaxed text-white shadow-lg shadow-forest/20">
            ЛапаРядом объединяет всё это в одном приложении: паспорт, карта
            опасностей, dog-friendly места и клиники — рядом, когда они
            нужны.
          </p>
        </div>
      </div>
    </section>
  );
}
