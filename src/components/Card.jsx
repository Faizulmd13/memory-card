import { CARD_BACK } from '../resonatorsData';

const Card = ({ resonator, onClick, isFlipped }) => {
  return (
    <div 
      className={`card-container ${isFlipped ? 'flipped' : ''}`} 
      onClick={() => !isFlipped && onClick(resonator)}
    >
      <div className="card-inner">
        {/* Front: The Resonator */}
        <div className="card-front">
          <img src={resonator.src} alt={resonator.name} />
        </div>

        {/* Back: Abby */}
        <div className="card-back">
          <img src={CARD_BACK} alt="Card Back" />
        </div>
      </div>
    </div>
  );
};

export default Card;