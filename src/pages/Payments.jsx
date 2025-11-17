// NOTE: Similar missing useEffect import found in Home.jsx (needs React import with useEffect)
import React, { useState, useEffect } from 'react'

/**
 * Payments Page - Mock UPI/Recharge/Bills UI
 * NO BACKEND - Pure UI with mock data and state
 * 
 * Features:
 * - Send Money (UPI ID / Mobile)
 * - Scan QR (fake preview)
 * - Mobile Recharge
 * - Pay Bills
 * - Wallet Balance
 * - Recent Transactions
 */
function Payments({ balance, onNavigate }) {
  // Local state for mock transactions
  const [transactions] = useState([
    { id: 1, type: 'sent', to: 'user@upi', amount: 100, date: '2025-11-15', status: 'success' },
    { id: 2, type: 'received', from: 'friend@paytm', amount: 50, date: '2025-11-14', status: 'success' },
    { id: 3, type: 'recharge', mobile: '98765xxxxx', amount: 199, date: '2025-11-13', status: 'success' },
    { id: 4, type: 'bill', to: 'Electricity', amount: 450, date: '2025-11-12', status: 'pending' }
  ])

  // Form states
  const [sendMoneyForm, setSendMoneyForm] = useState({ upiId: '', amount: '' })
  const [rechargeForm, setRechargeForm] = useState({ mobile: '', amount: '' })
  const [billForm, setBillForm] = useState({ provider: '', amount: '' })
  const [activeTab, setActiveTab] = useState('send') // send, scan, recharge, bills
  const [showSuccess, setShowSuccess] = useState(false)
  const [cameraAvailable, setCameraAvailable] = useState(false)
  const [cameraError, setCameraError] = useState(null)

  // SAFETY: Check camera availability on mount (QR scanning feature)
  useEffect(() => {
    checkCameraAvailability()
  }, [])

  /**
   * Check if camera API is available (for QR scanning)
   * SAFETY: Feature detection with try-catch, never throws
   */
  const checkCameraAvailability = async () => {
    try {
      // Check if mediaDevices API exists (browser-only)
      if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Camera not available — use manual UPI ID')
        return
      }

      // Try to enumerate devices
      const devices = await navigator.mediaDevices.enumerateDevices()
      const hasCamera = devices.some(device => device.kind === 'videoinput')
      
      if (hasCamera) {
        setCameraAvailable(true)
      } else {
        setCameraError('No camera detected — use manual UPI ID')
      }
    } catch (error) {
      console.warn('Camera check error (non-critical):', error)
      setCameraError('Camera access blocked — use manual UPI ID')
    }
  }

  /**
   * Handle QR scan attempt
   * SAFETY: Guards camera access with feature detection
   */
  const handleScanQR = async () => {
    if (!cameraAvailable) {
      alert('Camera not available. Please enter UPI ID manually.')
      return
    }

    try {
      // This is a mock - real implementation would use a QR scanner library
      alert('QR scanning would start here (requires camera permissions)')
    } catch (error) {
      console.warn('QR scan error:', error)
      setCameraError('Failed to access camera')
    }
  }

  // Mock send money handler
  const handleSendMoney = (e) => {
    e.preventDefault()
    if (!sendMoneyForm.upiId || !sendMoneyForm.amount) return
    
    // Mock success
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setSendMoneyForm({ upiId: '', amount: '' })
    }, 2000)
  }

  // Mock recharge handler
  const handleRecharge = (e) => {
    e.preventDefault()
    if (!rechargeForm.mobile || !rechargeForm.amount) return
    
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setRechargeForm({ mobile: '', amount: '' })
    }, 2000)
  }

  // Mock bill payment handler
  const handlePayBill = (e) => {
    e.preventDefault()
    if (!billForm.provider || !billForm.amount) return
    
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setBillForm({ provider: '', amount: '' })
    }, 2000)
  }

  return (
    <div className="payments-page">
      {/* Success notification */}
      {showSuccess && (
        <div className="success-notification" role="alert">
          ✅ Transaction successful! (Mock)
        </div>
      )}

      {/* Wallet Balance Card */}
      <section className="wallet-section" aria-labelledby="wallet-heading">
        <h2 id="wallet-heading" className="section-title">Wallet Balance</h2>
        <div className="wallet-card">
          <div className="wallet-balance">
            <span className="wallet-label">Available Balance</span>
            <span className="wallet-amount">₹{balance}</span>
          </div>
          <div className="wallet-actions">
            <button className="wallet-btn">💳 Add Money</button>
            <button className="wallet-btn">📤 Send</button>
          </div>
        </div>
      </section>

      {/* Payment Actions Tabs */}
      <section className="payment-tabs-section" aria-labelledby="actions-heading">
        <h2 id="actions-heading" className="section-title">Quick Actions</h2>
        
        <div className="payment-tabs" role="tablist">
          <button 
            className={`tab-btn ${activeTab === 'send' ? 'active' : ''}`}
            onClick={() => setActiveTab('send')}
            role="tab"
            aria-selected={activeTab === 'send'}
          >
            💸 Send Money
          </button>
          <button 
            className={`tab-btn ${activeTab === 'scan' ? 'active' : ''}`}
            onClick={() => setActiveTab('scan')}
            role="tab"
            aria-selected={activeTab === 'scan'}
          >
            📷 Scan QR
          </button>
          <button 
            className={`tab-btn ${activeTab === 'recharge' ? 'active' : ''}`}
            onClick={() => setActiveTab('recharge')}
            role="tab"
            aria-selected={activeTab === 'recharge'}
          >
            📱 Recharge
          </button>
          <button 
            className={`tab-btn ${activeTab === 'bills' ? 'active' : ''}`}
            onClick={() => setActiveTab('bills')}
            role="tab"
            aria-selected={activeTab === 'bills'}
          >
            💡 Pay Bills
          </button>
        </div>

        <div className="tab-content">
          {/* Send Money Tab */}
          {activeTab === 'send' && (
            <div className="payment-form-card" role="tabpanel">
              <h3>Send Money via UPI</h3>
              <form onSubmit={handleSendMoney}>
                <div className="form-group">
                  <label htmlFor="upi-id">UPI ID / Mobile Number</label>
                  <input
                    type="text"
                    id="upi-id"
                    placeholder="example@upi or 9876543210"
                    value={sendMoneyForm.upiId}
                    onChange={(e) => setSendMoneyForm({ ...sendMoneyForm, upiId: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="send-amount">Amount (₹)</label>
                  <input
                    type="number"
                    id="send-amount"
                    placeholder="Enter amount"
                    min="1"
                    value={sendMoneyForm.amount}
                    onChange={(e) => setSendMoneyForm({ ...sendMoneyForm, amount: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn-primary payment-submit">
                  Send Money
                </button>
              </form>
            </div>
          )}

          {/* Scan QR Tab */}
          {activeTab === 'scan' && (
            <div className="payment-form-card scan-qr-panel" role="tabpanel">
              <h3>Scan QR Code</h3>
              
              {cameraError ? (
                <div className="camera-unavailable-notice" role="alert">
                  <p className="camera-error-icon">📷🚫</p>
                  <p className="camera-error-message">{cameraError}</p>
                  <p className="camera-help-text">
                    Tip: Use the "Send Money" tab to enter UPI ID manually
                  </p>
                </div>
              ) : (
                <div className="qr-scanner-mock">
                  <div className="scanner-frame">
                    <div className="scanner-corners"></div>
                    <div className="scan-line"></div>
                    <p className="scanner-text">📷</p>
                    <p className="scanner-instruction">
                      {cameraAvailable ? 'Click below to start scanning' : 'Checking camera...'}
                    </p>
                  </div>
                  <p className="mock-notice">(Mock camera preview - no actual scanning)</p>
                </div>
              )}
              
              <div className="qr-actions">
                <button 
                  className="btn-primary" 
                  onClick={handleScanQR}
                  disabled={!cameraAvailable}
                  style={{ marginTop: '20px' }}
                >
                  {cameraAvailable ? '📷 Start Camera' : '📷 Camera Unavailable'}
                </button>
                <button className="btn-secondary" style={{ marginTop: '20px' }}>
                  📁 Upload QR from Gallery
                </button>
              </div>
            </div>
          )}

          {/* Mobile Recharge Tab */}
          {activeTab === 'recharge' && (
            <div className="payment-form-card" role="tabpanel">
              <h3>Mobile Recharge</h3>
              <form onSubmit={handleRecharge}>
                <div className="form-group">
                  <label htmlFor="mobile-number">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobile-number"
                    placeholder="10-digit mobile number"
                    maxLength="10"
                    value={rechargeForm.mobile}
                    onChange={(e) => setRechargeForm({ ...rechargeForm, mobile: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="recharge-amount">Select Plan</label>
                  <select
                    id="recharge-amount"
                    value={rechargeForm.amount}
                    onChange={(e) => setRechargeForm({ ...rechargeForm, amount: e.target.value })}
                    required
                  >
                    <option value="">Choose a plan</option>
                    <option value="99">₹99 - 1GB/day, 28 days</option>
                    <option value="199">₹199 - 1.5GB/day, 28 days</option>
                    <option value="299">₹299 - 2GB/day, 28 days</option>
                    <option value="599">₹599 - 2GB/day, 84 days</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary payment-submit">
                  Recharge Now
                </button>
              </form>
            </div>
          )}

          {/* Pay Bills Tab */}
          {activeTab === 'bills' && (
            <div className="payment-form-card" role="tabpanel">
              <h3>Pay Bills</h3>
              <form onSubmit={handlePayBill}>
                <div className="form-group">
                  <label htmlFor="bill-provider">Bill Type</label>
                  <select
                    id="bill-provider"
                    value={billForm.provider}
                    onChange={(e) => setBillForm({ ...billForm, provider: e.target.value })}
                    required
                  >
                    <option value="">Select bill type</option>
                    <option value="electricity">💡 Electricity</option>
                    <option value="water">💧 Water</option>
                    <option value="gas">🔥 Gas</option>
                    <option value="internet">🌐 Internet</option>
                    <option value="dth">📺 DTH/Cable</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="bill-amount">Bill Amount (₹)</label>
                  <input
                    type="number"
                    id="bill-amount"
                    placeholder="Enter bill amount"
                    min="1"
                    value={billForm.amount}
                    onChange={(e) => setBillForm({ ...billForm, amount: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn-primary payment-submit">
                  Pay Bill
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="transactions-section" aria-labelledby="transactions-heading">
        <h2 id="transactions-heading" className="section-title">Recent Transactions</h2>
        
        {transactions.length === 0 ? (
          <div className="empty-state">
            <p>No transactions yet</p>
          </div>
        ) : (
          <div className="transactions-list">
            {transactions.map(txn => (
              <div key={txn.id} className="transaction-item">
                <div className="transaction-icon">
                  {txn.type === 'sent' && '💸'}
                  {txn.type === 'received' && '💰'}
                  {txn.type === 'recharge' && '📱'}
                  {txn.type === 'bill' && '💡'}
                </div>
                <div className="transaction-details">
                  <div className="transaction-title">
                    {txn.type === 'sent' && `Sent to ${txn.to}`}
                    {txn.type === 'received' && `Received from ${txn.from}`}
                    {txn.type === 'recharge' && `Recharge ${txn.mobile}`}
                    {txn.type === 'bill' && `${txn.to} Bill`}
                  </div>
                  <div className="transaction-date">{txn.date}</div>
                </div>
                <div className={`transaction-amount ${txn.type === 'received' ? 'positive' : 'negative'}`}>
                  {txn.type === 'received' ? '+' : '-'}₹{txn.amount}
                </div>
                <div className={`transaction-status ${txn.status}`}>
                  {txn.status === 'success' ? '✓' : '⏳'}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Payments
