import './App.css'

function HelloPlayer({ name }) {
  return <p style={{ fontSize: '1.1rem', margin: '6px 0' }}>Привіт, {name}! 👋</p>
}

function GameCard({ title, genre, rating, isPopular }) {
  return (
    <div className="card">
      <h3 style={{ marginBottom: '6px' }}>{title}</h3>
      <p>Жанр: {genre}</p>
      <p>Рейтинг: {rating}/10</p>
      {isPopular && <span className="badge">🔥 Хіт!</span>}
    </div>
  )
}

function InfoBox({ title, children }) {
  return (
    <div className="infobox">
      <h3>{title}</h3>
      <div className="content">{children}</div>
    </div>
  )
}

function HeroCard({ name, power, level = 1, skills = [], isLegendary = false }) {
  return (
    <div className={`hero-card ${isLegendary ? 'legendary' : ''}`}>
      {isLegendary && <span className="legend-badge">⭐ Легендарний</span>}
      <h3>{name}</h3>
      <p><strong>Сила:</strong> {power}</p>
      <p><strong>Рівень:</strong> {level}</p>
      <h4 style={{ marginTop: '10px' }}>Навички:</h4>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  return (
    <div className="container">
      <h1>🎮 React: Компоненти та Props</h1>
      <section>
        <h2>📝 Завдання 1 — Привітання</h2>
        <HelloPlayer name="Олексій" />
        <HelloPlayer name="Марія" />
        <HelloPlayer name="Денис" />
      </section>

      <section>
        <h2>📝 Завдання 2 — Картки ігор</h2>
        <GameCard title="Cyberpunk 2077" genre="Action RPG" rating={8} isPopular={true} />
        <GameCard title="Stardew Valley" genre="Simulation" rating={9} isPopular={false} />
        <GameCard title="Elden Ring" genre="Souls-like" rating={10} isPopular={true} />
      </section>

      <section>
        <h2>📝 Завдання 3 — Обгортка InfoBox</h2>
        <InfoBox title="Про проєкт">
          <p>Це приклад компонента-обгортки, який приймає `children`.</p>
          <button>Детальніше</button>
        </InfoBox>
        <InfoBox title="Корисні ресурси">
          <ul>
            <li>React Official Docs</li>
            <li>Vite Documentation</li>
          </ul>
        </InfoBox>
      </section>

      <section>
         <h2>⭐ Картки героїв</h2>
        <div className="heroes-grid">
          
          <HeroCard 
            name="Гомер Сімпсон" 
            power="Невразливість до отрути" 
            level={99} 
            skills={["Їжа пончиків", "Робота на АЕС", "Храпіння"]} 
            isLegendary={true} 
          />

          <HeroCard 
            name="Барт Сімпсон" 
            power="Скейтборд та рогатка" 
            level={10} 
            skills={["Пранки", "Малювання графіті", "Ай карамба!"]} 
          />

          <HeroCard 
            name="Ліса Сімпсон" 
            power="Саксофон та логіка" 
            skills={["Джаз", "Шахи", "Захист тварин"]} 
          />
          <HeroCard 
            name="Чарльз Монтгомері Бернс" 
            power="Старість та багатство" 
            level={50} 
            skills={["Блокування сонця", "Спускати собак", "Забувати імена"]} 
            isLegendary={true} 
          />

        </div>
      </section>
    </div>
  )
}
