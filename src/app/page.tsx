export default function Home() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-4xl font-bold">Areej Fatima</h1>

      {/* About */}
      <section className="mt-10">
        <h2 className="text-2xl">About</h2>
        <p className="text-gray-600">
          Passionate web developer.
        </p>
        <img src="/image1.jpg" className="mx-auto mt-4 w-40 rounded-full" />
      </section>

      {/* Contact */}
      <section className="mt-10">
        <h2 className="text-2xl">Contact</h2>
        <p>af172256@gmail.com</p>
        <img src="/image2.jpg" className="mx-auto mt-4 w-40 rounded-full" />
      </section>
    </main>
  );
}