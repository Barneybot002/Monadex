import { useState, useEffect, useCallback, useRef } from 'react';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function useKonamiCode(): boolean {
    const [godMode, setGodMode] = useState(false);
    const seqRef = useRef<string[]>([]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        const next = [...seqRef.current, e.key].slice(-KONAMI.length);
        seqRef.current = next;
        if (next.length === KONAMI.length && next.every((k, i) => k === KONAMI[i])) {
            setGodMode(g => !g);
            seqRef.current = [];
        }
    }, []);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    return godMode;
}
