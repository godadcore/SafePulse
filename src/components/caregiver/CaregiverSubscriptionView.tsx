import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useOverlay } from '../../context/OverlayContext';
import { CreditCard, DownloadSimple, CheckCircle, Lock, WarningCircle } from '@phosphor-icons/react';

export const CaregiverSubscriptionView: React.FC = () => {
  const { isOpen, openOverlay, closeOverlay } = useOverlay();
  const showPlanModal = isOpen('managePlanModal');
  const showPaymentModal = isOpen('paymentModal');
  const showCancelModal = isOpen('cancelModal');
  const [showToast, setShowToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const handleDownloadReceipt = () => {
    setShowToast({ message: 'Receipt downloaded', type: 'success' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleChangePlan = (plan: string) => {
    setShowToast({ message: `Plan updated successfully`, type: 'success' });
    closeOverlay();
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleCancelSubscription = () => {
    setShowToast({ message: 'Subscription canceled', type: 'error' });
    closeOverlay();
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <div className="cg-dashboard-content animate-fade-in-up" style={{ paddingBottom: '60px', position: 'relative' }}>
      
      {/* Toast Notification */}
      {showToast && (
        <div style={{
          position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)',
          background: showToast.type === 'success' ? '#ECFDF5' : '#FEF2F2',
          border: `1px solid ${showToast.type === 'success' ? '#D1FAE5' : '#FECACA'}`,
          color: showToast.type === 'success' ? '#059669' : '#DC2626',
          padding: '12px 24px', borderRadius: '9999px', fontSize: '14px', fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: '8px', zIndex: 9999, boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          {showToast.type === 'success' ? <CheckCircle size={18} weight="fill" /> : <WarningCircle size={18} weight="fill" />}
          {showToast.message}
        </div>
      )}

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#212529', margin: '0 0 8px 0' }}>Subscription & Billing</h1>
        <p style={{ color: '#6B7280', fontSize: '15px', margin: 0 }}>Manage your SafePulse premium plan and payment methods.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* CURRENT PLAN (DARK THEME) */}
        <div style={{
          background: '#0A0A0F',
          borderRadius: '16px',
          padding: '24px',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: '1px solid rgba(255,255,255,0.08)'
        }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#10B981', background: 'rgba(16,185,129,0.1)', padding: '4px 10px', borderRadius: '999px' }}>Active</span>
              <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Auto-renews Aug 20</span>
            </div>
            
            <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 8px 0' }}>SafePulse Premium</h2>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '24px' }}>
              <span style={{ fontSize: '32px', fontWeight: 800 }}>₦15,000</span>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>/month</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                '24/7 ARC Operator Response',
                'Advanced Fall Detection',
                'Real-time GPS Tracking',
                'Unlimited Emergency Contacts'
              ].map((feat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={16} color="#10B981" weight="fill" />
                  <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => openOverlay('managePlanModal')}
            style={{
              marginTop: '32px', width: '100%', padding: '12px', background: '#FFFFFF', color: '#0A0A0F',
              border: 'none', borderRadius: '9999px', fontSize: '14px', fontWeight: 600, cursor: 'pointer'
            }}
          >
            Manage Plan
          </button>
        </div>

        {/* RIGHT SIDE: Payment Method & History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* PAYMENT METHOD */}
          <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '24px', border: '1px solid #E9ECEF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', margin: 0 }}>Payment Method</h3>
              <button 
                onClick={() => openOverlay('paymentModal')}
                style={{ background: 'none', border: 'none', color: '#3B82F6', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
              >
                Edit
              </button>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', border: '1px solid #E9ECEF', borderRadius: '12px' }}>
              <div style={{ background: '#F3F4F6', padding: '8px', borderRadius: '8px' }}>
                <CreditCard size={24} color="#374151" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>Mastercard ending in 4242</div>
                <div style={{ fontSize: '13px', color: '#6B7280' }}>Expires 12/25</div>
              </div>
            </div>
          </div>

          {/* BILLING HISTORY */}
          <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '24px', border: '1px solid #E9ECEF', flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', margin: '0 0 16px 0' }}>Billing History</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { date: 'Jul 20, 2026', amount: '₦15,000', status: 'Paid' },
                { date: 'Jun 20, 2026', amount: '₦15,000', status: 'Paid' },
                { date: 'May 20, 2026', amount: '₦15,000', status: 'Paid' }
              ].map((inv, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: i !== 2 ? '1px solid #F3F4F6' : 'none' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: '#111827' }}>SafePulse Premium</div>
                    <div style={{ fontSize: '13px', color: '#6B7280' }}>{inv.date}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>{inv.amount}</span>
                    <button 
                      onClick={handleDownloadReceipt}
                      style={{ background: 'none', border: 'none', color: '#6B7280', cursor: 'pointer', padding: '4px' }}
                    >
                      <DownloadSimple size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Subscription Link */}
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button 
          onClick={() => openOverlay('cancelModal')}
          style={{ background: 'none', border: 'none', color: '#DC2626', fontSize: '13px', cursor: 'pointer', textDecoration: 'underline' }}
        >
          Cancel subscription
        </button>
      </div>

      {/* MANAGE PLAN MODAL */}
      {showPlanModal && createPortal(
        <div className="modal-backdrop" onMouseDown={closeOverlay} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15, 15, 20, 0.55)', backdropFilter: 'blur(2px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onMouseDown={e => e.stopPropagation()} style={{ background: '#FFF', borderRadius: '20px', padding: '32px', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', color: '#111827' }}>Manage Your Plan</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              {/* BASIC PLAN */}
              <div className="plan-card" style={{ border: '1px solid #E9ECEF', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', color: '#111827' }}>
                <h3 className="plan-name" style={{ fontSize: '20px', fontWeight: 600, color: '#111827', opacity: 1, margin: '0 0 8px 0' }}>Basic</h3>
                <div className="plan-price" style={{ fontSize: '28px', fontWeight: 700, color: '#111827', opacity: 1, marginBottom: '16px' }}>₦5,000<span style={{ fontSize: '14px', color: '#6B7280', fontWeight: 400 }}>/mo</span></div>
                <div style={{ fontSize: '13px', color: '#374151', flex: 1, marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span>✓ Fall Detection</span>
                  <span>✓ SMS Alerts</span>
                  <span>✓ 1 Contact</span>
                </div>
                <button onClick={() => {
                  if (window.confirm("Are you sure you want to change to Basic?")) handleChangePlan('Basic');
                }} style={{ padding: '10px', borderRadius: '999px', border: '1px solid #D1D5DB', background: '#FFF', color: '#374151', fontWeight: 600, cursor: 'pointer' }}>
                  Downgrade
                </button>
              </div>

              {/* PREMIUM PLAN */}
              <div className="plan-card current-plan" style={{ border: '2px solid #3B82F6', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', position: 'relative', color: '#111827' }}>
                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#EFF6FF', color: '#3B82F6', padding: '4px 12px', borderRadius: '999px', fontSize: '11px', fontWeight: 700 }}>Current Plan</div>
                <h3 className="plan-name" style={{ fontSize: '20px', fontWeight: 600, color: '#111827', opacity: 1, margin: '0 0 8px 0' }}>Premium</h3>
                <div className="plan-price" style={{ fontSize: '28px', fontWeight: 700, color: '#111827', opacity: 1, marginBottom: '16px' }}>₦15,000<span style={{ fontSize: '14px', color: '#6B7280', fontWeight: 400 }}>/mo</span></div>
                <div style={{ fontSize: '13px', color: '#374151', flex: 1, marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span>✓ All Basic +</span>
                  <span>✓ 24/7 ARC</span>
                  <span>✓ GPS Tracking</span>
                  <span>✓ Unlimited Contacts</span>
                </div>
                <button className="btn-current" disabled style={{ padding: '10px', borderRadius: '999px', border: 'none', background: '#F3F4F6', color: '#9CA3AF', fontWeight: 600, cursor: 'not-allowed' }}>
                  Current Plan
                </button>
              </div>

              {/* ENTERPRISE PLAN */}
              <div className="plan-card" style={{ border: '1px solid #E9ECEF', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', color: '#111827' }}>
                <h3 className="plan-name" style={{ fontSize: '20px', fontWeight: 600, color: '#111827', opacity: 1, margin: '0 0 8px 0' }}>Enterprise</h3>
                <div className="plan-price" style={{ fontSize: '28px', fontWeight: 700, color: '#111827', opacity: 1, marginBottom: '16px' }}>₦35,000<span style={{ fontSize: '14px', color: '#6B7280', fontWeight: 400 }}>/mo</span></div>
                <div style={{ fontSize: '13px', color: '#374151', flex: 1, marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span>✓ All Premium +</span>
                  <span>✓ Dedicated operator</span>
                  <span>✓ Family dashboard</span>
                  <span>✓ Priority support</span>
                </div>
                <button onClick={() => {
                  if (window.confirm("Are you sure you want to change to Enterprise?")) handleChangePlan('Enterprise');
                }} style={{ padding: '10px', borderRadius: '999px', border: 'none', background: '#3B82F6', color: '#FFF', fontWeight: 600, cursor: 'pointer' }}>
                  Upgrade
                </button>
              </div>
            </div>

            <div style={{ marginTop: '24px', textAlign: 'right' }}>
              <button onClick={closeOverlay} style={{ background: 'none', border: 'none', color: '#6B7280', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* UPDATE PAYMENT MODAL */}
      {showPaymentModal && createPortal(
        <div className="modal-backdrop" onMouseDown={closeOverlay} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15, 15, 20, 0.55)', backdropFilter: 'blur(2px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onMouseDown={e => e.stopPropagation()} style={{ background: '#FFF', borderRadius: '20px', padding: '32px', width: '90%', maxWidth: '400px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: '#111827' }}>Update Payment Method</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <input type="text" placeholder="Cardholder Name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #E9ECEF', outline: 'none' }} />
              <input type="text" placeholder="Card Number" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #E9ECEF', outline: 'none' }} />
              <div style={{ display: 'flex', gap: '16px' }}>
                <input type="text" placeholder="MM/YY" style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #E9ECEF', outline: 'none' }} />
                <input type="text" placeholder="CVV" style={{ width: '80px', padding: '12px', borderRadius: '8px', border: '1px solid #E9ECEF', outline: 'none' }} />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', marginBottom: '24px', color: '#9CA3AF', fontSize: '11px' }}>
              <Lock size={14} />
              <span>Secured by Paystack</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button onClick={closeOverlay} style={{ width: '100%', padding: '12px', background: '#3B82F6', color: 'white', borderRadius: '999px', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Save Payment Method
              </button>
              <button onClick={closeOverlay} style={{ width: '100%', padding: '12px', background: 'transparent', color: '#6B7280', borderRadius: '999px', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* CANCEL CONFIRMATION MODAL */}
      {showCancelModal && createPortal(
        <div className="modal-backdrop" onMouseDown={closeOverlay} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15, 15, 20, 0.55)', backdropFilter: 'blur(2px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onMouseDown={e => e.stopPropagation()} style={{ background: '#FFF', borderRadius: '20px', padding: '32px', width: '90%', maxWidth: '400px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: '#111827' }}>Cancel Subscription?</h2>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '32px', lineHeight: 1.5 }}>
              Are you sure you want to cancel? Your device will lose monitoring after <strong>Aug 20, 2026</strong>.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button onClick={handleCancelSubscription} style={{ width: '100%', padding: '12px', background: '#DC2626', color: 'white', borderRadius: '999px', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Yes, Cancel
              </button>
              <button onClick={closeOverlay} style={{ width: '100%', padding: '12px', background: '#F3F4F6', color: '#374151', borderRadius: '999px', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Keep Subscription
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      <style>
        {`
          .plan-card {
            color: #111827;
          }
          .plan-card .plan-name {
            font-size: 20px;
            font-weight: 600;
            color: #111827;
            opacity: 1;
          }
          .plan-card .plan-price {
            font-size: 28px;
            font-weight: 700;
            color: #111827;
            opacity: 1;
          }
          .plan-card.current-plan .btn-current {
            background: #F3F4F6;
            color: #9CA3AF;
          }
        `}
      </style>

    </div>
  );
};
