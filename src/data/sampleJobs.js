// Made-up job descriptions for the fit check. The last one is a bad fit on
// purpose, to show the tool will say no.
export const sampleJobs = [
    {
        id: 'backend',
        label: 'Backend intern',
        text: `Backend Engineering Intern

What you’ll do
- Build and document REST APIs in Node.js and TypeScript
- Design PostgreSQL schemas and tune slow queries
- Add background jobs on a Redis-backed queue

Requirements
- Currently pursuing a degree in Computer Science or similar
- Solid data structures and algorithms
- Comfortable with Git and code reviews
- 6 months of internship experience

Nice to have
- Docker and CI/CD
- Kafka
- Some Go`,
    },
    {
        id: 'ai-platform',
        label: 'AI platform intern',
        text: `AI Platform Intern

You will work on the services behind our LLM features.

Requirements
- Python and FastAPI
- Experience building with LLMs, including retrieval (RAG) and vector databases
- You have written evals for an LLM product and know why they are hard
- You think about prompt injection and guardrails
- Message queues and async processing

Nice to have
- LangGraph or another agent framework
- Fine-tuning with LoRA
- PyTorch
- Kubernetes in production`,
    },
    {
        id: 'security',
        label: 'Security engineer',
        text: `Product Security Engineer

What you bring
- 2+ years in application security
- Hands-on with SAST and DAST tools such as Semgrep and ZAP
- Can automate security checks in CI/CD, ideally GitHub Actions
- Python for tooling
- Supply chain security: SBOMs, signing, provenance
- Penetration testing with Burp Suite
- Terraform and AWS IAM

Bonus
- Kubernetes admission control
- SOC 2 or ISO 27001`,
    },
    {
        id: 'ios',
        label: 'Lead iOS engineer',
        text: `Lead iOS Engineer

Requirements
- 7+ years building iOS apps
- Expert in Swift and SwiftUI
- Shipped several apps to the App Store
- Experience leading a team of 4 or more
- Strong opinions on mobile architecture and Xcode build times
- Comfortable with REST APIs

Nice to have
- Kotlin
- GraphQL`,
    },
];
