import { useEffect, useMemo, useState } from 'react'
import './App.css'

const rooms = [
  { id: 1, title: 'Single room near campus', location: 'Southlands', price: 8000, type: 'Single room' },
  { id: 2, title: 'Modern bedsitter', location: 'Westlands', price: 7500, type: 'Bedsitter' },
  { id: 3, title: 'Shared student room', location: 'Greenview', price: 5500, type: 'Shared' },
  { id: 4, title: 'Two-bedroom apartment', location: 'University Estate', price: 9500, type: 'Apartment' },
]

function loadStoredRecords(key) {
  try {
    const records = localStorage.getItem(key)
    return records ? JSON.parse(records) : []
  } catch {
    return []
  }
}

function loadInitialRecords(key, initialRecords) {
  try {
    if (localStorage.getItem(key) === null) return initialRecords
    return loadStoredRecords(key)
  } catch {
    return initialRecords
  }
}

const initialBookings = [
  { id: 1, room: 'Single room near campus', checkIn: '2026-12-15', checkOut: '2026-12-31', bookedOn: '12 Dec 2026' },
]

const initialPayments = [
  { id: 1, amount: 8000, date: '12 Dec 2026' },
]

const initialComplaints = [
  { id: 1, subject: 'Room maintenance', description: 'Requesting maintenance for the assigned room.', date: '12 Dec 2026' },
]

