# API Reference

Base URL: `http://localhost:8080` (adjust for deployment).

- **API prefix:** `/api`
- **Auth:** `Authorization: Bearer <token>` unless marked public.

## Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/login` | No | Login; returns JWT and user (`dashboard_route`, etc.) |
| POST | `/api/register` | No | Student registration (JSON or multipart) |

## Users

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/users` | Yes | List users |
| POST | `/api/admin/onboard` | Yes | Create authority / staff user |
| POST | `/api/users/{id}/approve` | Yes | Approve student |
| PUT | `/api/admin/users/{id}` | Yes | Update user |
| DELETE | `/api/admin/users/{id}` | Yes | Delete user |

## RBAC

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/public/departments` | No | List departments |
| GET | `/api/public/credential-types` | No | List credential types |
| GET | `/api/admin/roles` | Yes | List roles |
| POST | `/api/admin/roles` | Yes | Create role |
| PUT | `/api/admin/roles/{id}` | Yes | Update role |
| DELETE | `/api/admin/roles/{id}` | Yes | Delete role |
| GET | `/api/admin/departments` | Yes | List departments |
| POST | `/api/admin/departments` | Yes | Create |
| PUT | `/api/admin/departments/{id}` | Yes | Update |
| DELETE | `/api/admin/departments/{id}` | Yes | Delete |
| GET | `/api/admin/credential-types` | Yes | List credential types |
| POST | `/api/admin/credential-types` | Yes | Create |
| PUT | `/api/admin/credential-types/{id}` | Yes | Update |
| DELETE | `/api/admin/credential-types/{id}` | Yes | Delete |
| GET | `/api/issuer/credential-types` | Yes | Issuer’s allowed types |

## Certificates

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/certificates/issue` | Yes | Issue (JSON body with base64 file + metadata) |
| GET | `/api/certificates` | Yes | List all |
| GET | `/api/certificates/student/{student_id}` | Yes | Student’s certs (JWT student; **active only**, no revoked) |
| GET | `/api/certificates/issuer` | Yes | Issuer’s certs |
| GET | `/api/certificates/verify/{cert_id}` | No | Verify |
| POST | `/api/certificates/{cert_id}/revoke` | Yes | Revoke (issuer or admin) |
| DELETE | `/api/certificates/{cert_id}` | Yes | Delete |
| GET | `/api/certificates/test-ipfs` | No | IPFS check |
| GET | `/api/public/student/{student_id}` | No | Public profile + certs |

## Credentials (legacy)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/credentials` | Yes | List |
| POST | `/api/credentials/issue` | Yes | Issue legacy credential |

## Dashboard

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/dashboard/stats` | Yes | Aggregate stats |
| GET | `/api/dashboard/students/{id}` | Yes | Student by Mongo user id |
| GET | `/api/dashboard/students/{student_id}/credentials` | Yes | Student credentials bundle |

## Bulk data

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/courses` | Yes | Upload courses |
| POST | `/api/result-details` | Yes | Upload result rows |

## Health

| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/health` | No |
