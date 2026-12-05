import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { Button, Field, Input, Segmented, Select, Toggle } from '@/components/ui';
import { usePreview } from '@/app/context';

type PassType = 'single' | 'recurring';

interface PassForm {
  type: PassType;
  name: string;
  phone: string;
  date: string;
  purpose: string;
  vehicle: boolean;
  plate: string;
}

const initial: PassForm = {
  type: 'single',
  name: 'Ademola Yusuf',
  phone: '0803 456 7890',
  date: 'Today, Jan 16',
  purpose: 'Meeting',
  vehicle: true,
  plate: 'ABC 123 XY',
};

export function GenerateVisitorPass() {
  const [form, setForm] = useState<PassForm>(initial);
  const [code, setCode] = useState<string | null>(null);
  const navigate = useNavigate();
  const { preview } = usePreview();
  const set = <K extends keyof PassForm>(k: K, v: PassForm[K]) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: POST /visitors/passes — mock code for now.
    setCode(String(Math.floor(100000 + Math.random() * 900000)));
  };

  return (
    <div className="flex h-full flex-col bg-white">
      <header className="flex items-center gap-3 px-5 pb-3 pt-1">
        <button onClick={() => !preview && navigate(-1)} aria-label="Back" className="-ml-1 rounded-full p-1 text-ink">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-[19px] font-bold text-ink">Generate Visitor Pass</h1>
      </header>

      {code ? (
        <div className="flex flex-1 flex-col items-center px-6 pt-10 text-center">
          <CheckCircle2 size={56} className="text-emerald-500" />
          <p className="mt-4 text-lg font-bold text-ink">Pass created</p>
          <p className="mt-1 text-sm text-ink-muted">Share this code with {form.name}</p>
          <p className="mt-6 rounded-2xl bg-brand-50 px-8 py-4 text-4xl font-bold tracking-[.3em] text-brand-700">{code}</p>
          <Button className="mt-8" variant="secondary" onClick={() => setCode(null)}>
            Create another
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-5 pb-6 [&_input]:h-11 [&_input]:text-[14px] [&_select]:h-11 [&_select]:text-[14px] [&_span.mb-1]:text-[13px]">
          <Segmented<PassType>
            value={form.type}
            onChange={(v) => set('type', v)}
            options={[
              { value: 'single', label: 'Single Visit' },
              { value: 'recurring', label: 'Recurring' },
            ]}
          />
          <Field label="Visitor's Name">
            <Input value={form.name} onChange={(e) => set('name', e.target.value)} required />
          </Field>
          <Field label="Phone Number">
            <div className="flex gap-2">
              <span className="flex h-11 items-center gap-1.5 rounded-lg border border-[#e6e2f2] px-3 text-[13px]">
                <span className="inline-flex h-3.5 w-5 overflow-hidden rounded-sm">
                  <span className="flex-1 bg-[#008751]" />
                  <span className="flex-1 bg-white" />
                  <span className="flex-1 bg-[#008751]" />
                </span>
                ▾
              </span>
              <div className="flex-1">
                <Input value={form.phone} onChange={(e) => set('phone', e.target.value)} inputMode="tel" required />
              </div>
            </div>
          </Field>
          <Field label="Visit Date">
            <Input value={form.date} onChange={(e) => set('date', e.target.value)} right={<Calendar size={16} />} />
          </Field>
          <Field label="Purpose">
            <Select value={form.purpose} onChange={(e) => set('purpose', e.target.value)}>
              {['Meeting', 'Family visit', 'Delivery', 'Contractor', 'Other'].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </Select>
          </Field>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[13px] font-semibold text-ink">Allow Vehicle Access</span>
            <Toggle checked={form.vehicle} onChange={(v) => set('vehicle', v)} label="Allow vehicle access" />
          </div>
          {form.vehicle && (
            <Field label="Vehicle Number">
              <Input value={form.plate} onChange={(e) => set('plate', e.target.value)} />
            </Field>
          )}
          <Button type="submit" size="lg" block className="mt-3">
            Generate Pass
          </Button>
        </form>
      )}
    </div>
  );
}
