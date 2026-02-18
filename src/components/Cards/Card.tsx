import style from './Card.module.scss';
import { CardHeader } from "./CardHeader";
import { CardBody } from "./CardBody";
import { CardFooter } from "./CardFooter";

interface CardProps {
  title: string;
  textContent: string;
  image: string;
  footerContent: string;
}

export function Card({ title, textContent, image, footerContent }: CardProps) {
  return <div className={style.card}>
    <CardHeader text={title} />
    <CardBody content={textContent} />
    {image && <img src={image} alt={title} className={style.cardImage}/>}
    <CardFooter content={footerContent} />
  </div>;
}