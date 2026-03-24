import { useState, useEffect } from 'react';
import { fetchProducts, fetchCategories } from '../services/api';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        const fetchData = async () => {
            try {
                setLoading(true);
                const [productsRes, categoriesRes] = await Promise.all([
                    fetchProducts(),
                    fetchCategories()
                ]);
                if (isMounted) {
                    setProducts(productsRes.data);
                    setCategories(categoriesRes.data);
                    setError(null);
                }
            } catch (err) {
                if (isMounted) setError(err.message || "Failed to fetch data");
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        fetchData();
        return () => { isMounted = false; };
    }, []);

    return { products, categories, loading, error };
};
