import CardsComponent from "../../organisms/info-card";
import TitleComponent from "../../molecules/header-title";
import TrendingCoinsComponent from "../../organisms/trending-coins";
import MarketsTableComponent from "../../organisms/markets-table";

const OverviewComponent = () => {
  return (
    <div className="flex flex-col justify-start items-start h-full">
      <div className="my-6 mx-2">
        <TitleComponent
          headTitle={
            "A professional crypto desk without writing a custom backend."
          }
          headTitleSize={`text-h3 lg:text-h1`}
        />
      </div>

      <div className="w-full mt-4 mb-6 lg:mb-10">
        <CardsComponent />
      </div>

      <div className="flex w-full lg:flex-row flex-col ">
        <div className="w-full lg:mr-4 lg:border border-light-primary-light rounded-lg lg:dark:bg-dark-gray-dark overflow-auto">
          <p className="mb-6 text-light-primary-dark dark:text-dark-gray-lighter text-title p-2 lg:p-4 lg:mb-0">
            Top markets
          </p>

          <MarketsTableComponent />
        </div>

        <div className="lg:w-[320px] lg:shrink-0 lg:relative w-full lg:mt-0">
          <TrendingCoinsComponent />
        </div>
      </div>
    </div>
  );
};

export default OverviewComponent;
