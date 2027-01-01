"use client"; // This page uses state and localStorage, so it runs in the browser.

import { useEffect, useRef, useState } from "react";

// The name used to save our leads in localStorage.
const STORAGE_KEY = "gym-leads";

const STATUSES = ["New", "Contacted", "Won", "Lost"];

// What the form looks like when it is empty.
const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  status: "New",
  followUpDate: "",
};

// Get today's date in the user's local time as YYYY-MM-DD text.
function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // January is 0
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// A lead is overdue if we still need to follow up and the date has passed.
function isOverdue(lead) {
  const needsFollowUp = lead.status === "New" || lead.status === "Contacted";
  if (!needsFollowUp || !lead.followUpDate) {
    return false;
  }
  // YYYY-MM-DD text sorts in date order, so we can compare it with <
  return lead.followUpDate < getToday();
}

export default function Home() {
  const [leads, setLeads] = useState([]);
  const [loaded, setLoaded] = useState(false); // true after localStorage is read
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null); // null means "adding"
  const [errors, setErrors] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const nameInput = useRef(null);

  // Load saved leads once, after the page opens.
  // The server has no localStorage, so reading it here avoids a hydration error.
  useEffect(() => {
    let savedLeads = [];
    try {
      savedLeads = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      // The saved text could not be read, so start with an empty list.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs only once
    setLeads(savedLeads);
    setLoaded(true);
  }, []);

  // Update one form field when the user types.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  // Empty the form and go back to "add" mode.
  function resetForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors([]);
  }

  // Put a lead into the form so it can be changed.
  function handleEdit(lead) {
    setForm({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      status: lead.status,
      followUpDate: lead.followUpDate,
    });
    setEditingId(lead.id);
    setErrors([]);
    nameInput.current.focus(); // also scrolls up to the form
  }

  // Runs for both "Add lead" and "Update".
  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    // 1. Remove extra spaces from the start and end.
    const cleanForm = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    // 2. Check the inputs.
    const newErrors = [];
    if (!cleanForm.name) {
      newErrors.push("Please enter a name.");
    }
    if (!cleanForm.email && !cleanForm.phone) {
      newErrors.push("Please enter an email or a phone number.");
    }
    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    // 3. Make the new list: change the same lead, or add a new one.
    let newLeads;
    if (editingId) {
      newLeads = leads.map((lead) =>
        lead.id === editingId ? { ...cleanForm, id: editingId } : lead
      );
    } else {
      const newLead = { ...cleanForm, id: String(Date.now()) };
      newLeads = [...leads, newLead];
    }

    // 4. Save. We only save here, so an empty list never replaces saved leads
    //    when the page first loads.
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newLeads));
    } catch {
      setErrors(["Could not save. Your browser storage is full or blocked."]);
      return;
    }
    setLeads(newLeads);
    resetForm();
  }

  // Pick the leads to show. A lead must match both the search and the status.
  // The full list in "leads" is not changed.
  const searchText = search.trim().toLowerCase();
  const visibleLeads = leads.filter((lead) => {
    const matchesName = lead.name.toLowerCase().includes(searchText);
    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;
    return matchesName && matchesStatus;
  });

  // Count overdue leads in the full list, even if some are hidden by a filter.
  const overdueCount = leads.filter(isOverdue).length;

  return (
    <main className="page">
      <h1>Gym Lead Follow-Up Tracker</h1>

      <section className="card">
        <h2>{editingId ? "Edit lead" : "Add a lead"}</h2>

        {/* noValidate: we show our own error messages instead of the browser's */}
        <form onSubmit={handleSubmit} noValidate>
          {errors.length > 0 && (
            <ul className="errors" role="alert">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}

          <div className="fields">
            <label>
              Name (required)
              <input
                ref={nameInput}
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </label>

            <label>
              Phone
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </label>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>

            {/* A date input already gives us YYYY-MM-DD text */}
            <label>
              Follow-up date (optional)
              <input
                type="date"
                name="followUpDate"
                max="9999-12-31"
                value={form.followUpDate}
                onChange={handleChange}
              />
            </label>
          </div>

          <p className="hint">Enter an email, a phone number, or both.</p>

          <div className="buttons">
            <button type="submit">{editingId ? "Update" : "Add lead"}</button>
            {editingId && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Leads</h2>

        {!loaded && <p>Loading leads...</p>}
        {loaded && leads.length === 0 && <p>No leads yet</p>}

        {leads.length > 0 && (
          <div className="fields filters">
            <label>
              Search by name
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <label>
              Filter by status
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option>All</option>
                {STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        {leads.length > 0 && (
          <p className="overdue-total">Total overdue leads: {overdueCount}</p>
        )}

        {leads.length > 0 && visibleLeads.length === 0 && (
          <p>No leads found</p>
        )}

        {visibleLeads.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Follow-up date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* data-label is shown as the heading on phone screens */}
              {visibleLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className={isOverdue(lead) ? "overdue-row" : ""}
                >
                  <td data-label="Name">{lead.name}</td>
                  <td data-label="Email">{lead.email || "-"}</td>
                  <td data-label="Phone">{lead.phone || "-"}</td>
                  <td data-label="Status">
                    <span className={`status ${lead.status.toLowerCase()}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td data-label="Follow-up date">
                    <div className="date">
                      {lead.followUpDate || "-"}
                      {isOverdue(lead) && (
                        <span className="status overdue">Overdue</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="secondary"
                      aria-label={`Edit ${lead.name}`}
                      onClick={() => handleEdit(lead)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
