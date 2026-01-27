export default function Contact() {
  return (
    <section>
      <h1>Contact</h1>

      <form>
        <div>
          <label htmlFor="name">Nom</label>
          <input type="text" id="name" name="name" />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" />
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message"></textarea>
        </div>

        <button type="submit">Envoyer</button>
      </form>
    </section>
  );
}
