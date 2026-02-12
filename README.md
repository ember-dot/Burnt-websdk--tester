# Burnt Verifier SDK Tester

The official developer utility for testing the **Burnt Verifier SDK** (`@burnt-labs/verification`).

![Production UI Preview](./assets/production_ui.png)

## Overview

The Burnt Verifier SDK Tester provides a mission-control interface for developers to validate ZK-proofs and identity claims. It is designed to demonstrate the power of the Burnt Verifier abstraction layer, allowing for rapid testing of zero-knowledge attribute verification on the web.

## Key Features

- **Burnt Verifier Integration**: Native implementation of the `@burnt-labs/verification` core logic.
- **Production-Ready Configuration**: Pre-populated with official Burnt identity credentials.
- **Scannable QR Codes**: Optimized for mobile devices (300px, Medium ECC) while maintaining the full in-browser verification flow.
- **Targeted Toggle Sections**: Large JSON claims (like `REQ_BODY_GRD`) are individually collapsible to keep the UI clean.
- **Improved Overflow Handling**: Long claim values support wrapping and internal scrolling, preventing layout breakage.
- **Premium Dark UI**: Built with modern typography, smooth transitions, and a custom Burnt Blaze branding.

## Getting Started

### 1. Prerequisites
Ensure you have Node.js installed.

### 2. Installation
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

---

## Technical Details

### Verification Flow

Upon clicking **Initialize Session**, the app generates a QR code based on the Reclaim Portal template. 

![Scannable QR](./assets/scannable_qr.png)

The QR code is optimized for scannability with:
- **Module Count**: Adjusted for clear camera focus.
- **Quiet Zone**: Included margins for reliable edge detection.

### SDK Integration

The app demonstrates the full implementation of the `@burnt-labs/verification` SDK, including:
- Session initialization with dynamic Provider IDs.
- Asynchronous waiting for ZK-proof submission.
- Automatic claim flattening and mapping.

### Polyfills
This project uses `vite-plugin-node-polyfills` to support cryptographic operations required by the underlying ZK protocols in the browser.

---

## Created for Burnt Labs
![Burnt Blaze](./assets/favicon_preview.png)
