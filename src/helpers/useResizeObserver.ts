import { useEffect, useState } from 'react';

export function useElementWidth(ref: React.RefObject<HTMLElement>) {
    const [width, setWidth] = useState<number | null>(null);

    useEffect(() => {
        let frameId: number;
        let intervalId: number;

        const checkAndStart = () => {
            if (!ref.current) {
                frameId = requestAnimationFrame(checkAndStart);
                return;
            }

            const measure = () => {
                const newWidth = ref.current?.getBoundingClientRect().width ?? null;
                setWidth(prev => (prev !== newWidth ? newWidth : prev));
            };

            measure();
            intervalId = setInterval(measure, 300);
        };

        checkAndStart();

        return () => {
            cancelAnimationFrame(frameId);
            clearInterval(intervalId);
        };
    }, [ref]);

    return width;
}
