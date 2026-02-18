import style from './Card.module.scss'

interface CardBodyProps {
  content: string;
}

export function CardBody({ content }: CardBodyProps) {
  return (
    <div className={style.cardBody}>
      <p>{content}</p>
    </div>
  );
}