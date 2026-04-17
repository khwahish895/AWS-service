# 🏗️ FinTrack Pro: AWS Architecture & Deployment Guide

This document outlines the production-ready AWS architecture for FinTrack Pro, designed for scalability, security, and high availability.

---

## 🌐 System Architecture

```mermaid
graph TD
    User([User Browser]) --> CF[Amazon CloudFront CDN]
    CF --> S3[Amazon S3 Static Hosting]
    User --> ALB[AWS Application Load Balancer]
    ALB --> ASG[EC2 Auto-Scaling Group]
    subgraph VPC [Private VPC]
        ASG --> RDS[(Amazon RDS PostgreSQL)]
        ASG --> Cache[(Amazon ElastiCache Redis)]
    end
    ASG --> CW[Amazon CloudWatch Logging]
    ASG --> SM[AWS Secrets Manager]
```

### 1. Frontend Layer
*   **Storage:** Amazon S3 (Static Website Hosting).
*   **CDN:** Amazon CloudFront for global low-latency delivery and SSL termination.
*   **DNS:** AWS Route 53 for custom domain mapping.

### 2. Backend Layer
*   **Compute:** AWS EC2 instances managed by an **Auto-Scaling Group (ASG)** to handle traffic spikes.
*   **Routing:** Application Load Balancer (ALB) to distribute traffic across multiple Availability Zones (AZs).
*   **Environment:** Node.js (Express) running on Amazon Linux 2023.

### 3. Data Layer
*   **Database:** Amazon RDS (PostgreSQL) with Multi-AZ deployment for failover capability.
*   **Caching:** Amazon ElastiCache (Redis) for session management and API response caching.

### 4. Security & DevOps
*   **IAM:** Strict Principle of Least Privilege for all service roles.
*   **Secrets:** AWS Secrets Manager for storing JWT secrets and Database credentials.
*   **Monitoring:** CloudWatch for real-time logs and performance metrics.

---

## 🔄 CI/CD Pipeline (AWS CodePipeline)

1.  **Source:** GitHub Repository (Triggers on `push` to `main`).
2.  **Build:** AWS CodeBuild (Runs `npm install`, `npm run build`, and `npm test`).
3.  **Deploy:**
    *   **Frontend:** Uploads `./dist` to S3 and invalidates CloudFront cache.
    *   **Backend:** Updates EC2 instances via AWS CodeDeploy (Rolling updates).

---

## 🚀 Step-by-Step Deployment Guide

### Phase 1: Infrastructure Setup
1.  Create an S3 bucket and enable static hosting.
2.  Setup CloudFront distribution pointing to the S3 bucket.
3.  Launch an RDS PostgreSQL instance in a private subnet.
4.  Configure VPC Security Groups (RDS allows traffic ONLY from EC2).

### Phase 2: Backend Deployment
1.  Create an IAM Role for EC2 with `SecretsManagerReadWrite` and `CloudWatchLogs` permissions.
2.  Configure an Launch Template with UserData to install Node.js and pull the code.
3.  Attach the EC2 instances to the ALB.

### Phase 3: Automation
1.  Connect GitHub to AWS CodePipeline.
2.  Create a `buildspec.yml` file in the root.
3.  Run the pipeline and verify the live deployment.

---

## 📈 Future Scalability
*   **Serverless Migration:** Move Express routes to **AWS Lambda** via API Gateway for cost optimization.
*   **WAF:** Add AWS WAF to CloudFront to protect against SQL Injection and DDoS.
*   **Global Expansion:** Enable RDS Global Database for sub-second latency in other regions.
