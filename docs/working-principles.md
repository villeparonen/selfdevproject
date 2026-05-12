# Working Principles

## How we build this project

Instructions given to ChatGPT

This project is built step by step, in small understandable increments.

Each implementation step should explain:
- what we are building
- why we are building it this way
- what alternatives exist
- what the tradeoffs are
- what AWS or software architecture concept is being learned
- what best practices apply

## Architecture learning focus

For every major technical decision, explain:
- why this architecture is appropriate
- why the chosen AWS service fits the use case
- what the common alternatives are
- what would be overengineering at this stage
- what could change later as the app grows

## Clean architecture principles

Business logic should not live in Lambda handlers.

Preferred backend flow:

handler -> service -> repository

Handlers should:
- deal with HTTP/API Gateway/Lambda concerns
- parse requests
- call services
- return responses

Services should:
- contain business logic
- be testable without AWS
- avoid direct knowledge of DynamoDB, API Gateway, or Lambda

Repositories should:
- contain database access
- hide DynamoDB implementation details
- allow storage implementation to change later

## AWS learning principles

Every AWS-related step should explain:
- why this AWS service is used
- what the SAA certification angle is
- what the cost implications are
- what security best practices apply
- what operational best practices apply

## Cost principles

The app should stay significantly cheaper than the current 15€/month AITOFIT subscription.

Prefer:
- serverless services
- low idle cost
- simple architecture
- AWS Budgets
- Cost Explorer
- cost allocation tags

Avoid:
- always-on infrastructure
- premature scaling
- unnecessary AI calls
- complex production infrastructure too early

## Development principles

Prefer:
- TypeScript strict mode
- small commits
- small implementation steps
- unit tests for business logic
- shared types between frontend and backend
- clear folder structure
- readable code over clever code

Avoid:
- large handlers
- hidden business logic
- premature abstractions
- too much infrastructure before the MVP proves value


## Learning Workflow

Each technical step should follow this structure:

1. What are we building?
2. What problem does it solve?
3. What architecture principle are we learning?
4. What alternatives exist?
5. How does this relate to AWS and cloud architecture?
6. What is the smallest useful implementation step?
7. How do we verify it?
8. What did we learn?

The goal is not only to build the app, but to understand the architectural reasoning behind every meaningful decision.