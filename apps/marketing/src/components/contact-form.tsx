'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, type FormEvent } from 'react';

export function ContactForm() {
  return (
    <Suspense fallback={<NoteForm hrms={false} />}>
      <NoteFormFromQuery />
    </Suspense>
  );
}

function NoteFormFromQuery() {
  const params = useSearchParams();
  return <NoteForm hrms={params.get('hrms') === '1'} />;
}

function NoteForm({ hrms }: { hrms: boolean }) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form action="/contact/" method="post" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" enterKeyHint="next" />
      </div>
      <div className="field">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          enterKeyHint="next"
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          inputMode="email"
        />
      </div>
      <div className="field">
        <label htmlFor="note">Note</label>
        <textarea id="note" name="note" rows={5} enterKeyHint="done" />
      </div>
      <div className="check">
        <input id="hrms" name="hrms" type="checkbox" value="1" defaultChecked={hrms} />
        <label htmlFor="hrms">Add HRMS ₹1,499 a month</label>
      </div>
      <button type="submit" disabled aria-describedby="note-status">
        Write to RxOrbit
      </button>
      <p id="note-status">The note is not open yet.</p>
    </form>
  );
}
