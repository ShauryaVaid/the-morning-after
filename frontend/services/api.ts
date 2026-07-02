// API base URL. When empty string, fetch uses same-origin (works when FastAPI
// serves the built frontend at the same URL — single-server deploy).
// For local two-server dev, set NEXT_PUBLIC_API_BASE=http://127.0.0.1:8000 in frontend/.env.local
const RAW_BASE = (process.env.NEXT_PUBLIC_API_BASE ?? "").trim();
export const API_URL = RAW_BASE.replace(/\/+$/, "");

import { getOrCreateSessionId } from "../lib/session";

export const chatMessage = async (message: string, session_id: string = getOrCreateSessionId()) => {
    const res = await fetch(`${API_URL}/chat/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id })
    });
    if (!res.ok) {
        const err = await res.text().catch(() => "");
        throw new Error(`Chat failed (${res.status}): ${err || res.statusText}`);
    }
    return res.json();
};

export const chatMessageStream = async (
    message: string,
    session_id: string = getOrCreateSessionId(),
    onEvent: (event: any) => void
) => {
    const res = await fetch(`${API_URL}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id })
    });

    if (!res.ok || !res.body) {
        const err = await res.text().catch(() => "");
        throw new Error(`Stream failed (${res.status}): ${err || res.statusText}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";

    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });

            // SSE chunks are separated by double newlines
            const parts = buffer.split("\n\n");
            buffer = parts.pop() || ""; // Keep the incomplete part in the buffer

            for (const part of parts) {
                const line = part.trim();
                if (!line) continue;
                if (line.startsWith("data: ")) {
                    const dataStr = line.substring(6);
                    try {
                        const data = JSON.parse(dataStr);
                        onEvent(data);
                    } catch (e) {
                        console.error("Failed to parse SSE data", dataStr);
                    }
                }
            }
        }

        // Flush the decoder in case trailing data was buffered
        buffer += decoder.decode();
        if (buffer.trim().startsWith("data: ")) {
            try {
                onEvent(JSON.parse(buffer.trim().substring(6)));
            } catch { /* ignore */ }
        }
    } finally {
        reader.releaseLock();
    }
};

export const fetchDemoState = async (session_id: string = getOrCreateSessionId()) => {
    const res = await fetch(`${API_URL}/demo/state?session_id=${encodeURIComponent(session_id)}`);
    if (!res.ok) throw new Error(`Failed to fetch demo state (${res.status})`);
    return res.json();
};

export const fetchMetrics = async (session_id: string = getOrCreateSessionId()) => {
    const res = await fetch(`${API_URL}/demo/metrics?session_id=${encodeURIComponent(session_id)}`);
    if (!res.ok) throw new Error(`Failed to fetch metrics (${res.status})`);
    return res.json();
};

export const improveMemory = async () => {
    const res = await fetch(`${API_URL}/memory/improve`, { method: "POST" });
    if (!res.ok) throw new Error(`Failed to improve memory (${res.status})`);
    return res.json();
};

export const forgetMemory = async (session_id: string = getOrCreateSessionId()) => {
    const res = await fetch(`${API_URL}/memory/forget?session_id=${encodeURIComponent(session_id)}`, { method: "POST" });
    if (!res.ok) throw new Error(`Failed to forget memory (${res.status})`);
    return res.json();
};

export const logActivity = async (activity_type: string, session_id: string = getOrCreateSessionId()) => {
    const res = await fetch(`${API_URL}/demo/log_activity?activity_type=${activity_type}&session_id=${encodeURIComponent(session_id)}`, {
        method: "POST",
    });
    if (!res.ok) throw new Error(`Failed to log activity (${res.status})`);
    return res.json();
};

export const getApiBase = () => API_URL;
