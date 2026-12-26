import OrangeFrame from "./OrangeFrame";

/** Section title. The word written in [brackets] in the copy gets the frame. */
export default function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const [before, framed, after] = title.split(/\[(.+?)\]/);

  return (
    <div className="mb-10 text-center sm:mb-12">
      <h2 className="text-[clamp(2rem,10.5vw,2.5rem)] leading-[1.35] font-bold tracking-tight text-text sm:text-6xl sm:leading-[1.25]">
        {before}
        {framed && (
          <OrangeFrame className="ml-[0.06em] px-[0.3em] pb-[0.04em] leading-[1.15]">
            {framed}
          </OrangeFrame>
        )}
        {after}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted/85 sm:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
