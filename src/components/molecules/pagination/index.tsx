"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shadcn/components/ui/pagination";
import SelectComponent from "../../atoms/select";
import { selectOptions } from "./data";
import { PaginationComponentProps, PaginationItemType } from "./type";

const buildPaginationItems = (
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PaginationItemType[] => {
  const totalNumbersToShow = siblingCount * 2 + 5;
  if (totalPages <= totalNumbersToShow) {
    const pages: number[] = [];

    for (let page = 1; page <= totalPages; page++) {
      pages.push(page);
    }

    return pages;
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 2);

  const rightSiblingIndex = Math.min(
    currentPage + siblingCount,
    totalPages - 1,
  );

  const showLeftEllipsis = leftSiblingIndex > 2;

  const showRightEllipsis = rightSiblingIndex < totalPages - 1;

  const items: PaginationItemType[] = [1];

  if (showLeftEllipsis) {
    items.push("ellipsis-left");
  } else {
    for (let page = 2; page < leftSiblingIndex; page++) {
      items.push(page);
    }
  }

  for (let page = leftSiblingIndex; page <= rightSiblingIndex; page++) {
    items.push(page);
  }

  if (showRightEllipsis) {
    items.push("ellipsis-right");
  } else {
    for (let page = rightSiblingIndex + 1; page < totalPages; page++) {
      items.push(page);
    }
  }

  items.push(totalPages);

  return items;
};

const PaginationComponent = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  pageSize,
  setPageSize,
}: PaginationComponentProps) => {
  if (totalPages <= 1) return null;

  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const items = buildPaginationItems(safeCurrentPage, totalPages, siblingCount);

  const handleSelectPage = (page: number) => {
    const clampedPage = Math.min(Math.max(1, page), totalPages);

    if (clampedPage !== safeCurrentPage) {
      onPageChange(clampedPage);
    }
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSelectPage(safeCurrentPage - 1);
            }}
            aria-disabled={safeCurrentPage === 1}
            className={
              safeCurrentPage === 1
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>

        {items.map((item, index) => {
          if (item === "ellipsis-left" || item === "ellipsis-right") {
            return (
              <PaginationItem key={`${item}-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          return (
            <PaginationItem key={item}>
              <PaginationLink
                href="#"
                isActive={item === safeCurrentPage}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item);
                }}
                className="cursor-pointer"
              >
                {item}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSelectPage(safeCurrentPage + 1);
            }}
            aria-disabled={safeCurrentPage === totalPages}
            className={
              safeCurrentPage === totalPages
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>

        <PaginationItem>
          <SelectComponent
            onValueChange={(value) => setPageSize(Number(value))}
            options={selectOptions}
            value={pageSize.toString()}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationComponent;
