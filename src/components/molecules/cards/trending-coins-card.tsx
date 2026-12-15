import { useRouter } from "next/navigation";
import { Avatar, AvatarImage } from "@/shadcn/components/ui/avatar";
import { Card, CardContent } from "@/shadcn/components/ui/card";
import { TrendingCoin } from "@/src/types/global-type";

interface TrendingCoinsCard {
  coin: TrendingCoin;
}

const TrendingCoinsCard = ({ coin }: TrendingCoinsCard) => {
  const router = useRouter();

  return (
    <Card
      onClick={() =>
        router.push(`/markets/coin-detail?id=${coin?.item?.coin_id}`)
      }
      className=" dark:shadow-none lg:cursor-pointer mt-4 lg:mt-6 dark:bg-dark-gray-dark lg:border-none lg:dark:hover:bg-dark-primary-light/80 hover:bg-light-gray-darker/50"
    >
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center justify-center">
          {coin?.item?.large ? (
            <Avatar className="h-7 w-7 rounded-full mr-4 ">
              <AvatarImage src={coin?.item?.large} alt={coin?.item?.large} />
            </Avatar>
          ) : (
            <div className="w-7 h-7 rounded-full mr-4 bg-slate-50 border border-dark-primary-light"></div>
          )}

          <div>
            <p className="text-label font-semibold">{coin?.item?.name}</p>

            <p className="text-caption  dark:text-dark-gray-light">
              {coin?.item?.symbol}
            </p>
          </div>
        </div>

        <div>
          <p className="text-caption dark:text-dark-gray-light">
            #{coin?.item?.market_cap_rank}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrendingCoinsCard;
