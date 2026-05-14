import React, { useState } from "react";

export function CreateProposal({ onCreate }) {
  const [form, setForm] = useState({
    title: "",
    summary: "",
    proposer: "",
    deadline: ""
  });

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onCreate(form);
  }

  return (
    <section className="page create-page">
      <div className="create-layout">
        <aside className="create-aside">
          <div className="page-heading">
            <p>Create proposal</p>
            <h1>Draft a proposal for an on-chain vote</h1>
          </div>
          <div className="draft-checklist">
            <span>Required fields</span>
            <strong>{Object.values(form).filter(Boolean).length}/4</strong>
          </div>
        </aside>

        <form className="proposal-form" onSubmit={submit}>
          <label>
            <span>Title</span>
            <input name="title" value={form.title} onChange={updateField} minLength="3" required />
          </label>
          <label>
            <span>Summary</span>
            <textarea
              name="summary"
              value={form.summary}
              onChange={updateField}
              minLength="10"
              required
            />
          </label>
          <div className="form-row">
            <label>
              <span>Proposer</span>
              <input
                name="proposer"
                value={form.proposer}
                onChange={updateField}
                minLength="3"
                required
              />
            </label>
            <label>
              <span>Voting deadline</span>
              <input
                name="deadline"
                type="date"
                value={form.deadline}
                onChange={updateField}
                required
              />
            </label>
          </div>
          <button type="submit">Create proposal</button>
        </form>
      </div>
    </section>
  );
}
