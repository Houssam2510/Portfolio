import Kinetic from "@/components/Kinetic";

export default function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="section-head">
      <h2>
        <Kinetic text={title} />
      </h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
