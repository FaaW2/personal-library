import './App.css'

const appTitle: string = 'Личная библиотека'

export default function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>{appTitle}</h1>
        <p>Ваши книги, статусы чтения и заметки в одном месте.</p>
      </header>

      <section className="shelf" aria-labelledby="items-title">
        <h2 id="items-title">Мои книги</h2>
        <p>Здесь появится список ваших книг.</p>
      </section>
    </main>
  )
}
