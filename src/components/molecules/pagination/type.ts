import { Dispatch, SetStateAction } from "react";

export interface PaginationComponentProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  pageSize: number;
  setPageSize: Dispatch<SetStateAction<number>>;
}

export type PaginationItemType = number | "ellipsis-left" | "ellipsis-right";
