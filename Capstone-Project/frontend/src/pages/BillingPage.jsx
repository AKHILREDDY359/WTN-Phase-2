import { CheckCircle2 } from 'lucide-react';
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
    <div className="space-y-8">
      <div className="border-b border-ink pb-6">
        <span className="lbl text-cobalt">FOLIO 06 / BILLING LEDGER</span>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
          Invoices &amp; Payments
        </h1>
        <p className="mt-1 font-serif text-base italic text-muted">
          Itemized hospital invoices and instant payment settlement receipts.
        </p>
      </div>

      {message && (
        <div className="flex items-center justify-between border border-sage bg-sage/5 px-4 py-3 text-xs text-sage">
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4" /> {message}
          </span>
          <button type="button" onClick={() => setMessage('')} className="lbl underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="paper-card p-5">
          <p className="lbl text-muted" style={{ fontSize: '9.5px' }}>TOTAL BILLED</p>
          <p className="tabular-num mt-2 font-sans text-3xl font-semibold text-ink">
            ₹{totalBilled.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="paper-card p-5">
          <p className="lbl text-muted" style={{ fontSize: '9.5px' }}>SETTLED (PAID)</p>
          <p className="tabular-num mt-2 font-sans text-3xl font-semibold text-sage">
            ₹{totalPaid.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="paper-card p-5">
          <p className="lbl text-muted" style={{ fontSize: '9.5px' }}>OUTSTANDING</p>
          <p className="tabular-num mt-2 font-sans text-3xl font-semibold text-ochre">
            ₹{totalPending.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <section className="paper-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-ink/15 bg-cream/60 lbl text-muted" style={{ fontSize: '9px' }}>
                <th className="whitespace-nowrap px-4 py-3">Invoice</th>
                <th className="whitespace-nowrap px-4 py-3">Patient</th>
                <th className="whitespace-nowrap px-4 py-3">Items</th>
                <th className="whitespace-nowrap px-4 py-3">Date</th>
                <th className="whitespace-nowrap px-4 py-3">Total</th>
                <th className="whitespace-nowrap px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {visibleInvoices.map((inv) => (
                <tr key={inv.id} className="transition hover:bg-cream/50">
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-semibold text-cobalt">
                    {inv.id}
                    <span className="block text-[10px] font-normal text-muted">{inv.appointmentId}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="font-medium text-ink">{inv.patientName}</span>
                    <span className="block font-serif text-xs italic text-muted">{inv.doctorName}</span>
                  </td>
                  <td className="px-4 py-3.5 font-serif text-[13px] text-ink">
                    {inv.items.map((it, idx) => (
                      <div key={idx} className="whitespace-nowrap">
                        {it.label} — <span className="tabular-num font-sans text-xs font-semibold">₹{it.amount}</span>
                      </div>
                    ))}
                  </td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 text-ink">{inv.date}</td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-semibold text-ink">
                    ₹{inv.total.toLocaleString('en-IN')}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <StatusBadge status={inv.status} />
                    {inv.method && (
                      <span className="mt-1 block text-[10px] text-muted">
                        {inv.method} · {inv.paidAt}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    {inv.status === 'PENDING' ? (
                      <button
                        type="button"
                        onClick={() => setPayingInv(inv)}
                        className="cobalt-btn h-8 px-4"
                      >
                        Pay Now
                      </button>
                    ) : (
                      <span className="lbl text-sage" style={{ fontSize: '9px' }}>RECEIPT READY</span>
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
          <div className="border border-ink/20 bg-paper p-4 text-xs">
            {payingInv?.items.map((it, idx) => (
              <div key={idx} className="flex justify-between py-1 font-serif text-sm text-ink">
                <span>{it.label}</span>
                <span className="tabular-num font-sans font-semibold">₹{it.amount}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between border-t border-ink/20 pt-2 font-sans text-sm font-semibold text-cobalt">
              <span className="lbl">TOTAL</span>
              <span className="tabular-num">₹{payingInv?.total?.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div>
            <p className="lbl mb-2 text-ink">Payment Method</p>
            <div className="grid grid-cols-3 gap-2">
              {['UPI', 'Card', 'NetBanking'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`lbl h-10 border transition ${
                    method === m
                      ? 'border-cobalt bg-cobalt text-sheet'
                      : 'border-ink/25 bg-paper text-ink'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <button type="button" onClick={confirmPayment} className="cobalt-btn h-11 w-full">
            Confirm Payment (₹{payingInv?.total?.toLocaleString('en-IN')})
          </button>
        </div>
      </Modal>
    </div>
  );
}
