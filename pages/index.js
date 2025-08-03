
export default function Home() {
  return (
    <main className="max-w-3xl mx-auto mt-10 p-6 space-y-6">
      <h1 className="text-2xl font-bold">Sales Entry Form (v3)</h1>
      <form action="https://formspree.io/f/moqgqzya" method="POST" className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Last Name</span>
          <input type="text" name="lastName" className="mt-1 block w-full border px-3 py-2 rounded" required />
        </label>
        <label className="block">
          <span className="text-sm font-medium">First Name</span>
          <input type="text" name="firstName" className="mt-1 block w-full border px-3 py-2 rounded" required />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Email</span>
          <input type="email" name="email" className="mt-1 block w-full border px-3 py-2 rounded" required />
        </label>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </main>
  );
}
