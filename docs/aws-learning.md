# AWS Learning

## Services Used

### Compute
- **Lambda** - Function execution, 128MB-10GB memory, 15min timeout
- **API Gateway** - REST API, throttling, request validation

### Data & Storage
- **DynamoDB** - NoSQL, on-demand or provisioned, point-in-time recovery
- **S3** - Static website hosting, CloudFront origin
- **DynamoDB Streams** - Event source for Lambda triggers

### Security & Identity
- **Cognito** - User pools, JWT tokens, API authorization
- **IAM** - Least-privilege roles for Lambda, API Gateway
- **Secrets Manager** - API key storage (OpenAI, etc.)

### Monitoring & Events
- **CloudWatch** - Logs, metrics, alarms, Insights
- **EventBridge** - Scheduled rules, async job triggers
- **X-Ray** - Distributed tracing (optional)

### Deployment
- **CloudFront** - CDN for frontend, caching
- **AWS CDK** - Infrastructure as code in TypeScript

## Key Concepts

### Serverless Architecture
- **No servers to manage** - AWS handles scaling, patching
- **Pay per use** - Lambda: per 100ms, API Gateway: per request
- **Auto-scaling** - DynamoDB, Lambda scale automatically
- **Event-driven** - S3, DynamoDB, EventBridge trigger functions

### Cold Starts
- **Problem** - First invocation takes ~1-2s (Node.js)
- **Solutions** - Provisioned concurrency, keep-alive patterns
- **Monitoring** - Track in CloudWatch

### DynamoDB Design
- **Single table** - Use composite keys (PK + SK)
- **GSI** - Secondary indexes for alternative queries
- **Partitions** - Read/write units, hot partitions
- **Streams** - CDC pattern, real-time pipelines

### Lambda Best Practices
- **Warm starts** - Reuse database connections
- **Timeouts** - Set appropriate for use case
- **Memory** - More memory = faster CPU = lower cost
- **Concurrency limits** - Set reserved concurrency
- **Layer usage** - Shared code & dependencies

## Implementation Notes

### API Design
```
GET /workouts - List workouts
POST /workouts - Log workout
GET /workouts/:id - Get workout
GET /dashboard - Summary stats
GET /coaching - AI suggestions
```

### DynamoDB Schema
```
Users Table:
PK: userId (Cognito sub)
SK: metadata
Attributes: email, createdAt, preferences

Workouts Table:
PK: userId
SK: workoutDate#workoutId
Attributes: duration, type, exercises, notes

CoachingNotes Table:
PK: userId
SK: weekStartDate
Attributes: analysis, suggestions, mood
```

### Cost Optimization
- **Lambda** - Use efficient code, avoid long runs
- **DynamoDB** - On-demand pricing for variable workloads
- **API Gateway** - Cache when possible
- **Data transfer** - Keep within region
- **Monitoring** - Use Cost Explorer & Budgets

## Resources

### Official AWS
- [AWS Serverless Learning Path](https://aws.amazon.com/serverless/learn/)
- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/)
- [DynamoDB Best Practices](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html)

### Community
- [Serverless Framework](https://www.serverless.com/)
- [AWS Samples GitHub](https://github.com/aws-samples)
- [theburningmonk Blog](https://theburningmonk.com/)

### Calculators
- [AWS Pricing Calculator](https://calculator.aws/)
