import style from './Card.module.scss'
interface CardFooterProps {
  content: string;
}

export function CardFooter({ content }: CardFooterProps) {
  return (
    <div className={style.cardFooter}>{content}</div>
  );
}