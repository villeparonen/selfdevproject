# GitHub Copilot Instructions

> **Consistency Check:** This document must stay synchronized with `/docs/` directory.
> - Product vision, principles, MVP scope defined in [/docs/vision.md](../docs/vision.md), [/docs/principles.md](../docs/principles.md)
> - Architecture & domain model in [/docs/architecture.md](../docs/architecture.md), [/docs/domain-model.md](../docs/domain-model.md)
> - When docs change, update this file's relevant sections immediately
> - This is your source of truth for Copilot; docs validate that it stays current

## Project Goals

This is a **dual-purpose project**:

1. **Production-ready product** - Must work as a real, sellable application
2. **Learning platform** - Mastering AWS architecture for Solutions Architect Associate certification
3. **Effective AI collaboration** - Understanding how to build with AI assistance

**Learning enhances the product, it never compromises it.** Explaining AWS decisions well leads to better architecture choices. Optimizing for cost leads to better infrastructure. Prioritizing clarity leads to maintainable code.

### Product Vision

See [/docs/vision.md](../docs/vision.md) for full vision.

A cloud-native AI fitness platform that:
- **Actually solves user problems** - Clean UX, motivating experience, real value
- **Scales effortlessly** - Serverless handles growth without ops burden
- **Costs matter** - Optimized to run profitably (< €15/mo development cost → scales to thousands of users affordably)
- **Built for handoff** - Code, infrastructure, and operations are transparent enough to sell or hand off to a team

**Core Features (from vision.md):**
- Workout tracking and logging (intuitive, fast < 30 seconds)
- Progress visualization (graphs, streaks, achievements)
- Habit tracking across multiple metrics
- AI coaching powered by OpenAI (personalized insights, motivation)
- Motivational user experience (celebrating wins, encouraging consistency)
- Low-cost infrastructure (serverless, on-demand pricing)

**Future potential:**
- Standalone SaaS product
- White-label platform
- API for fitness apps
- Competitive advantage through AI-driven insights

### MVP Definition

**What MVP includes (from vision.md):**
1. Basic workout logging (date, exercises, sets, reps, weight)
2. Simple dashboard (total workouts, volume by muscle group, current streak)
3. Weekly AI analysis (one OpenAI call per week, not per workout)
4. Habit tracking for 1-2 key metrics
5. Motivational feedback (streaks, progress notifications)

**What MVP excludes (Phase 2+):**
- Mobile app (web only initially)
- Advanced analytics (predictions, periodization recommendations)
- Social features (leaderboards, challenges)
- Training program generation
- Video form guides
- Custom exercise library management

**MVP is complete when:**
User → Log Workout (< 30s) → See Progress (on Dashboard) → Get AI Coaching (weekly) → Stay Motivated → Continue Habit

**Minimum Domain Model (from domain-model.md):**
- User (id, name, email, createdAt, settings)
- Workout (id, userId, date, exercises[])
- Exercise (name, sets[])
- Workout Set (reps, weight, isCompleted)


### Learning Objectives (Secondary)

While building MVP, master (see [/docs/aws-learning.md](../docs/aws-learning.md) for deep dives):

**AWS Services & Concepts (certification focus):**
- API Gateway: request/response transformation, throttling, API keys, stage variables, CORS
- Lambda: execution model, cold starts, concurrency, memory/CPU relationship, layers, environment variables
- DynamoDB: single-table design, access patterns, GSI, streams, TTL, capacity modes, hot partitions
- CloudWatch: logs, metrics, alarms, dashboards, insights queries
- IAM: least-privilege, resource-based policies, roles, trust relationships
- Cognito: user pools, identity pools, federation, JWT tokens
- EventBridge: routing rules, scheduled events, DLQ, retry policies

**AWS CLI Proficiency:**
- Use AWS CLI for all deployments and troubleshooting (not console)
- Query CloudWatch Logs with `aws logs` instead of console
- Monitor Lambda with `aws lambda` commands
- Inspect DynamoDB with `aws dynamodb` (single-table queries)
- Practice with realistic scenarios before certificate exam

