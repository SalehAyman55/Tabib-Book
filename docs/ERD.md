# Database Design (ERD)

MongoDB / Mongoose, 4 collections.

```mermaid
erDiagram
    USER ||--o{ APPOINTMENT : books
    DOCTOR ||--o{ APPOINTMENT : receives
    DEPARTMENT ||--o{ DOCTOR : employs

    USER {
        ObjectId _id
        string name
        string email "unique"
        string password "hashed, select:false"
        string role "user | admin"
    }

    DEPARTMENT {
        ObjectId _id
        string name "unique"
        string description
        string image
    }

    DOCTOR {
        ObjectId _id
        string name
        ObjectId department FK
        string image
        string description
        number experienceYears
    }

    APPOINTMENT {
        ObjectId _id
        ObjectId user FK
        ObjectId doctor FK
        date date
        string reason
    }
```

## Relationships

- **Department → Doctor** (one-to-many): each doctor belongs to exactly one department (`Doctor.department` references `Departments`). A department can't be deleted while it still has doctors.
- **Doctor → Appointment** (one-to-many): each appointment is for one doctor. A doctor can't be deleted while they still have appointments.
- **User → Appointment** (one-to-many): each appointment belongs to the user who booked it (`Appointment.user`).

## Notes on design choices

- `password` uses `select: false` so it's never returned by default in queries; it's only pulled explicitly (with `.select("+password")`) during sign-in.
- `role` is an enum (`user` / `admin`) on the `User` document rather than a separate roles collection, since the app only needs two fixed roles.
- Doctor/department images are stored as filenames on disk (served from `/uploads`) rather than as binary data in MongoDB, keeping documents small.
