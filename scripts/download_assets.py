import json
import os
import struct
import urllib.error
import urllib.request
from pathlib import Path

BASE_URL = "https://shyamsundarchandiwala.com/wp-content/uploads/"
RAW_DIR = Path("scripts/raw_assets")
RAW_DIR.mkdir(parents=True, exist_ok=True)

ASSETS = [
    # Logos & Favicon & OG (Section 2 & 12)
    ("logo", "SSC-LOGO-BLACK.png", ["2025/06/SSC-LOGO-BLACK.png"]),
    ("logo", "SSC-LOGO-BLACK-1.png", ["2025/06/SSC-LOGO-BLACK-1.png"]),
    ("logo", "SSC-logo-01-scaled.png", ["2025/12/SSC-logo-01-scaled.png"]),
    ("logo", "favicon-270.png", ["2025/04/cropped-Frame-48098044-270x270.png"]),
    ("og", "Sita-Kalyanam.png", ["2025/06/Sita-Kalyanam.png"]),

    # Docs (Section 4)
    ("docs", "Profile.pdf", ["2025/05/Profile.pdf"]),

    # Hero / Banners (Section 12)
    ("hero", "WhatsApp-Image-2026-10-30-at-18.37.46.jpeg", ["2026/10/WhatsApp-Image-2026-10-30-at-18.37.46.jpeg"]),
    ("hero", "sILVER-jEWELLERY.jpeg", ["2026/06/sILVER-jEWELLERY.jpeg"]),
    ("hero", "WhatsApp-Image-2026-07-25-at-10.51.17.webp", ["2026/07/WhatsApp-Image-2026-07-25-at-10.51.17.webp"]),
    ("hero", "Diamond-_Banner.avif", ["2025/09/Diamond-_Banner.avif"]),
    ("hero", "01a.webp", ["2026/09/01a.webp"]),
    ("hero", "01.webp", ["2026/09/01.webp"]),

    # Category tiles (2026/10/)
    ("collections", "Silver-Necklaces-1.webp", ["2026/10/Silver-Necklaces-1.webp"]),
    ("collections", "Utensils.webp", ["2026/10/Utensils.webp"]),
    ("collections", "Silver-Mens-Collections.webp", ["2026/10/Silver-Mens-Collections.webp"]),
    ("collections", "Silver-Bangles-2.webp", ["2026/10/Silver-Bangles-2.webp"]),
    ("collections", "Silver-Eaarings-1.webp", ["2026/10/Silver-Eaarings-1.webp"]),
    ("collections", "PAYAL.webp", ["2026/10/PAYAL.webp"]),
    ("collections", "Silver-Devine-Collecions.webp", ["2026/10/Silver-Devine-Collecions.webp"]),
    ("collections", "Sindoor-Kouto.webp", ["2026/10/Sindoor-Kouto.webp"]),
    ("collections", "Silver-Pola.webp", ["2026/10/Silver-Pola.webp"]),
    ("collections", "mangtika.webp", ["2026/10/mangtika.webp"]),
    ("collections", "Silver-Gift-Items.webp", ["2026/10/Silver-Gift-Items.webp"]),

    # Latest / new arrivals (2026/10/)
    ("collections", "Band-Chokar.webp", ["2026/10/Band-Chokar.webp"]),
    ("collections", "Best-Silver-in-India.webp", ["2026/10/Best-Silver-in-India.webp"]),
    ("collections", "Silver-Eaarings.webp", ["2026/10/Silver-Eaarings.webp"]),
    ("collections", "Silver-Necklaces.webp", ["2026/10/Silver-Necklaces.webp"]),
    ("collections", "silver-Payel.webp", ["2026/10/silver-Payel.webp"]),
    ("collections", "Silver-Lotkaan.webp", ["2026/10/Silver-Lotkaan.webp"]),
    ("collections", "Exclusive-Eaarings.webp", ["2026/10/Exclusive-Eaarings.webp"]),
    ("collections", "Silver-Bangles-1.webp", ["2026/10/Silver-Bangles-1.webp"]),
    ("collections", "Silver-Artifacts.webp", ["2026/10/Silver-Artifacts.webp"]),

    # Idols (2025/06/)
    ("idols", "idol1.jpg", ["2025/06/idol1.jpg"]),
    ("idols", "idol2.jpg", ["2025/06/idol2.jpg"]),
    ("idols", "idol3.jpg", ["2025/06/idol3.jpg"]),
    ("idols", "idol4.jpg", ["2025/06/idol4.jpg"]),
    ("idols", "idol5.jpg", ["2025/06/idol5.jpg"]),
    ("idols", "idol6.jpg", ["2025/06/idol6.jpg"]),

    # Gifting / gender (2025/06-07)
    ("collections", "bridal2.png", ["2025/06/bridal2.png", "2025/07/bridal2.png"]),
    ("collections", "bridal3.png", ["2025/06/bridal3.png", "2025/07/bridal3.png"]),
    ("collections", "candle.png", ["2025/06/candle.png", "2025/07/candle.png"]),
    ("collections", "GIFTING-MORE5.png", ["2025/06/GIFTING-MORE5.png", "2025/07/GIFTING-MORE5.png"]),
    ("collections", "money_bag.jpg", ["2025/07/money_bag.jpg"]),
    ("collections", "giftmore_bag.jpg", ["2025/07/giftmore_bag.jpg"]),
    ("collections", "Mens-Collection.jpg", ["2025/07/Mens-Collection.jpg"]),
    ("collections", "DSC00805.png", ["2025/06/DSC00805.png", "2025/07/DSC00805.png"]),
    ("collections", "Womens-Collection.png", ["2025/06/Womens-Collection.png", "2025/07/Womens-Collection.png"]),

    # Trust / service icons (2025/06/)
    ("icons", "92.5_Silver-01.avif", ["2025/06/92.5_Silver-01.avif"]),
    ("icons", "Free_shipping_PAN_India_with_Asterisk-01.webp", ["2025/06/Free_shipping_PAN_India_with_Asterisk-01.webp"]),
    ("icons", "Handcrafted_in_Jaipur-01.webp", ["2025/06/Handcrafted_in_Jaipur-01.webp"]),
    ("icons", "7_days_Return_and_Exchanges-01.webp", ["2025/06/7_days_Return_and_Exchanges-01.webp"]),
    ("icons", "Frame-16-1.png", ["2025/06/Frame-16-1.png"]),
    ("icons", "Frame-16-1-1.png", ["2025/06/Frame-16-1-1.png"]),
    ("icons", "Frame-16-2.png", ["2025/06/Frame-16-2.png"]),
    ("icons", "Frame-16-3.png", ["2025/06/Frame-16-3.png"]),
    ("icons", "Group_11866.png", ["2025/06/Group_11866.png"]),
    ("icons", "Group_11949.png", ["2025/06/Group_11949.png"]),
    ("icons", "Group_11867.png", ["2025/06/Group_11867.png"]),

    # Team (Section 3 - keep local manifest/record only; do NOT publish without approval)
    ("team", "SUNDAR.webp", ["2026/10/SUNDAR.webp"]),
    ("team", "Screenshot-2025-09-22-140301-1.png", ["2025/09/Screenshot-2025-09-22-140301-1.png"]),
    ("team", "shilpa.webp", ["2026/10/shilpa.webp"]),
    ("team", "Tejas-Bhalotia.webp", ["2026/10/Tejas-Bhalotia.webp"]),
    ("team", "Ravi-Bhalotia.webp", ["2026/10/Ravi-Bhalotia.webp"]),
    ("team", "AMIT-SIR.webp", ["2026/10/AMIT-SIR.webp"]),
]


