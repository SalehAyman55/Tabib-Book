# API Documentation

Base URL (local): `http://localhost:3000`

Authenticated requests must include:

```
Authorization: Bearer <token>
```

The token is returned from `/user/register` or `/user/signin` and encodes `{ id, name, email, role }` (`role` is `user` or `admin`).

Standard error response shape (from the centralized error handler):

```json
{ "message": "Human readable error message" }
```

---

## User / Auth — `/user`

### POST `/user/register`
Register a new user (always created with role `user`).

**Body**
```json
{ "name": "Ali Hassan", "email": "ali@example.com", "password": "secret123" }
```

**Responses**
- `201` `{ "message": "User registered successfully", "token": "<jwt>" }`
- `400` name/email/password missing or invalid, or email already registered

### POST `/user/signin`
**Body**
```json
{ "email": "ali@example.com", "password": "secret123" }
```

**Responses**
- `200` `{ "message": "Login successful", "token": "<jwt>" }`
- `401` invalid email or password

---

## Departments — `/departments`

| Method | Path                  | Auth          | Body / Notes |
|--------|-----------------------|---------------|--------------|
| POST   | `/addDepartments`     | admin         | `multipart/form-data`: `name`, `description`, `image` (file) |
| GET    | `/allDepartments`     | public        | — |
| GET    | `/count`              | public        | `{ "count": number }` |
| PUT    | `/:id`                | admin         | `multipart/form-data`, all fields optional |
| DELETE | `/:id`                | admin         | fails with `400` if doctors are still assigned to it |

Status codes used: `200`, `201`, `400`, `401`, `403`, `404`.

---

## Doctors — `/doctors`

| Method | Path                            | Auth   | Body / Query / Notes |
|--------|----------------------------------|--------|------------------------|
| POST   | `/addDoctors`                    | admin  | `multipart/form-data`: `name`, `department` (id), `description`, `experienceYears`, `image` (file) |
| GET    | `/allDoctors`                    | public | Returns all doctors, populated with department |
| GET    | `/search`                        | public | Query: `search`, `department`, `page` (default 1), `limit` (default 6, max 50) |
| GET    | `/count`                         | public | `{ "count": number }` |
| GET    | `/byDepartment/:departmentId`    | public | Doctors in one department |
| GET    | `/:id`                           | public | Single doctor, populated with department |
| PUT    | `/:id`                           | admin  | `multipart/form-data`, all fields optional |
| DELETE | `/:id`                           | admin  | fails with `400` if the doctor has existing appointments |

`GET /search` response shape:
```json
{
  "doctors": [ /* ... */ ],
  "totalDoctors": 12,
  "totalPages": 2,
  "currentPage": 1,
  "limit": 6
}
```

---

## Appointments — `/appointments`

| Method | Path                          | Auth              | Body / Notes |
|--------|-------------------------------|-------------------|--------------|
| POST   | `/createAppointment`          | user (logged in)  | `{ "doctor": "<id>", "date": "2026-10-01T10:00:00.000Z", "reason": "..." }`. Date must be in the future. |
| GET    | `/myAppointments`             | user (logged in)  | Returns the caller's own appointments |
| GET    | `/allAppointments`            | admin             | Returns every appointment, with user + doctor + department populated |
| PUT    | `/updateAppointment/:id`      | owner or admin    | `{ "date": "...", "reason": "..." }` |
| DELETE | `/deleteAppointment/:id`      | owner or admin    | — |

Ownership rule: a non-admin user gets `403` if they try to update/delete another user's appointment.

---

## Static files

`GET /uploads/<filename>` — serves uploaded doctor/department images.

---

## HTTP status codes used across the API

| Code | Meaning |
|------|---------|
| 200  | Success |
| 201  | Resource created |
| 400  | Validation error / bad request |
| 401  | Missing/invalid credentials or token |
| 403  | Authenticated but not authorized for this action |
| 404  | Resource not found |
| 500  | Internal server error |
