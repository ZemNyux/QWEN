import { useEffect, useRef, useState } from 'react';

export const useIntersectionObserver = (options = {}) => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const targetRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            // Update state when intersection changes
            setIsIntersecting(entry.isIntersecting);
        }, {
            root: null,
            rootMargin: '0px',
            threshold: 0.1,
            ...options
        });

        const currentTarget = targetRef.current;

        if (currentTarget) {
            observer.observe(currentTarget);
        }

        // Cleanup
        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [options]);

    return [targetRef, isIntersecting];
};

// Hook for infinite scroll
export const useInfiniteScroll = (callback, options = {}) => {
    const [targetRef, isIntersecting] = useIntersectionObserver(options);

    useEffect(() => {
        if (isIntersecting) {
            callback();
        }
    }, [isIntersecting, callback]);

    return targetRef;
};

export default useIntersectionObserver;