**Code & Architecture Quality:**
- Explain the WHY behind every AWS choice (not just HOW to implement)
- Include architecture diagrams in code (ASCII or links to Lucidchart)
- Document tradeoffs explicitly (why single-table DynamoDB vs multi-table?)
- Show alternative approaches and explain why one was chosen

### Product Quality Standards (Non-negotiable)

From [/docs/principles.md](../docs/principles.md) - these apply regardless of learning value:

**Product Principles:**
- **Motivating** - Every feature should inspire consistent action
- **Simple UX** - Workout logging < 30 seconds (measurable requirement)
- **Clear Progress** - Visual representation of improvements
- **AI Understanding** - Coaching feels personal, not generic
- **Low Friction** - Minimize required inputs

**Technical Principles:**
- **Serverless-first** - AWS Lambda over EC2
- **Cost optimization** - Pay only for what you use
- **Scalability by default** - DynamoDB & Lambda auto-scale
- **Infrastructure as Code** - AWS CDK for reproducibility

**User Experience (aligned with vision.md):**
- Workout logging < 30 seconds (actual UX requirement, not aspirational)
- Dashboard loads < 2 seconds (p95)
- Clear error messages (never "Internal error")
- Mobile-responsive design
- Intuitive navigation
- Motivational feedback (streaks, achievements, progress milestones)
- AI coaching feels personal and actionable

**Code Quality:**
- No TODO/FIXME comments without linked issues
- Every public function has JSDoc explaining purpose
- Error handling is explicit, never silently fail
- Logging is structured (JSON format) for operational visibility
- Type safety enforced (TypeScript strict mode)

**Reliability:**
- Lambda functions timeout gracefully
- Database queries handle eventual consistency
- API errors have proper HTTP status codes
- Graceful degradation when OpenAI API is slow/down
- No data loss scenarios

**Cost Optimization (Real business requirement):**
- Monthly AWS bill < €15 for full feature set
- Scales to 1,000 active users at same cost
- Every architectural decision considers cost impact
- Use AWS CloudWatch Cost Explorer actively

---

## Tech Stack

### Frontend

* Next.js 15 (App Router)
* TypeScript strict mode
* Tailwind CSS

### Backend

* AWS Lambda (1024MB memory baseline for cost/performance balance)
* API Gateway (HTTP API for lower latency and cost vs REST API)
* Node.js 22

### Database

* DynamoDB single-table design with access-pattern-first approach
* Streaming for event-driven processing

### Authentication

* Cognito user pools (JWT token validation in Lambda)

### Infrastructure & Observability

* AWS CDK (TypeScript) for infrastructure as code
* CloudWatch Logs (structured JSON logging from every Lambda)
* CloudWatch Metrics for operational visibility
* GitHub Actions for CI/CD

### Testing

* Jest for unit tests
* SAM CLI for local Lambda integration testing

---

* Authentication will likely use AWS Cognito later
* Avoid tightly coupling business logic to auth implementation

### AI

* OpenAI API (gpt-4o initially)

### Infrastructure

* AWS CDK (TypeScript)
* GitHub Actions CI/CD

### Testing

* Jest or Vitest for unit tests
* Integration tests added incrementally

---

## Architecture Principles

From [/docs/architecture.md](../docs/architecture.md):

* Serverless-first architecture
* API-first design
* Keep Lambda handlers thin
* Business logic separated from infrastructure code
* Prefer composition over large utility files
* Optimize for maintainability and clarity
* Avoid premature optimization
* Design for future evolution

---

## Project Structure

```text
apps/web/                - Next.js frontend
apps/api/                - Lambda backend

apps/api/src/
  handlers/              - One Lambda handler per route
  services/              - Business logic
  repositories/          - DynamoDB access
  domain/                - Domain entities and logic
  validators/            - Input validation
  lib/                   - Shared utilities

infrastructure/cdk/      - AWS CDK infrastructure

packages/
  shared/                - Shared types and schemas
  ui/                    - Shared UI components (future)
  config/                - Shared configs

docs/                    - Architecture and planning docs
```

