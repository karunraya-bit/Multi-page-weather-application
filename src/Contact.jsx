
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {

    event.preventDefault();

    setSubmitted(true);

    event.currentTarget.reset();

  }

  return (

    <section className="content-card">

      <h1>Contact Us</h1>

      <p>
        Complete the form below to provide your
        name, email address and message.
      </p>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <div className="form-field">

          <label htmlFor="contact-name">
            Name
          </label>

          <input
            type="text"
            id="contact-name"
            name="name"
            autoComplete="name"
            required
          />

        </div>

        <div className="form-field">

          <label htmlFor="contact-email">
            Email
          </label>

          <input
            type="email"
            id="contact-email"
            name="email"
            autoComplete="email"
            required
          />

        </div>

        <div className="form-field">

          <label htmlFor="contact-message">
            Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows="6"
            required
          />

        </div>

        <button
          type="submit"
          className="primary-button"
        >
          Submit Message
        </button>

        {submitted && (

          <p className="success-message" role="status">
            Your form was submitted successfully
            for this demonstration.
            No message was sent to a server.
          </p>

        )}

      </form>

    </section>

  );

}

export default Contact;
