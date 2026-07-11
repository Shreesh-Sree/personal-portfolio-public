"use client";

import { useEffect } from "react";
import { initFirebase } from "@/lib/firebase";

export default function FirebaseAnalytics() {
    useEffect(() => {
        // Initialize analytics when component mounts (client-side only)
        initFirebase();
    }, []);

    return null;
}
