interface TitleProps {
  headTitle: string;
  paragraph?: string;
  headTitleSize?: string;
  paragraphSize?: string;
}

const TitleComponent = ({
  headTitle,
  paragraph,
  headTitleSize = "text-title",
  paragraphSize = "text-subtitle",
}: TitleProps) => {
  return (
    <div>
      <p
        className={`lg:mb-4 mb-4 lg:font-semibold tracking-tight ${headTitleSize}`}
      >
        {headTitle}
      </p>
      <p className={paragraphSize}>{paragraph}</p>
    </div>
  );
};

export default TitleComponent;
