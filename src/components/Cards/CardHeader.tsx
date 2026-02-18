import style from './Card.module.scss'

interface CardHeaderProps {
  text: string;
}

export function CardHeader({ text }: CardHeaderProps) {
  return (
    <div className={style.cardHeader}>
      <h2>{text}</h2>
    </div>
  );
}