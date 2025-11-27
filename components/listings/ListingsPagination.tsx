import React from "react";
import { Button } from "@/components/ui/Button";
import { Pagination } from "./types";

interface ListingsPaginationProps {
  pagination: Pagination;
  onPageChange: (page: number) => void;
}

export const ListingsPagination: React.FC<ListingsPaginationProps> = ({
  pagination,
  onPageChange,
}) => {
  if (pagination.totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-3 mt-8 pt-6 border-t border-gray-200">
      <Button
        variant="outline"
        onClick={() => onPageChange(pagination.page - 1)}
        disabled={pagination.page === 1}
        className="min-w-[100px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </Button>
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
        <span className="text-sm font-medium text-gray-700">
          Page{" "}
          <span className="font-bold text-gray-900">{pagination.page}</span> of{" "}
          <span className="font-bold text-gray-900">
            {pagination.totalPages}
          </span>
        </span>
      </div>
      <Button
        variant="outline"
        onClick={() => onPageChange(pagination.page + 1)}
        disabled={pagination.page >= pagination.totalPages}
        className="min-w-[100px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </Button>
    </div>
  );
};
