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
        <span className="overline-pill">Billing &amp; Payment Management</span>
        <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
          Invoices &amp; Payments
        </h1>
        <p className="mt-1 text-sm text-fg-2">
          Track itemized hospital invoices and settle pending dues securely.
        </p>
      </div>

      {message && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> {message}
          </span>
          <button type="button" onClick={() => setMessage('')} className="underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Summary Bar */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="mc-card p-5">
          <p className="text-xs text-fg-2">Total Billed</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-fg">
            ₹{totalBilled.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="mc-card p-5">
          <p className="text-xs text-fg-2">Settled (Paid)</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-emerald-400">
            ₹{totalPaid.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="mc-card p-5">
          <p className="text-xs text-fg-2">Outstanding Balance</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-amber-400">
            ₹{totalPending.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <section className="mc-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-edge bg-raised/40 font-mono text-[10px] uppercase tracking-wider text-fg-3">
                <th className="whitespace-nowrap px-4 py-3">Invoice</th>
                <th className="whitespace-nowrap px-4 py-3">Patient</th>
                <th className="whitespace-nowrap px-4 py-3">Items</th>
                <th className="whitespace-nowrap px-4 py-3">Date</th>
                <th className="whitespace-nowrap px-4 py-3">Total</th>
                <th className="whitespace-nowrap px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {visibleInvoices.map((inv) => (
                <tr key={inv.id} className="transition hover:bg-raised/35">
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono text-accent-soft">
                    {inv.id}
                    <span className="block text-[10px] text-fg-3">{inv.appointmentId}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="font-medium text-fg">{inv.patientName}</span>
                    <span className="block text-[11px] text-fg-3">{inv.doctorName}</span>
                  </td>
                  <td className="px-4 py-3.5 text-fg-2">
                    {inv.items.map((it, idx) => (
                      <div key={idx} className="whitespace-nowrap text-[11px]">
                        {it.label} — <span className="font-mono">₹{it.amount}</span>
                      </div>
                    ))}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono text-fg-2">{inv.date}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold text-fg">
                    ₹{inv.total.toLocaleString('en-IN')}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <StatusBadge status={inv.status} />
                    {inv.method && (
                      <span className="mt-1 block font-mono text-[10px] text-fg-3">
                        {inv.method} · {inv.paidAt}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    {inv.status === 'PENDING' ? (
                      <button
                        type="button"
                        onClick={() => setPayingInv(inv)}
                        className="liquid-btn rounded-full px-4 py-1.5 text-[11px] font-medium"
                      >
                        Pay Now
                      </button>
                    ) : (
                      <span className="font-mono text-[11px] text-emerald-400">Receipt Ready</span>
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
          <div className="rounded-xl border border-edge bg-raised/50 p-4 text-xs">
            {payingInv?.items.map((it, idx) => (
              <div key={idx} className="flex justify-between py-1 text-fg-2">
                <span>{it.label}</span>
                <span className="font-mono text-fg">₹{it.amount}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between border-t border-edge pt-2 font-semibold text-fg">
              <span>Total</span>
              <span className="font-mono">₹{payingInv?.total?.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-fg-2">Select Payment Method</p>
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
                  className={`flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs transition ${
                    method === key
                      ? 'border-accent-soft/50 bg-accent-mid/20 text-fg'
                      : 'border-edge bg-raised/40 text-fg-2'
                  }`}
                >
                  <Icon className="h-4 w-4 text-accent-soft" />
                  {key}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={confirmPayment}
            className="liquid-btn h-11 w-full rounded-full text-sm font-medium"
          >
            Confirm Payment (₹{payingInv?.total?.toLocaleString('en-IN')})
          </button>
        </div>
      </Modal>
    </div>
  );
}
