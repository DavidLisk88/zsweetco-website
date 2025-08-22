export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-blush py-20 text-center">
        <h1 className="text-5xl font-bold text-chocolate">ZSweetCo</h1>
        <p className="mt-4 text-lg text-chocolate">Custom Cakes & Baking Services</p>
      </section>

      {/* Menu Section */}
      <section className="bg-offwhite py-16 px-8">
        <h2 className="text-3xl font-semibold text-chocolate text-center mb-8">Our Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-cream rounded-2xl shadow p-6">
            <h3 className="text-xl font-bold text-chocolate">Chocolate Cake</h3>
            <p className="text-sm text-chocolate">Rich and moist layered chocolate cake.</p>
            <button className="mt-4 bg-chocolate text-offwhite px-4 py-2 rounded-lg">Reserve</button>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="bg-cream py-12 px-8 text-center">
        <h2 className="text-2xl font-bold text-chocolate mb-4">Policies</h2>
        <p className="max-w-2xl mx-auto text-chocolate">
          Orders must be placed at least 7 days in advance. Deposits are required at checkout.
          Pickup or delivery available. Final payment handled separately.
        </p>
      </section>

      {/* Contact */}
      <section className="bg-blush py-12 px-8 text-center">
        <h2 className="text-2xl font-bold text-chocolate mb-4">Contact Us</h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 border rounded bg-offwhite"/>
          <input type="email" placeholder="Your Email" className="w-full p-3 border rounded bg-offwhite"/>
          <textarea placeholder="Your Message" className="w-full p-3 border rounded h-32 bg-offwhite"/>
          <button type="submit" className="bg-chocolate text-offwhite px-6 py-2 rounded-lg">Send</button>
        </form>
      </section>
    </main>
  );
}
