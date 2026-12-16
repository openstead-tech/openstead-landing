# Openstead Queues

> Durable message queues with visibility-based delivery, powered by Postgres and pgmq.

Openstead Queues is a Postgres module that uses the pgmq extension to provide durable message queues with exactly-once delivery within a visibility window. Manage queues using SQL when the pgmq extension is enabled.

## Key Features

- **Postgres native**: create and manage queues directly within your database
- **Visibility timeout**: messages are hidden from other consumers during processing
- **Message archival**: archive messages instead of deleting them for audit trails and future reference
- **Real-time monitoring**: track and manage messages with available Postgres tables
- **SQL management**: create queues and inspect messages with SQL when the extension is enabled
- **100% open source**: built on pgmq, a trusted community-driven extension

## Common Use Cases

- Asynchronous task processing
- Event-driven workflows
- Background job scheduling
- Inter-service communication
- Webhook delivery with retry logic
- Order processing and fulfillment pipelines

## Technical Details

- Extension: pgmq (open source)
- Delivery guarantee: exactly-once within visibility window
- Message format: JSONB payload
- Access methods: SQL
- Monitoring: queue depth, message status, processing metrics

## Links

- Documentation: https://github.com/pgmq/pgmq
- Projects: https://openstead-studio.onrender.com/organizations
