type CardProps = {
  title: string;
  description: string;
};

function Card({ title, description }: CardProps) {
  return (
    <div className="bg-slate-800 rounded-2xl p-8 hover:bg-slate-700 transition duration-300">
      <h3 className="text-white text-2xl font-semibold mb-4">{title}</h3>

      <p className="text-slate-400">{description}</p>
    </div>
  );
}

export default Card;