function App() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [maxPrice, setMaxPrice] = useState('10000')
  const [activeForm, setActiveForm] = useState(null)
  const [editingRecord, setEditingRecord] = useState(null)
  const [bookings, setBookings] = useState(() => loadInitialRecords('campusstay-bookings', initialBookings))
  const [payments, setPayments] = useState(() => loadInitialRecords('campusstay-payments', initialPayments))
  const [complaints, setComplaints] = useState(() => loadInitialRecords('campusstay-complaints', initialComplaints))

  useEffect(() => {
    localStorage.setItem('campusstay-bookings', JSON.stringify(bookings))
  }, [bookings])

  useEffect(() => {
    localStorage.setItem('campusstay-payments', JSON.stringify(payments))
  }, [payments])

  useEffect(() => {
    localStorage.setItem('campusstay-complaints', JSON.stringify(complaints))
  }, [complaints])

  const filteredRooms = useMemo(() => {
    const term = search.trim().toLowerCase()
    return rooms.filter((room) =>
      (!term || `${room.title} ${room.location} ${room.type}`.toLowerCase().includes(term)) &&
      (!location || room.location === location) &&
      room.price <= Number(maxPrice),
    )
  }, [search, location, maxPrice])

  function submitRecord(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    if (activeForm === 'booking') {
      const booking = {
        id: editingRecord?.id ?? Date.now(),
        room: data.get('room'),
        checkIn: data.get('checkIn'),
        checkOut: data.get('checkOut'),
        bookedOn: editingRecord?.bookedOn ?? today,
      }
      setBookings((current) => editingRecord
        ? current.map((item) => item.id === editingRecord.id ? booking : item)
        : [booking, ...current])
    }

    if (activeForm === 'payment') {
      const payment = {
        id: editingRecord?.id ?? Date.now(),
        amount: Number(data.get('amount')),
        date: editingRecord?.date ?? today,
      }
      setPayments((current) => editingRecord
        ? current.map((item) => item.id === editingRecord.id ? payment : item)
        : [payment, ...current])
    }

    if (activeForm === 'complaint') {
      const complaint = {
        id: editingRecord?.id ?? Date.now(),
        subject: data.get('subject'),
        description: data.get('description'),
        date: editingRecord?.date ?? today,
      }
      setComplaints((current) => editingRecord
        ? current.map((item) => item.id === editingRecord.id ? complaint : item)
        : [complaint, ...current])
    }

    setActiveForm(null)
    setEditingRecord(null)
  }

  function openCreate(form) {
    setEditingRecord(null)
    setActiveForm(form)
  }

  function openEdit(form, record) {
    setEditingRecord(record)
    setActiveForm(form)
  }

  function closeForm() {
    setActiveForm(null)
    setEditingRecord(null)
  }

  function deleteRecord(type, id, label) {
    if (!window.confirm(`Delete this ${label}?`)) return

    if (type === 'booking') setBookings((current) => current.filter((item) => item.id !== id))
    if (type === 'payment') setPayments((current) => current.filter((item) => item.id !== id))
    if (type === 'complaint') setComplaints((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="dashboard">
      <aside>
        <div className="brand"><div className="brand-icon">CS</div><span>CampusStay</span></div>
        <nav>
          <a className="active" href="#dashboard"><span>Dashboard</span></a>
          <a href="#rooms"><span>Available rooms</span></a>
          <a href="#rooms"><span>Post a room</span></a>
          <a href="#payments"><span>Payments</span></a>
          <a href="#complaints"><span>Complaints</span></a>
        </nav>
      </aside>

      <main id="dashboard">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Find or manage rooms near campus</p>
          </div>
          <div className="header-actions">
            <button type="button" onClick={() => openCreate('complaint')}>Complaint</button>
            <button type="button" onClick={() => openCreate('payment')}>Payment</button>
            <button className="primary" type="button" onClick={() => openCreate('booking')}>+ Book room</button>
          </div>
        </header>

        <section className="stats">
          <article className="stat"><div className="stat-icon blue">R</div><div><p>Available rooms</p><strong>{rooms.length}</strong></div></article>
          <article className="stat"><div className="stat-icon green">B</div><div><p>Student bookings</p><strong>{bookings.length}</strong></div></article>
          <article className="stat"><div className="stat-icon orange">P</div><div><p>Payments</p><strong>{payments.length}</strong></div></article>
          <article className="stat"><div className="stat-icon red">C</div><div><p>Complaints</p><strong>{complaints.length}</strong></div></article>
        </section>

        <section className="panel" id="rooms">
          <div className="panel-header"><h2>Available rooms</h2></div>
          <div className="filters">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search room or location"
            />
            <select value={location} onChange={(event) => setLocation(event.target.value)}>
              <option value="">All locations</option>
              <option>Southlands</option>
              <option>Westlands</option>
              <option>Greenview</option>
              <option>University Estate</option>
            </select>
            <select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}>
              <option value="10000">Up to KES 10,000</option>
              <option value="8000">Up to KES 8,000</option>
              <option value="6000">Up to KES 6,000</option>
              <option value="4000">Up to KES 4,000</option>
            </select>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Room</th><th>Location</th><th>Type</th><th>Monthly rent</th></tr></thead>
              <tbody>
                {filteredRooms.map((room) => (
                  <tr key={room.id}>
                    <td>{room.title}</td>
                    <td>{room.location}</td>
                    <td>{room.type}</td>
                    <td>KES {room.price.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredRooms.length === 0 && <p className="empty">No rooms match your filters.</p>}
        </section>

        <section className="panel" id="bookings">
          <div className="panel-header">
            <h2>My Room Bookings</h2>
            <button type="button" className="panel-action" onClick={() => openCreate('booking')}>Book a room</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Room</th><th>Check-in</th><th>Check-out</th><th>Booked on</th><th>Actions</th></tr></thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.room}</td><td>{booking.checkIn}</td><td>{booking.checkOut}</td><td>{booking.bookedOn}</td>
                    <td>
                      <div className="row-actions">
                        <button type="button" className="edit-button" onClick={() => openEdit('booking', booking)}>Edit</button>
                        <button type="button" className="delete-button" onClick={() => deleteRecord('booking', booking.id, 'booking')}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && <tr><td colSpan="5" className="empty">No room bookings submitted.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel" id="payments">
          <div className="panel-header">
            <h2>Payments</h2>
            <button type="button" className="panel-action" onClick={() => openCreate('payment')}>Record payment</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Amount</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td>KES {payment.amount.toLocaleString()}</td>
                    <td>{payment.date}</td>
                    <td>
                      <div className="row-actions">
                        <button type="button" className="edit-button" onClick={() => openEdit('payment', payment)}>Edit</button>
                        <button type="button" className="delete-button" onClick={() => deleteRecord('payment', payment.id, 'payment')}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {payments.length === 0 && <tr><td colSpan="3" className="empty">No payments recorded.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel" id="complaints">
          <div className="panel-header">
            <h2>My Complaints</h2>
            <button type="button" className="panel-action" onClick={() => openCreate('complaint')}>Submit complaint</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Subject</th><th>Description</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint.id}>
                    <td>{complaint.subject}</td><td>{complaint.description}</td><td>{complaint.date}</td>
                    <td>
                      <div className="row-actions">
                        <button type="button" className="edit-button" onClick={() => openEdit('complaint', complaint)}>Edit</button>
                        <button type="button" className="delete-button" onClick={() => deleteRecord('complaint', complaint.id, 'complaint')}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {complaints.length === 0 && <tr><td colSpan="4" className="empty">No complaints submitted.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {activeForm && (
        <div className="overlay" onMouseDown={closeForm}>
          <form onSubmit={submitRecord} onMouseDown={(event) => event.stopPropagation()}>
            <h2>
              {activeForm === 'booking' && (editingRecord ? 'Edit booking' : 'Book a room')}
              {activeForm === 'payment' && (editingRecord ? 'Edit payment' : 'Record payment')}
              {activeForm === 'complaint' && (editingRecord ? 'Edit complaint' : 'Submit complaint')}
            </h2>
            {activeForm === 'booking' && (
              <>
                <label>Room<input name="room" required defaultValue={editingRecord?.room ?? ''} placeholder="Room name or number" /></label>
                <label>Check-in date<input name="checkIn" type="date" required defaultValue={editingRecord?.checkIn ?? ''} /></label>
                <label>Check-out date<input name="checkOut" type="date" required defaultValue={editingRecord?.checkOut ?? ''} /></label>
              </>
            )}
            {activeForm === 'payment' && (
              <label>Amount (KES)<input name="amount" type="number" min="1" required defaultValue={editingRecord?.amount ?? ''} /></label>
            )}
            {activeForm === 'complaint' && (
              <>
                <label>Subject<input name="subject" required defaultValue={editingRecord?.subject ?? ''} placeholder="Complaint subject" /></label>
                <label>Description<textarea name="description" required defaultValue={editingRecord?.description ?? ''} placeholder="Describe the problem" /></label>
              </>
            )}
            <div className="form-actions">
              <button type="button" onClick={closeForm}>Cancel</button>
              <button className="primary" type="submit">{editingRecord ? 'Update' : 'Submit'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
