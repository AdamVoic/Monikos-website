import { useState, useEffect, type FormEvent } from 'react';
import { Phone, Mail, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES } from '../data/services';

interface BookingSectionProps {
  preselectedService?: string;
  preselectedBreed?: string;
}

type DogSize = 'Mažas' | 'Vidutinis' | 'Didelis';

interface FormState {
  ownerName: string;
  phone: string;
  petName: string;
  breed: string;
  size: DogSize;
  service: string;
  preferredDate: string;
  notes: string;
}

interface FormErrors {
  ownerName?: string;
  phone?: string;
  breed?: string;
  service?: string;
}

const INITIAL_FORM: FormState = {
  ownerName: '',
  phone: '',
  petName: '',
  breed: '',
  size: 'Mažas',
  service: SERVICES[0].title,
  preferredDate: '',
  notes: '',
};

const DOG_SIZES: DogSize[] = ['Mažas', 'Vidutinis', 'Didelis'];

export function BookingSection({ preselectedService, preselectedBreed }: BookingSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService || preselectedBreed) {
      setForm((prev) => ({
        ...prev,
        ...(preselectedService ? { service: preselectedService } : {}),
        ...(preselectedBreed ? { breed: preselectedBreed } : {}),
      }));
      setGeneratedSummary(null);
    }
  }, [preselectedService, preselectedBreed]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.ownerName.trim()) {
      nextErrors.ownerName = 'Prašome įvesti savo vardą.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      nextErrors.phone = 'Prašome įvesti galiojantį telefono numerį.';
    }
    if (!form.breed.trim()) {
      nextErrors.breed = 'Prašome nurodyti šuns veislę.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Prašome pasirinkti norimą paslaugą.';
    }
    return nextErrors;
  };

  const buildSummaryText = (data: FormState): string => {
    const lines = [
      'Vizito užklausa – Monikos šunų kirpykla',
      '---------------------------------------',
      `Vardas: ${data.ownerName.trim()}`,
      `Telefonas: ${data.phone.trim()}`,
      data.petName.trim() ? `Augintinio vardas: ${data.petName.trim()}` : null,
      `Veislė: ${data.breed.trim()}`,
      `Dydis: ${data.size}`,
      `Norima paslauga: ${data.service}`,
      data.preferredDate ? `Pageidaujama data: ${data.preferredDate}` : null,
      data.notes.trim() ? `Papildoma informacija: ${data.notes.trim()}` : null,
      '',
      'Prašau susisiekti dėl galimo vizito laiko patvirtinimo.',
    ];
    return lines.filter((line): line is string => line !== null).join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setGeneratedSummary(buildSummaryText(form));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedSummary) return;
    try {
      await navigator.clipboard.writeText(generatedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Atsarginis kopijavimas senesnėms naršyklėms
      const textarea = document.createElement('textarea');
      textarea.value = generatedSummary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setGeneratedSummary(null);
    setCopied(false);
  };

  const mailtoHref = generatedSummary
    ? `${BUSINESS_INFO.emailHref}?subject=${encodeURIComponent(
        `Vizito užklausa – ${form.breed || 'šuo'}`
      )}&body=${encodeURIComponent(generatedSummary)}`
    : BUSINESS_INFO.emailHref;

  const inputBaseClass =
    'mt-2 w-full rounded-sm border bg-ivory px-4 py-3 text-[14.5px] text-charcoal placeholder:text-charcoal-muted/55 transition-colors focus:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50';

  return (
    <section
      id="registracija"
      className="border-t border-gold/20 bg-beige py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kairė: pristatymas ir tiesioginis kontaktas */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/85">
                Registracijos užklausa
              </p>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.15rem)] font-medium leading-[1.1] text-charcoal">
              Registruokite savo augintinį
            </h2>

            <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.7] text-charcoal-muted">
              Papasakokite apie savo šunį ir susisiekite dėl jums patogaus vizito
              laiko. Forma padės paruošti aiškią užklausos santrauką.
            </p>

            <div className="mt-9 space-y-5 border-t border-gold/35 pt-8">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                  Greičiausias būdas – paskambinti
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-2 inline-flex items-center gap-2.5 font-serif text-[28px] font-medium tabular-nums text-burgundy transition-colors hover:text-burgundy-dark"
                >
                  <Phone className="h-5 w-5 stroke-[1.5] text-gold" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                  El. paštas
                </p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="mt-1.5 inline-flex items-center gap-2 text-[14.5px] font-medium text-charcoal underline-offset-4 hover:text-burgundy hover:underline break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 stroke-[1.5] text-gold" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>

              <div className="flex items-start gap-2.5 border-t border-gold/25 pt-5 text-[13px] leading-[1.6] text-charcoal-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-burgundy/75"
                  aria-hidden="true"
                />
                <p>
                  Dėl šios formos duomenys nėra automatiškai saugomi ar siunčiami į
                  serverį. Vizitas yra patvirtinamas tik tiesiogiai susisiekus su
                  Monikos šunų kirpykla.
                </p>
              </div>
            </div>
          </div>

          {/* Dešinė: forma arba parengta užklausos santrauka */}
          <div className="lg:col-span-7">
            <div className="border border-gold/35 bg-ivory/90 p-6 sm:p-9 shadow-[0_20px_50px_-30px_rgba(37,35,35,0.22)]">
              {!generatedSummary ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-name"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Jūsų vardas <span className="text-burgundy">*</span>
                      </label>
                      <input
                        id="owner-name"
                        type="text"
                        autoComplete="name"
                        value={form.ownerName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, ownerName: e.target.value }));
                          if (errors.ownerName) {
                            setErrors((prev) => ({ ...prev, ownerName: undefined }));
                          }
                        }}
                        placeholder="Pvz., Eglė"
                        className={`${inputBaseClass} ${
                          errors.ownerName ? 'border-burgundy' : 'border-gold/35'
                        }`}
                      />
                      {errors.ownerName && (
                        <p className="mt-1.5 text-[12px] font-medium text-burgundy">
                          {errors.ownerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="owner-phone"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Telefono numeris <span className="text-burgundy">*</span>
                      </label>
                      <input
                        id="owner-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="+370 6XX XXXXX"
                        className={`${inputBaseClass} tabular-nums ${
                          errors.phone ? 'border-burgundy' : 'border-gold/35'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] font-medium text-burgundy">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pet-name"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Augintinio vardas
                      </label>
                      <input
                        id="pet-name"
                        type="text"
                        value={form.petName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, petName: e.target.value }))
                        }
                        placeholder="Pvz., Luna"
                        className={`${inputBaseClass} border-gold/35`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="dog-breed"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Šuns veislė <span className="text-burgundy">*</span>
                      </label>
                      <input
                        id="dog-breed"
                        type="text"
                        value={form.breed}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, breed: e.target.value }));
                          if (errors.breed) {
                            setErrors((prev) => ({ ...prev, breed: undefined }));
                          }
                        }}
                        placeholder="Pvz., Nykštukinis pudelis"
                        className={`${inputBaseClass} ${
                          errors.breed ? 'border-burgundy' : 'border-gold/35'
                        }`}
                      />
                      {errors.breed && (
                        <p className="mt-1.5 text-[12px] font-medium text-burgundy">
                          {errors.breed}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Šuns dydis */}
                  <div>
                    <span className="block text-[13px] font-medium text-charcoal">
                      Šuns dydis
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2.5">
                      {DOG_SIZES.map((size) => {
                        const isActive = form.size === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setForm((prev) => ({ ...prev, size }))}
                            className={`rounded-sm border px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                              isActive
                                ? 'border-burgundy bg-burgundy text-ivory'
                                : 'border-gold/35 bg-ivory text-charcoal hover:border-burgundy/50 hover:bg-beige/50'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="desired-service"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Norima paslauga <span className="text-burgundy">*</span>
                      </label>
                      <select
                        id="desired-service"
                        value={form.service}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, service: e.target.value }))
                        }
                        className={`${inputBaseClass} border-gold/35`}
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                            {service.isPubliclyListed ? '' : ' (siūloma)'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-[13px] font-medium text-charcoal"
                      >
                        Pageidaujama vizito data
                      </label>
                      <input
                        id="preferred-date"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, preferredDate: e.target.value }))
                        }
                        className={`${inputBaseClass} border-gold/35 tabular-nums`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="additional-info"
                      className="block text-[13px] font-medium text-charcoal"
                    >
                      Papildoma informacija
                    </label>
                    <textarea
                      id="additional-info"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Kailio būklė, ar yra sąvėlų, ar tai pirmas vizitas, jautrumas garsams..."
                      className={`${inputBaseClass} resize-y border-gold/35`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-sm bg-burgundy px-7 py-3.5 text-[14px] font-medium tracking-[0.04em] text-ivory transition-colors duration-200 hover:bg-burgundy-dark sm:w-auto"
                    >
                      Parengti užklausos santrauką
                    </button>
                  </div>
                </form>
              ) : (
                <div aria-live="polite" className="space-y-6">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold">
                      Užklausa parengta
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-medium text-charcoal">
                      Jūsų vizito užklausos santrauka
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-charcoal-muted">
                      Dėmesio: ši užklausa dar nėra išsiųsta ar patvirtinta.
                      Nusikopijuokite tekstą žemiau arba pasinaudokite el. pašto bei
                      telefono nuorodomis, kad suderintumėte laiką su Monika.
                    </p>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-sm border border-gold/30 bg-beige/55 p-5 font-sans text-[13.5px] leading-[1.7] text-charcoal">
                    {generatedSummary}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-[13.5px] font-medium text-ivory transition-colors hover:bg-burgundy-dark"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                          <span>Nukopijuota</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                          <span>Kopijuoti užklausą</span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-burgundy/35 px-5 py-3 text-[13.5px] font-medium text-burgundy transition-colors hover:bg-beige"
                    >
                      <Mail className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                      <span>Atidaryti el. pašte</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/50 px-5 py-3 text-[13.5px] font-medium text-charcoal transition-colors hover:bg-beige"
                    >
                      <Phone className="h-4 w-4 stroke-[1.6] text-burgundy" aria-hidden="true" />
                      <span className="tabular-nums">Skambinti</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 border-t border-gold/25 pt-5">
                    <button
                      type="button"
                      onClick={() => setGeneratedSummary(null)}
                      className="text-[13px] font-medium text-burgundy underline underline-offset-4 hover:text-burgundy-dark"
                    >
                      Redaguoti duomenis
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 text-[13px] text-charcoal-muted hover:text-burgundy"
                    >
                      <RotateCcw className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                      <span>Išvalyti formą</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
