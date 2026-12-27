'use client';
import React, { useEffect, useState } from "react";

export default function LazyHeroVideo({ src = "/videos/landing-page-home.mp4", poster = "/images/bg/10.webp" }) {
    const [shouldLoad, setShouldLoad] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const saveData = Boolean(conn?.saveData);
        const slowNet = conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g";

        if (prefersReduced || saveData || slowNet) {
            return;
        }

        let timerId;
        const trigger = () => {
            timerId = window.setTimeout(() => setShouldLoad(true), 1400);
        };

        if (document.readyState === "complete") {
            trigger();
        } else {
            window.addEventListener("load", trigger, { once: true });
        }

        return () => {
            window.removeEventListener("load", trigger);
            if (timerId) window.clearTimeout(timerId);
        };
    }, []);

    if (!shouldLoad) return null;

    return (
        <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            onCanPlay={() => setIsReady(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isReady ? "opacity-100" : "opacity-0"}`}
        >
            <source src={src} type="video/mp4" />
        </video>
    );
}
