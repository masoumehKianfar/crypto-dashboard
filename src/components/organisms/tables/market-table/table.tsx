"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shadcn/components/ui/table";

import ResponsiveContainerchartComponent from "@/src/components/molecules/charts/responsive-container-chart";
import { CoinMarket } from "@/src/types/global-type";
import { compactUsdFormat } from "@/src/utils/compact-usd-format";
import { isPositiveChange } from "@/src/utils/is-positive-change";
import { usdFormats } from "@/src/utils/usd-formats";
import { tableHeader } from "./header-data";
import PaginationComponent from "@/src/components/molecules/pagination";
import { useState } from "react";
import stringSlicer from "@/src/utils/string-slicer";
import { useRouter } from "next/navigation";
import { Avatar, AvatarImage } from "@/shadcn/components/ui/avatar";

interface TableMarketComponentProps {
  coins: CoinMarket[];
  showPagination?: boolean;
}

const TableMarketComponent = ({
  coins,
  showPagination = true,
}: TableMarketComponentProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const totalItems = coins?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;

  const displayedCoins = showPagination
    ? (coins?.slice(startIndex, startIndex + pageSize) ?? [])
    : (coins ?? []);

  const router = useRouter();

  return (
    <div>
      <div className="mb-2">
        <Table>
          <TableHeader>
            <TableRow>
              {tableHeader.map((header, index) => (
                <TableHead className="text-left" key={index}>
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {displayedCoins?.map((item: CoinMarket) => (
              <TableRow
                key={item.id}
                className="cursor-pointer"
                onClick={() => router.push(`/markets/market?id=${item.id}`)}
              >
                <TableCell>{item?.market_cap_rank}</TableCell>

                <TableCell>
                  <div className="flex justify-start items-center">
                    <Avatar className="w-8 h-8 mr-2">
                      <AvatarImage src={item?.image} alt={item?.image} />
                    </Avatar>

                    <div className="flex flex-col justify-start items-start">
                      <p className="text-lg font-semibold" title={item?.name}>
                        {stringSlicer({ text: item?.name, slice: 20 })}
                      </p>

                      <p className="text-xs dark:text-dark-gray-light text-light-primary-dark">
                        {item?.symbol.toUpperCase()}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  {usdFormats({ price: item?.current_price })}
                </TableCell>

                <TableCell>
                  <span
                    className={`rounded-full px-2 py-1 inline-block w-16 text-center text-xs
                      ${
                        isPositiveChange({
                          value: item?.price_change_percentage_24h,
                        })
                          ? "dark:bg-dark-success-light/20 dark:text-dark-success-light bg-light-success-light/20 text-light-success-light"
                          : "dark:bg-dark-error-light/20 dark:bg-dark-error-light bg-light-error-light/20 text-light-error-light"
                      }`}
                  >
                    {compactUsdFormat({
                      value: item?.price_change_percentage_24h,
                    })}
                  </span>
                </TableCell>

                <TableCell>
                  {compactUsdFormat({
                    value: item?.market_cap,
                  })}
                </TableCell>

                <TableCell>{item?.total_volume}</TableCell>

                <TableCell>
                  <ResponsiveContainerchartComponent
                    data={item?.sparkline_in_7d?.price ?? []}
                    positive={isPositiveChange({
                      value: item?.price_change_percentage_24h,
                    })}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {showPagination && (
        <div className="py-2 border-t border-light-primary-light">
          <PaginationComponent
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
          />
        </div>
      )}
    </div>
  );
};

export default TableMarketComponent;
