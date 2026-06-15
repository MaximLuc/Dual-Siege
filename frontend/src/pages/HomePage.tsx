import { GameCard } from "../components/GameCard";
import { mockCards } from "../shared/data/mockCards";

export function HomePage() {
  return (
    <section className="home-page">
      <div className="home-copy">
        <p className="section-kicker">Первый MVP: коллекция и карточки</p>
        <h2>Добро пожаловать в Dual Siege</h2>
        <p>
          Собирайте 3D-карты с башнями, монстрами и предметами. Бой появится позже,
          а сейчас фокус на коллекции, магазине и профиле игрока.
        </p>
      </div>

      <div className="cards-row">
        {mockCards.map((card) => (
          <GameCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
