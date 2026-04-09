-- Adds Paystack reconciliation fields to orders for payment verification flow.
ALTER TABLE orders
  ADD COLUMN payment_reference VARCHAR(120) UNIQUE,
  ADD COLUMN paid_at TIMESTAMP NULL;
