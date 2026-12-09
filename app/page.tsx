import { site } from '@/site.config';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/components/ContactForm';
import PhotoSlideshow from '@/components/PhotoSlideshow';
import { getSlideshowImages } from '@/lib/slideshow';


const tel = site.phone.replace(/[^\d+]/g, '');

export default function Home() {
  return (
    <>
      <JsonLd />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="border-b border-lilac bg-mist/90">
        <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#top" className="shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-plum">
            <img
              src="/images/logo/logo-heather-no-tagline.svg"
              alt={site.name}
              width={238}
              height={206}
              className="h-20 w-auto sm:h-28"
            />
          </a>
          <ul className="hidden gap-8 text-base font-medium sm:flex lg:gap-10 lg:text-lg">
            <li><a className="hover:underline" href="#services">Your Experiences</a></li>
            <li><a className="hover:underline" href="#about">About</a></li>
            <li><a className="hover:underline" href="#visit">Visit</a></li>
            <li><a className="hover:underline" href="#contact">Contact</a></li>
          </ul>
          <a
            href={site.bookingUrl}
            className="rounded-full bg-heather px-4 py-2 text-sm font-medium text-white lg:px-6 lg:py-2.5 lg:text-base hover:bg-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-2"
          >
            Reserve Your Moment
          </a>
        </nav>
      </header>

      <main id="main">
        {site.announcements.length > 0 && (
          <section aria-labelledby="announcements-title" className="border-b border-lilac bg-sand">
            <div className="mx-auto max-w-5xl space-y-3 px-4 py-4">
              <h2 id="announcements-title" className="sr-only">Announcements</h2>
              {site.announcements.map((a, i) => (
                <div key={i} className="border-l-4 border-clay pl-3">
                  <div>
                    <p className="font-semibold text-plum">{a.title}</p>
                    <p className="whitespace-pre-line text-plum">{a.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="top" className="relative">
          <PhotoSlideshow
    images={getSlideshowImages()}
  />
            <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center text-white sm:py-28">
    <h1 className="font-serif text-4xl font-semibold sm:text-5xl">{site.tagline}</h1>
    <p className="mx-auto mt-4 max-w-2xl text-lg">{site.serviceArea}</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <a
        href={site.bookingUrl}
        className="rounded-full bg-sand px-6 py-3 font-medium text-plum hover:bg-lilac focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum"
      >
        Reserve Your Moment
      </a>
      <a
        href={`tel:${tel}`}
        className="rounded-full border border-white px-6 py-3 font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Call {site.phone}
      </a>
    </div>
  </div>
        </section>

        <section id="services" className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="section-title text-center">Your Experiences</h2>
          {/* Centered wrapping row: same card widths as a 1/2/3-column grid, but an incomplete
              last row (e.g. 2 services, or 4 on desktop) is centered instead of left-aligned. */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {site.services.map((s) => (
              <article
                key={s.name}
                className="w-full rounded-xl border border-t-4 border-lilac border-t-mauve bg-mist p-6 shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <h3 className="font-serif text-xl font-semibold">{s.name}</h3>
                <p className="mt-2">{s.description}</p>
                <ul className="mt-4 space-y-1 text-sm">
                  {s.prices.map((p) => (
                    <li key={p.length} className="flex justify-between border-t border-lilac pt-1">
                      <span>{p.length}</span>
                      <span className="font-medium">{p.price}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* One statement for the whole section, below all the service cards. Hidden when empty. */}
          {site.servicesStatement.length > 0 && (
            <div className="mx-auto mt-12 max-w-3xl space-y-4 text-center text-lg leading-relaxed">
              {site.servicesStatement.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </section>

        <section id="about" className="bg-lilac">
          <div className="mx-auto max-w-3xl px-4 py-16">
            <h2 className="section-title">About {site.therapist}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {site.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-6 text-sm">License: {site.licenseNumber}</p>
          </div>
        </section>

        <section id="visit" className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="section-title">Visit</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">Location</h3>
              <address className="mt-2 not-italic">
                {site.address.street}<br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </address>
              <p className="mt-4">{site.policies}</p>
            </div>
            <div>
              <h3 className="font-semibold">Hours</h3>
              <ul className="mt-2 space-y-1">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 border-b border-lilac pb-1">
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-sand">
          <div className="mx-auto max-w-3xl px-4 py-16">
            <h2 className="section-title">Get in touch</h2>
            <p className="mt-3">
              Call <a className="underline" href={`tel:${tel}`}>{site.phone}</a> or email{' '}
              <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-plum py-8 text-center text-sm text-mist">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </footer>
    </>
  );
}
