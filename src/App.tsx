import { Card } from './components/Cards/Card';
import style from './components/Cards/Card.module.scss'


function App() {

 const cardsData = [
    {
      title: "Card 1",
      textContent: "Kunst i parkeringskælder",
      image: "src/assets/Spray-dude-AKKC.jpg",
      footerContent: "Photo by Kari",
    },
    {
      title: "Card 2",
      textContent: "Kunst på pause i skaterpark",
      image: "src/assets/Kunst-pause-Karolinelund.jpg",
      footerContent: "Photo by Kari",
    },
    {
      title: "Card 3",
      textContent: "Karolinelund",
      image: "src/assets/Pace-Karolinelund.jpg",
      footerContent: "Photo by Kari",
    },
    {
      title: "Card 4",
      textContent: "Street Art",
      image: "src/assets/Orksatme-AKKC.jpg",
      footerContent: "Photo by Kari",
    },
    {
      title: "Card 5",
      textContent: "Nude Street Art",
      image: "src/assets/nude-karolinelund.jpg",
      footerContent: "Photo by Kari",
    },
  ];

     return (
    <div className={style.cardGrid}>
      {cardsData.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          textContent={card.textContent}
          image={card.image}
          footerContent={card.footerContent}
        />
      ))}
    </div>
  );
}

export default App