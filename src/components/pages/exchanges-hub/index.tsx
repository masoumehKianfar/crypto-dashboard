import TitleComponent from "../../molecules/header-title";
import ExchangesExplorer from "../../organisms/ExchangesExplorer";
import "leaflet/dist/leaflet.css";

const ExchangesHubComponent = () => {
  return (
    <div className="space-y-6">
      <div className="mt-6">
        <TitleComponent
          headTitle="Global Exchange Hubs"
          headTitleSize="text-h3"
        />
      </div>

      <ExchangesExplorer />
    </div>
  );
};

export default ExchangesHubComponent;
