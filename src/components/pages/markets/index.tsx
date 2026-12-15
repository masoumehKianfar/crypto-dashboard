"use client";

import TitleComponent from "../../molecules/header-title";
import MarketsTableComponent from "../../organisms/markets-table";

const MarketsComponent = () => {
  return (
    <div>
      <div className="ml-4 my-6">
        <TitleComponent
          headTitle={"Markets"}
          headTitleSize={`text-title lg:text-h3`}
        />
      </div>

      <div className=" border border-light-primary-light rounded-lg p-4 dark:bg-dark-gray-dark">
        <MarketsTableComponent />
      </div>
    </div>
  );
};

export default MarketsComponent;
