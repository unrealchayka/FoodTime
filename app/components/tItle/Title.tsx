import UnderLine from "../underLine/UnderLine";

interface Props {
  title: string;
  className?: string;
}

export default function Title({ title, className = "" }: Props) {
  return (
    <div className={`font-bold text-(--text) ${className}`}>
      <p className="mb-5">{title}</p>
      <UnderLine />
    </div>
  );
}
