"use client";

import {
  Pagination as PaginationRoot,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const getPageNumbers = (): (number | string)[] => {
    const PAGES_TO_SHOW_AROUND_CURRENT = 2;

    const shouldShowPage = (pageNumber: number): boolean => {
      const isFirstPage = pageNumber === 1;
      const isLastPage = pageNumber === totalPages;
      const isNearCurrentPage =
        pageNumber >= currentPage - PAGES_TO_SHOW_AROUND_CURRENT &&
        pageNumber <= currentPage + PAGES_TO_SHOW_AROUND_CURRENT;

      return isFirstPage || isLastPage || isNearCurrentPage;
    };

    const visiblePages: number[] = [];
    for (let page = 1; page <= totalPages; page++) {
      if (shouldShowPage(page)) {
        visiblePages.push(page);
      }
    }

    const pagesWithEllipsis: (number | string)[] = [];
    let previousPage: number | undefined;

    visiblePages.forEach((currentPageNumber) => {
      if (previousPage !== undefined) {
        const gap = currentPageNumber - previousPage;

        if (gap === 2) {
          pagesWithEllipsis.push(previousPage + 1);
        } else if (gap > 2) {
          pagesWithEllipsis.push("...");
        }
      }

      pagesWithEllipsis.push(currentPageNumber);
      previousPage = currentPageNumber;
    });

    return pagesWithEllipsis;
  };

  return (
    <PaginationRoot>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={(e) => {
              e.preventDefault();
              if (canGoPrevious) onPageChange(currentPage - 1);
            }}
            aria-disabled={!canGoPrevious}
            className={
              !canGoPrevious
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>

        {getPageNumbers().map((page, index) => (
          <PaginationItem key={index}>
            {page === "..." ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(page as number);
                }}
                isActive={currentPage === page}
                className="cursor-pointer"
              >
                {page}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            onClick={(e) => {
              e.preventDefault();
              if (canGoNext) onPageChange(currentPage + 1);
            }}
            aria-disabled={!canGoNext}
            className={
              !canGoNext ? "pointer-events-none opacity-50" : "cursor-pointer"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  );
}
