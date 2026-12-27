import { Card, CardContent } from "@/shadcn/components/ui/card";
import ExchangesSidebarCard from "@/src/components/molecules/cards/exchanges-sidebar-card";
import { ExchangeHub } from "@/src/types/global-type";
import { Dispatch, SetStateAction } from "react";

interface ExchangesHubSidebarProps {
  isLoading: boolean;

  filteredExchanges: ExchangeHub[];
  selectedExchange: ExchangeHub | null;
  setSelectedExchange: Dispatch<SetStateAction<ExchangeHub | null>>;
}

const ExchangesHubSidebar = ({
  isLoading,
  filteredExchanges,
  selectedExchange,
  setSelectedExchange,
}: ExchangesHubSidebarProps) => {
  return (
    <div className="max-h-[480px] space-y-2 overflow-y-auto pr-1">
      {isLoading ? (
        <Card>
          <CardContent className="p-6 text-center text-sm text-muted-foreground">
            Loading exchanges...
          </CardContent>
        </Card>
      ) : filteredExchanges.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center text-sm text-muted-foreground">
            No exchanges match your selected filters.
          </CardContent>
        </Card>
      ) : (
        filteredExchanges.map((item: ExchangeHub) => {
          const isSelected = selectedExchange?.id === item.id;

          return (
            <ExchangesSidebarCard
              key={item.id}
              item={item}
              isSelected={isSelected}
              setSelectedExchange={setSelectedExchange}
            />
          );
        })
      )}
    </div>
  );
};

export default ExchangesHubSidebar;
