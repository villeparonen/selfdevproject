# Principles

## Product Principles

- **Motivating** - App should inspire consistent workout tracking
- **Simple UX** - Log workout in < 30 seconds
- **Clear Progress** - Visual representation of improvements
- **AI Understanding** - Coaching feels personal, not robotic
- **Low Friction** - Minimal required inputs

## Technical Principles

### Architecture
- **Serverless-first** - Lambda over EC2, managed services over self-managed
- **Cost optimization** - Pay only for what you use
- **Scalability by default** - DynamoDB & Lambda auto-scale
- **Infrastructure as Code** - AWS CDK for reproducible infrastructure

### Code Quality
- **TypeScript everywhere** - Strict mode, no `any`
- **Small functions** - Single responsibility principle
- **Pure functions** - Minimize side effects
- **Testable code** - Unit tests for business logic
- **TDD when practical** - Write tests for complex features

## Design Patterns

### Lambda Patterns
- **API Handler Pattern** - Single Lambda per endpoint
- **Async Processing** - EventBridge + SQS for long operations
- **Dependency Injection** - Lambda configuration via environment variables

### Data Patterns
- **Single-table design** - DynamoDB optimization
- **GSI for queries** - Efficient secondary access patterns
- **Streams for events** - Real-time data pipeline

## Best Practices

### AWS
- Least-privilege IAM policies
- CloudWatch for all function logging
- API Gateway throttling & rate limits
- DynamoDB point-in-time recovery enabled
- Secrets Manager for API keys

### Development
- Environment variables for configuration
- Structured logging (JSON format)
- Error tracking with CloudWatch Insights
- Local testing with SAM CLI

## Quality Standards

- **Code coverage** - Minimum 70% for business logic
- **Type safety** - No TypeScript errors on build
- **Performance** - API response < 200ms (p95)
- **Reliability** - Lambda timeout 10s, DLQ for failed jobs
- **Cost** - Monthly AWS bill < $50 for development
- **Documentation** - Every public function has JSDoc comments
