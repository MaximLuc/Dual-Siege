type GameCardProps = {
  card:{
    name:string
    type:string
    rarity:string
    power: number
  }
}

export function GameCard({card}:GameCardProps){
  return (
    <article className={`game-card game-card--${card.rarity}`}>
      <div className="game-card__power">{card.power}</div>
      <div className="game-card__art"/>
      <h3>{card.name}</h3>
      <p>{card.type}</p>
    </article>
  )
}