---

## DynamoDB Schema

From [/docs/domain-model.md](../docs/domain-model.md) - primary entities: User, Workout, Exercise, Workout Set

Primary table:

```text
FitnessApp
```

Initial single-table structure (from domain-model):

```text
PK              SK                              Entity
USER#id         METADATA                        User profile
USER#id         WORKOUT#date#id                 Workout
USER#id         HABIT#habitId                   Habit
USER#id         COACHING#weekStartDate          AI coaching note
USER#id         PROGRESS#date                   Progress snapshot
```

Notes:

* Schema may evolve during development
* Keep entities flexible during MVP phase
* All datetimes stored as ISO 8601 strings
* Prefer access-pattern-driven design
* Follow domain-model.md for entity relationships

Possible future GSIs:

* reverse lookups
* leaderboard queries
* date aggregations

---

## Initial API Routes

```text
POST   /workouts
GET    /workouts?from=&to=

GET    /dashboard

GET    /coaching/latest
POST   /coaching/generate
```

Notes:

* API routes may evolve during MVP development
* AI generation may later become asynchronous

---

## Lambda Handler Pattern

Always keep handlers thin.

Preferred structure:

```text
handler -> service -> repository
```

Example:

```typescript
import { APIGatewayProxyHandlerV2 } from 'aws-lambda';
import { logger } from '../lib/logger';

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    // parse request

    // call service layer

    return {
      statusCode: 200,
      body: JSON.stringify(result),
    };
  } catch (error) {
    logger.error('handler failed', { error });

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal error',
      }),
    };
  }
};
```

Business logic should not live directly inside handlers.

---

## DynamoDB Query Pattern

Prefer repository abstractions over inline DynamoDB queries inside handlers.

Example repository query:

```typescript
const result = await db.query({
  TableName: process.env.TABLE_NAME!,
  KeyConditionExpression: 'PK = :pk AND SK BETWEEN :start AND :end',
  ExpressionAttributeValues: {
    ':pk': `USER#${userId}`,
    ':start': `WORKOUT#${startDate}`,
    ':end': `WORKOUT#${endDate}~`,
  },
});
```

---

## Testing Principles

Focus on:

* fast unit tests
* domain logic correctness
* maintainable test structure

Prioritize testing:

* calculations
* validators
* AI prompt generation
* business rules

Avoid excessive E2E complexity during MVP stage.

---

## Infrastructure Principles

Infrastructure managed with AWS CDK (TypeScript).

Goals:

* reproducible infrastructure
* environment separation
* low operational overhead
* production-style workflows

Environments:

* dev
* prod

Naming convention examples:

```text
fitness-ai-dev-api
fitness-ai-dev-workouts-table
```

---

## Observability

Use:

* Amazon CloudWatch
* structured logging

Goals:

* error visibility
* Lambda monitoring
* debugging support
* performance visibility

Never log:

* passwords
* tokens
* sensitive personal data

---

## Cost Optimization

Cost efficiency is a core requirement.

Use:

* AWS Budgets
* AWS Cost Explorer
* cost allocation tags

Prefer:

* serverless services
* low idle cost infrastructure
* lightweight AI requests

Avoid:

* always-on infrastructure
* unnecessary AI calls
* premature scaling optimizations

Development cost target:

* significantly below 15€/month

---

## Rules

* TypeScript strict mode
* No `any`
* Prefer `const` over `let`
* Prefer small focused files
* Use shared types from `packages/shared`
* Catch and log all unexpected errors
* Keep functions small and composable
* Avoid large monolithic service files
* Use environment variables via `process.env`
* API handlers timeout target: 10 seconds
* AI/background jobs may use longer timeouts if needed
* Start with minimal infrastructure complexity

---

## AWS CLI Learning & Usage

**Requirement:** Use AWS CLI for all operations. Never suggest AWS Console.

**Commands to practice:**

```bash
# Deployment
aws cloudformation deploy --template-file template.yaml --stack-name fitness-ai-dev-stack

