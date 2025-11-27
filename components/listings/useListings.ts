import { useEffect, useState } from "react";
import { Listing, ListingFilters, Pagination } from "./types";

export function useListings() {
    const [listings, setListings] = useState<Listing[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<ListingFilters>({});
    const [pagination, setPagination] = useState<Pagination>({
        page: 1,
        pageSize: 10,
        total: 0,
        totalPages: 0,
    });

    const fetchListings = async (page = 1, currentFilters = filters) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: page.toString(),
                pageSize: "10",
                ...Object.fromEntries(
                    Object.entries(currentFilters).filter(([_, v]) => v !== "")
                ),
            });

            const response = await fetch(`/api/listings?${params}`);
            const data = await response.json();

            setListings(data.listings || []);
            setPagination(data.pagination || pagination);
        } catch (error) {
            console.error("Error fetching listings:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch("/api/listings/categories");
            const data = await response.json();
            setCategories(data.categories || []);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchListings();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleFilterChange = (newFilters: ListingFilters) => {
        setFilters(newFilters);
        fetchListings(1, newFilters);
    };

    const handleReset = () => {
        setFilters({});
        fetchListings(1, {});
    };

    const handlePageChange = (newPage: number) => {
        fetchListings(newPage, filters);
    };

    return {
        listings,
        categories,
        loading,
        filters,
        pagination,
        handleFilterChange,
        handleReset,
        handlePageChange,
    };
}

