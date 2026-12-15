import { Button } from "@/shadcn/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shadcn/components/ui/card";
import { ExchangeHub } from "@/src/types/global-type";

interface MapActiveLocationDetailCardProps {
  activeDetail: ExchangeHub;
  selectedExchange: ExchangeHub | null;
  onSelectExchange: (exchange: ExchangeHub | null) => void;
}

const MapActiveLocationDetailCard = ({
  activeDetail,
  selectedExchange,
  onSelectExchange,
}: MapActiveLocationDetailCardProps) => {
  return (
    <Card className="border bg-background/95 shadow-lg backdrop-blur-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 p-3.5 pb-2">
        <div>
          <CardTitle className="text-sm font-semibold">
            {activeDetail.branchName}
          </CardTitle>

          <p className="mt-0.5 text-xs font-medium text-primary">
            {activeDetail.city}, {activeDetail.country}
          </p>
        </div>

        {selectedExchange && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs"
            onClick={() => onSelectExchange(null)}
          >
            Close
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-2 p-3.5 pt-1 text-xs">
        <p className="text-muted-foreground">{activeDetail.address}</p>

        <div className="flex items-center justify-between pt-1">
          <span className="text-muted-foreground">
            {activeDetail.exchange} · Est. {activeDetail.founded}
          </span>

          <a
            href={activeDetail.website}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary underline underline-offset-4"
          >
            Website
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default MapActiveLocationDetailCard;