def download_all():
    results = []
    for folder, filename, candidates in ASSETS:
        out_dir = RAW_DIR / folder
        out_dir.mkdir(parents=True, exist_ok=True)
        out_path = out_dir / filename
        downloaded = False
        used_url = None
        error_msg = None

        if out_path.exists() and out_path.stat().st_size > 0:
            results.append({
                "folder": folder,
                "filename": filename,
                "sourceUrl": BASE_URL + candidates[0],
                "status": "cached",
                "bytes": out_path.stat().st_size,
                "localRawPath": str(out_path).replace("\\", "/"),
            })
            continue

        for rel_url in candidates:
            url = BASE_URL + rel_url
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            try:
                with urllib.request.urlopen(req, timeout=20) as resp:
                    data = resp.read()
                out_path.write_bytes(data)
                downloaded = True
                used_url = url
                break
            except urllib.error.HTTPError as e:
                error_msg = f"HTTP {e.code} for {url}"
            except Exception as e:
                error_msg = f"{type(e).__name__}: {e} for {url}"

        results.append({
            "folder": folder,
            "filename": filename,
            "sourceUrl": used_url or (BASE_URL + candidates[0]),
            "status": "ok" if downloaded else "failed",
            "bytes": out_path.stat().st_size if downloaded else 0,
            "error": None if downloaded else error_msg,
            "localRawPath": str(out_path).replace("\\", "/") if downloaded else None,
        })
        print(f"[{'OK' if downloaded else 'FAIL'}] {folder}/{filename} <- {used_url or error_msg}")

    manifest_path = Path("scripts/raw-download-report.json")
    manifest_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    ok_count = sum(1 for r in results if r["status"] in ("ok", "cached"))
    print(f"\nSummary: {ok_count}/{len(results)} downloaded/cached.")


if __name__ == "__main__":
    download_all()
