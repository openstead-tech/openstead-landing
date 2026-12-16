# Openstead Cron

> Schedule and manage recurring jobs directly in Postgres with pg_cron.

Openstead Cron is a Postgres module that uses the pg_cron extension to schedule and manage recurring jobs. Define schedules with standard cron syntax, and run jobs that call database functions, HTTP endpoints where supported.

## Key Features

- **Postgres native**: schedule and run jobs directly within your database, no external scheduler needed
- **Cron syntax**: use familiar cron expressions to define intervals
- **Sub-minute scheduling**: run jobs as frequently as every 1-59 seconds
- **Real-time monitoring**: track and debug scheduled jobs with available Postgres tables
- **Extensible**: run SQL and call HTTP endpoints where supported
- **SQL management**: create and inspect jobs with SQL when the extension is enabled
- **100% open source**: built on pg_cron, a trusted community-driven extension

## Common Use Cases

- Periodic data cleanup or archival
- Scheduled report generation
- Recurring API calls or webhook triggers
- Database maintenance tasks (vacuum, reindex)
- Timed cache invalidation
- Periodic data synchronization between systems

## Technical Details

- Extension: pg_cron (open source)
- Minimum interval: 1 second
- Schedule format: cron syntax (minute/hour/day/month/weekday)
- Job targets: SQL statements, database functions, HTTP endpoints
- Monitoring: job run history with status, duration, and error details

## Links

- Documentation: https://github.com/citusdata/pg_cron
- Projects: https://openstead-studio.onrender.com/organizations
