/**
 * Quote / wash-time request (src/forms.ts → inquiryForm). Delivery comes from the build's
 * transport: the demo sends nothing ("Demoversio – viestiä ei lähetetty."), production posts to
 * Apps Script with invisible Turnstile. Phone is always offered as the alternative.
 */
import type { FormValues } from '../core/forms/types'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import { useForm, type FormController } from '../core/forms/useForm'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { inquiryForm, topicOptions, vehicleOptions } from '../forms'

const inputClass =
  'mt-2 block min-h-12 w-full rounded-sm border-2 border-mist bg-white px-4 py-3 text-ink placeholder:text-slate/70 hover:border-slate focus:border-navy aria-[invalid=true]:border-[#b3261e]'
const errorClass = 'mt-2 text-sm font-semibold text-[#9f1d17]'

function Label({ form, name, children, optional }: { form: FormController; name: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={form.ids[name]} className="font-semibold text-navy">
      {children}
      {optional ? <span className="font-normal text-slate"> (vapaaehtoinen)</span> : <span aria-hidden="true"> *</span>}
    </label>
  )
}

export function InquiryForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(inquiryForm, { initialValues })

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        className="rounded-sm border-l-4 border-[#b3261e] bg-[#fdf0ef] p-5 text-[#7a1712] focus:outline-none [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&>p]:font-semibold"
      />
      <p className="text-sm text-slate">Tähdellä (*) merkityt kentät ovat pakollisia.</p>

      <fieldset aria-describedby={form.errors.topic ? `${form.ids.topic}-error` : undefined}>
        <legend className="font-semibold text-navy">
          Mitä asia koskee?<span aria-hidden="true"> *</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topicOptions.map((o) => {
            const props = form.option('topic', o.value)
            return (
              <label
                key={o.value}
                className={`inline-flex min-h-11 items-center gap-2 rounded-sm border-2 px-4 py-2 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-booth ${
                  props.checked ? 'border-navy bg-navy text-white' : 'border-mist bg-white text-ink hover:border-slate'
                }`}
              >
                <input {...props} className="size-4 accent-navy" />
                {o.label}
              </label>
            )
          })}
        </div>
        <FieldError form={form} name="topic" className={errorClass} />
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="vehicle">
            Mitä pestään?
          </Label>
          <select {...form.input('vehicle')} className={`${inputClass} cursor-pointer`}>
            <option value="">Valitse ajoneuvo</option>
            {vehicleOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError form={form} name="vehicle" className={errorClass} />
        </div>
        {form.isVisible('fleet') ? (
          <div>
            <Label form={form} name="fleet" optional>
              Kaluston määrä ja toivottu pesuväli
            </Label>
            <input {...form.input('fleet')} className={inputClass} placeholder="Esim. 6 rekkaa, kerran viikossa" />
            <FieldError form={form} name="fleet" className={errorClass} />
          </div>
        ) : (
          <div>
            <Label form={form} name="when" optional>
              Toivottu ajankohta
            </Label>
            <input {...form.input('when')} className={inputClass} placeholder="Esim. ti iltapäivä" />
            <FieldError form={form} name="when" className={errorClass} />
          </div>
        )}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="name">
            Nimi
          </Label>
          <input {...form.input('name')} className={inputClass} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="company" optional>
            Yritys
          </Label>
          <input {...form.input('company')} className={inputClass} />
          <FieldError form={form} name="company" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="phone">
            Puhelinnumero
          </Label>
          <input {...form.input('phone')} inputMode="tel" className={inputClass} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="email" optional>
            Sähköposti
          </Label>
          <input {...form.input('email')} inputMode="email" className={inputClass} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
      </div>

      {form.isVisible('fleet') ? (
        <div>
          <Label form={form} name="when" optional>
            Toivottu ajankohta
          </Label>
          <input {...form.input('when')} className={inputClass} placeholder="Esim. aloitus tammikuussa" />
          <FieldError form={form} name="when" className={errorClass} />
        </div>
      ) : null}

      <div>
        <Label form={form} name="message" optional>
          Lisätiedot
        </Label>
        <textarea {...form.input('message')} rows={5} className={inputClass} placeholder="Esim. ajoneuvon koko, likaisuus tai toivotut lisäpalvelut" />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <Honeypot form={form} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button {...form.submitProps} className="btn btn-navy disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-slate">
          Kiireessä soita:{' '}
          <PhoneLink phone={site.business.phone} location="form" className="link-light font-semibold" />
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="font-semibold text-navy data-[form-status=demo]:border-l-4 data-[form-status=demo]:border-hall data-[form-status=demo]:bg-frost data-[form-status=demo]:p-4 data-[form-status=error]:border-l-4 data-[form-status=error]:border-[#b3261e] data-[form-status=error]:bg-[#fdf0ef] data-[form-status=error]:p-4 data-[form-status=error]:text-[#7a1712] focus:outline-none"
      />
    </form>
  )
}
