export const komponenty = {
  button: {
    kod: `
<button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl transition">
  Kliknij mnie
</button>
    `,

    preview: (
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl transition">
        Kliknij mnie
      </button>
    ),
  },

  card: {
    kod: `
<div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm">
  <h2 className="text-2xl font-bold mb-2">
    Card title
  </h2>

  <p className="text-zinc-600">
    Opis komponentu
  </p>
</div>
    `,

    preview: (
      <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm text-black">
        <h2 className="text-2xl font-bold mb-2">
          Card title
        </h2>

        <p className="text-zinc-600">
          Opis komponentu
        </p>
      </div>
    ),
  },

  navbar: {
    kod: `
<nav className="bg-zinc-900 text-white p-5 flex justify-between rounded-xl">
  <h1 className="font-bold">Logo</h1>

  <div className="flex gap-4">
    <a href="#">Home</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
  </div>
</nav>
    `,

    preview: (
      <nav className="bg-zinc-900 text-white p-5 flex justify-between rounded-xl w-full">
        <h1 className="font-bold">Logo</h1>

        <div className="flex gap-4">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>
    ),
  },

  hero: {
    kod: `
<section className="text-center py-20">
  <h1 className="text-6xl font-bold mb-6">
    Modern Website
  </h1>

  <p className="text-zinc-400 mb-8">
    Build amazing frontend apps.
  </p>

  <button className="bg-blue-500 text-white px-6 py-3 rounded-xl">
    Get Started
  </button>
</section>
    `,

    preview: (
      <section className="text-center py-20">
        <h1 className="text-6xl font-bold mb-6">
          Modern Website
        </h1>

        <p className="text-zinc-400 mb-8">
          Build amazing frontend apps.
        </p>

        <button className="bg-blue-500 text-white px-6 py-3 rounded-xl">
          Get Started
        </button>
      </section>
    ),
  },

  login: {
    kod: `
<form className="bg-white p-8 rounded-2xl max-w-md">
  <input
    placeholder="Email"
    className="border p-3 rounded-xl w-full mb-4"
  />

  <input
    type="password"
    placeholder="Password"
    className="border p-3 rounded-xl w-full mb-4"
  />

  <button className="bg-blue-500 text-white px-6 py-3 rounded-xl w-full">
    Login
  </button>
</form>
    `,

    preview: (
      <form className="bg-white p-8 rounded-2xl max-w-md w-full">
        <input
          placeholder="Email"
          className="border p-3 rounded-xl w-full mb-4 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded-xl w-full mb-4 text-black"
        />

        <button className="bg-blue-500 text-white px-6 py-3 rounded-xl w-full">
          Login
        </button>
      </form>
    ),
  },

  pricing: {
    kod: `
<div className="bg-white rounded-2xl p-8 shadow-xl max-w-sm">
  <h2 className="text-3xl font-bold mb-4">
    Pro Plan
  </h2>

  <p className="text-5xl font-bold mb-6">
    $29
  </p>

  <button className="bg-black text-white px-6 py-3 rounded-xl w-full">
    Buy now
  </button>
</div>
    `,

    preview: (
      <div className="bg-white rounded-2xl p-8 shadow-xl max-w-sm text-black">
        <h2 className="text-3xl font-bold mb-4">
          Pro Plan
        </h2>

        <p className="text-5xl font-bold mb-6">
          $29
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-xl w-full">
          Buy now
        </button>
      </div>
    ),
  },
}