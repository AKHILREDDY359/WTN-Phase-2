import { CheckCircle2, CreditCard, Landmark, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function BillingPage() {
  const { user } = useAuth();
  const { invoices, payInvoice } = useHospitalData();

  const [payingInv, setPayingInv] = useState(null);
  const [method, setMethod] = useState('UPI');
  const [message, setMessage] = useState('');

  const visibleInvoices =
    user?.role === 'PATIENT'
      ? invoices.filter((i) => i.patientId === user.id || i.patientName === user.name)
      : invoices;

  const totalBilled = visibleInvoices.reduce((s, i) => s + i.total, 0);
  const totalPaid = visibleInvoices
    .filter((i) => i.status === 'PAID')
    .reduce((s, i) => s + i.total, 0);
  const totalPending = totalBilled - totalPaid;

  const confirmPayment = () => {
    if (!payingInv) return;
    payInvoice(payingInv.id, method);
    setMessage(`Payment of ₹${payingInv.total.toLocaleString('en-IN')} completed for ${payingInv.id} via ${method}.`);
    setPayingInv(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="hms-eyebrow text-brand">BILLING &amp; PAYMENTS</span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Invoices &amp; Payments
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track itemized hospital invoices and settle pending dues securely.
        </p>
      </div>

      {message && (
        <div className="flex items-center justify-between rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> {message}
          </span>
          <button type="button" onClick={() => setMessage('')} className="underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="hms-card p-5">
          <p className="text-xs font-bold text-slate-500">Total Billed</p>
          <p className="tabular-num mt-2 text-2xl font-extrabold text-navy">
            ₹{totalBilled.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="hms-card p-5">
          <p className="text-xs font-bold text-slate-500">Settled (Paid)</p>
          <p className="tabular-num mt-2 text-2xl font-extrabold text-emerald-700">
            ₹{totalPaid.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="hms-card p-5">
          <p className="text-xs font-bold text-slate-500">Outstanding Balance</p>
          <p className="tabular-num mt-2 text-2xl font-extrabold text-amber-700">
            ₹{totalPending.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <section className="hms-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="whitespace-nowrap px-4 py-3">Invoice</th>
                <th className="whitespace-nowrap px-4 py-3">Patient</th>
                <th className="whitespace-nowrap px-4 py-3">Items</th>
                <th className="whitespace-nowrap px-4 py-3">Date</th>
                <th className="whitespace-nowrap px-4 py-3">Total</th>
                <th className="whitespace-nowrap px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleInvoices.map((inv) => (
                <tr key={inv.id} className="transition hover:bg-brand-tint/40">
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-extrabold text-brand">
                    {inv.id}
                    <span className="block text-[10px] font-semibold text-slate-400">{inv.appointmentId}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="font-bold text-navy">{inv.patientName}</span>
                    <span className="block text-[11px] text-slate-400">{inv.doctorName}</span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {inv.items.map((it, idx) => (
                      <div key={idx} className="whitespace-nowrap text-[11.5px]">
                        {it.label} — <span className="tabular-num font-bold text-navy">₹{it.amount}</span>
                      </div>
                    ))}
                  </td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 text-slate-700">{inv.date}</td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-extrabold text-navy">
                    ₹{inv.total.toLocaleString('en-IN')}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <StatusBadge status={inv.status} />
                    {inv.method && (
                      <span className="mt-1 block text-[10px] font-semibold text-slate-400">
                        {inv.method} · {inv.paidAt}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    {inv.status === 'PENDING' ? (
                      <button
                        type="button"
                        onClick={() => setPayingInv(inv)}
                        className="hms-btn-primary h-8 px-4 text-xs"
                      >
                        Pay Now
                      </button>
                    ) : (
                      <span className="text-[11px] font-bold text-emerald-700">Receipt Ready</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={Boolean(payingInv)}
        onClose={() => setPayingInv(null)}
        title={`Pay Invoice ${payingInv?.id || ''}`}
        subtitle={`Amount payable: ₹${payingInv?.total?.toLocaleString('en-IN') || 0}`}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <div className="rounded-[12px] border border-brand-border bg-brand-tint/60 p-4 text-xs">
            {payingInv?.items.map((it, idx) => (
              <div key={idx} className="flex justify-between py-1 text-slate-700">
                <span>{it.label}</span>
                <span className="tabular-num font-bold text-navy">₹{it.amount}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between border-t border-brand-border pt-2 font-extrabold text-navy">
              <span>Total</span>
              <span className="tabular-num text-brand">₹{payingInv?.total?.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold text-navy">Select Payment Method</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'UPI', icon: Smartphone },
                { key: 'Card', icon: CreditCard },
                { key: 'NetBanking', icon: Landmark },
              ].map(({ key, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMethod(key)}
                  className={`flex flex-col items-center gap-1.5 rounded-[12px] border py-3 text-xs font-bold transition ${
                    method === key
                      ? 'border-brand bg-brand-tint text-brand'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {key}
                </button>
              ))}
            </div>
          </div>

          <button type="button" onClick={confirmPayment} className="hms-btn-primary h-[46px] w-full">
            Confirm Payment (₹{payingInv?.total?.toLocaleString('en-IN')})
          </button>
        </div>
      </Modal>
    </div>
  );
}
