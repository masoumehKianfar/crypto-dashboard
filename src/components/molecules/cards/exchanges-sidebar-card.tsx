import { Dispatch, SetStateAction } from "react";
import { Card, CardContent } from "@/shadcn/components/ui/card";
import { ExchangeHub } from "@/src/types/global-type";

interface ExchangesSidebarCardPrors {
  item: ExchangeHub;
  isSelected: boolean;
  setSelectedExchange: Dispatch<SetStateAction<ExchangeHub | null>>;
}

const ExchangesSidebarCard = ({
  item,
  isSelected,
  setSelectedExchange,
}: ExchangesSidebarCardPrors) => {
  return (
    <Card
      onClick={() => setSelectedExchange(item)}
      className={`cursor-pointer transition-colors ${
        isSelected ? "border-primary bg-primary/10" : "hover:bg-accent/50"
      }`}
    >
      <CardContent className="p-3.5">
        <div className="flex items-center justify-between">
          <span className="font-semibold">{item.branchName}</span>

          <span className="text-xs text-muted-foreground">{item.exchange}</span>
        </div>

        <p className="mt-1 text-xs font-medium text-primary">
          {item.city}, {item.country}
        </p>

        <p className="mt-1 text-xs text-muted-foreground">{item.address}</p>
      </CardContent>
    </Card>
  );
};

export default ExchangesSidebarCard;
