# Burnt Verifier SDK Tester

A premium web-based tool for testing ZK-powered attribute verification using the `@burnt-labs/verification` SDK.

![Production UI Preview](./assets/production_ui.png)

## Overview

This application provides a user-friendly interface to test and verify ZK-proofs in the browser. It is fully integrated with Reclaim Protocol and pre-configured for rapid testing on the web.

## Key Features

- **Configuration Dashboard**: Pre-populated with live production credentials for instant testing.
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