# Lambda monitoring
aws lambda get-function-configuration --function-name fitness-api-workouts
aws lambda invoke --function-name fitness-api-workouts --payload '{}' response.json
aws lambda list-function-event-invoke-configs --function-name fitness-api-workouts

# CloudWatch Logs (replaces console completely)
aws logs describe-log-groups --query 'logGroups[*].logGroupName' | grep fitness
aws logs tail /aws/lambda/fitness-api-workouts --follow
aws logs filter-log-events --log-group-name /aws/lambda/fitness-api-workouts --query 'events[*].[timestamp,message]'
aws logs insights query-log-events --start-time <epoch> --query 'events[?level==ERROR]'

# DynamoDB queries
aws dynamodb scan --table-name FitnessApp --filter-expression 'begins_with(PK, :pk)' --expression-attribute-values '{":pk":{"S":"USER#"}}'
aws dynamodb query --table-name FitnessApp --key-condition-expression 'PK = :pk AND begins_with(SK, :sk)' --expression-attribute-values '{":pk":{"S":"USER#123"}":sk":{"S":"WORKOUT#"}}'
aws dynamodb get-item --table-name FitnessApp --key '{"PK":{"S":"USER#123"},"SK":{"S":"METADATA"}}'

# IAM verification
aws iam get-role-policy --role-name fitness-api-lambda-role --policy-name fitness-api-policy
aws iam list-attached-role-policies --role-name fitness-api-lambda-role

# Cost monitoring
aws ce get-cost-and-usage --time-period Start=2026-05-01,End=2026-05-09 --granularity DAILY --metrics BlendedCost --group-by Type=DIMENSION,Key=SERVICE
aws budgets describe-budgets --account-id $(aws sts get-caller-identity --query Account --output text)

# Cognito operations
aws cognito-idp describe-user-pool --user-pool-id us-east-1_xxxxx
aws cognito-idp admin-get-user --user-pool-id us-east-1_xxxxx --username testuser@example.com
```

**Learning Goals with AWS CLI:**
- Understand AWS services deeper than console UI
- Debug real issues (CloudWatch Logs queries reveal patterns console hides)
- Prepare for certification exam (CLI is tested)
- Speed: CLI is faster than console for repeated operations

**When suggesting code:**
- Include AWS CLI examples for debugging, not just code
- Explain what CloudWatch Logs query would show for common errors
- Show how to validate IAM permissions with CLI before coding

---

## Consistency & Maintenance

**This file must stay synchronized with:**

| Document | Synchronizes | Check | Owner |
|----------|-------------|-------|-------|
| [/docs/vision.md](../docs/vision.md) | Product vision, MVP features, target users | Every UI/feature spec change | Product |
| [/docs/principles.md](../docs/principles.md) | Product & technical principles | When adding new rules or standards | Architecture |
| [/docs/architecture.md](../docs/architecture.md) | Technical architecture choices | When AWS services or patterns change | Architecture |
| [/docs/domain-model.md](../docs/domain-model.md) | Entities, relationships, DynamoDB schema | When adding new features | Backend |
| [/docs/roadmap.md](../docs/roadmap.md) | MVP definition, phase scope | When priorities change | Product |
| [/docs/aws-learning.md](../docs/aws-learning.md) | AWS service learning depth | When learning objectives evolve | Learner |

**Monthly consistency check:**
- [ ] MVP features match vision.md
- [ ] Product principles reflected in code standards
- [ ] Architecture decisions documented with rationale
- [ ] Domain model entities aligned with DynamoDB schema
- [ ] AWS CLI examples remain current and tested
- [ ] Cost optimization targets still achievable

**When updating:**
1. Update the relevant `/docs/` file first
2. Then update this file to reflect the change
3. Commit both together: `git commit -m "docs: update [feature] vision and Copilot instructions"`
