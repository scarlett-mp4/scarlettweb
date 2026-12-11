import { ImageResponse } from "next/og";

// Link preview image used by every page (Open Graph and Twitter/X cards).
export const alt = "Scarlett Kadan | Senior Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "0 96px",
                    color: "#fbeff4",
                    backgroundColor: "#210225",
                    backgroundImage:
                        "radial-gradient(circle at 15% 25%, #ff00ff55, transparent 45%), radial-gradient(circle at 85% 75%, #00ffff40, transparent 45%)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 96,
                        height: 96,
                        borderRadius: 24,
                        backgroundColor: "#a77acd",
                        fontSize: 48,
                        fontWeight: 700,
                    }}
                >
                    sk
                </div>
                <div style={{ display: "flex", marginTop: 48, fontSize: 84, fontWeight: 700, color: "#d6b3f3" }}>
                    Scarlett Kadan
                </div>
                <div style={{ display: "flex", marginTop: 16, fontSize: 38, color: "#e6d6f2" }}>
                    Senior Engineer · Belden Inc. · Chicago
                </div>
            </div>
        ),
        { ...size }
    );
}
