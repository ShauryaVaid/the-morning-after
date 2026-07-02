export const API_URL = "http://127.0.0.1:8000"; // Assuming local backend, or relative if deployed

export const chatMessage = async (message: string, session_id = "default_session") => {
    const res = await fetch(`${API_URL}/chat/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id })
    });
    if (!res.ok) throw new Error("Failed to send message");
    return res.json();
};

export const chatMessageStream = async (
    message: string, 
    session_id: string = "default_session",
    onEvent: (event: any) => void
) => {
    const res = await fetch(`${API_URL}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id })
    });

    if (!res.ok || !res.body) {
        throw new Error("Failed to start chat stream");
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
                if (part.startsWith("data: ")) {
                    const dataStr = part.substring(6);
                    try {
                        const data = JSON.parse(dataStr);
                        onEvent(data);
                    } catch (e) {
                        console.error("Failed to parse SSE data", dataStr);
                    }
                }
            }
        }
    } finally {
        reader.releaseLock();
    }
};

export const fetchDemoState = async (session_id = "default_session") => {
    const res = await fetch(`${API_URL}/demo/state?session_id=${session_id}`);
    if (!res.ok) throw new Error("Failed to fetch demo state");
    return res.json();
};

export const fetchMetrics = async () => {
    const res = await fetch(`${API_URL}/demo/metrics`);
    if (!res.ok) throw new Error("Failed to fetch metrics");
    return res.json();
};
