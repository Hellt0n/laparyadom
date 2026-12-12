import { PawPrint, ShieldCheck, MapPinned, BellRing } from 'lucide-react';

const chips = [
  { icon: ShieldCheck, label: 'Здоровье под контролем' },
  { icon: MapPinned, label: 'Безопасные прогулки' },
  { icon: BellRing, label: 'Умные напоминания' },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-32 md:pt-40 md:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-forest/5 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sand blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-4 py-1.5 text-sm font-medium text-forest shadow-sm">
            <PawPrint className="h-4 w-4" aria-hidden />
            Приложение в разработке — ранний доступ
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl md:text-6xl md:leading-tight">
            Всё для заботы о собаке —{' '}
            <span className="text-forest">в одном приложении</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70 sm:text-xl">
            Следите за здоровьем питомца, находите места для прогулок и
            узнавайте об опасностях рядом.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#preorder"
              className="rounded-full bg-forest px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-forest/25 transition-all hover:bg-forest-light hover:-translate-y-0.5 active:translate-y-0"
            >
              Оформить предзаказ
            </a>
            <a
              href="#features"
              className="rounded-full border border-forest/25 bg-white px-8 py-4 text-center text-base font-semibold text-forest transition-colors hover:bg-white/70"
            >
              Узнать больше
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {chips.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-ink/70">
                <Icon className="h-5 w-5 text-forest" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-forest/20">
            <img
              src="https://images.pexels.com/photos/30818427/pexels-photo-30818427.jpeg?auto=compress&cs=tinysrgb&h=750&w=1080"
              alt="Дружелюбная собака на прогулке на природе"
              className="h-72 w-full object-cover sm:h-96 md:h-[30rem]"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-6 left-6 hidden rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur sm:block">
            <p className="text-sm font-semibold text-forest">Ранний доступ</p>
            <p className="text-sm text-ink/60">предлагаемая цена 199 ₽/мес</p>
          </div>
        </div>
      </div>
    </section>
  );
}
