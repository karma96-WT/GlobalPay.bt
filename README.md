# GlobalPay.bt

Payment integration platform for Bhutanese merchants. GlobalPay.bt is a middleware layer between a merchant's website/app and payment providers such as RMA and Bank of Bhutan (BoB). Merchants can create invoices, generate payment links/QR codes, track transactions, manage API keys and connect through one unified API.

> **Status:** Real-project build in progress. Prototype is reference only. RMA docs available; BoB docs and CEO approval pending after 1 Jan. Development currently uses a mock provider and RMA adapter stub.

## Structure

```text
globalpay-bt/
├── backend/     # NestJS API + PostgreSQL
├── frontend/    # NestJS-based merchant dashboard
├── docs/        # Architecture, API, test, handover docs
└── README.md
```

# To run both frontend an backend 
```
cd frontend
npm run dev
cd ..
cd backend
npm run start:dev
```
# Link that is deployed in vercel
```
https://global-pay-bt.vercel.app/
```
