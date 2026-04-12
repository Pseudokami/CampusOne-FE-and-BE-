# 📚 API Endpoints Explained

## Understanding Each Endpoint

---

## 1. GET /api/subjects

### Purpose:
Show **ALL available subjects** in the course catalog (for browsing/reference)

### Uses:
- `subjects` table only

### Returns:
```json
[
  {
    "id": "...",
    "subjectCode": "CS101",
    "subjectTitle": "Introduction to Programming",
    "description": "Learn basic programming...",
    "units": 3,
    "semester": "First Semester",
    "schoolYear": "2025-2026"
  }
]
```

### Use Case:
- Student wants to browse all available subjects
- Admin wants to see the course catalog
- Display in "Subjects" page

---

## 2. GET /api/enrollment/offerings

### Purpose:
Show **subjects assigned to student's program** (what they can actually enroll in)

### Uses:
- `curriculum` table (filtered by program + year level)
- `class_assignments` table (for schedule/room/slots)
- `subjects` table (for subject details)

### Query Parameters:
- `studentId` - To get student's program
- OR `program` + `yearLevel` - Direct filter

### Returns:
```json
[
  {
    "id": "...",
    "subject_id": "...",
    "subjectCode": "CS101",
    "subjectTitle": "Introduction to Programming",
    "units": 3,
    "term": "First Term",
    "section": "A",
    "schedule": "MWF 10:00-11:00 AM",
    "room": "Room 301",
    "slotsTotal": 40,
    "slotsTaken": 15,
    "isFull": false,
    "hasAssignment": true
  }
]
```

### Logic:
1. Get student's program and year level
2. Query `curriculum` table for subjects assigned to that program/year
3. Get `class_assignments` for those subjects (schedule, room, slots)
4. Count enrollments to show available slots
5. Return only subjects the admin assigned to their program

### Use Case:
- Student goes to enrollment page
- Shows only subjects they're supposed to take
- Based on their program curriculum

---

## 3. GET /api/enrollment/status/:studentId

### Purpose:
Check if student is **already enrolled** (to prevent duplicate enrollment)

### Uses:
- `class_enrollments` table
- `class_assignments` table (for details)
- `subjects` table (for subject info)

### Returns:
```json
{
  "isEnrolled": true,
  "enrollmentCount": 5,
  "totalUnits": 15,
  "enrollments": [
    {
      "id": "...",
      "status": "enrolled",
      "enrolledAt": "2025-04-11T...",
      "classAssignmentId": "...",
      "subject": {
        "code": "CS101",
        "name": "Introduction to Programming",
        "units": 3
      },
      "section": "A",
      "schedule": "MWF 10:00-11:00 AM",
      "room": "Room 301"
    }
  ]
}
```

### Logic:
1. Query `class_enrollments` for this student
2. Filter by `enrollment_status = 'enrolled'`
3. Get class assignment and subject details
4. Calculate total units
5. Return enrollment status and details

### Use Case:
- Check if student already enrolled this term
- Show student's current enrollments
- Display on dashboard or enrollment page
- Prevent duplicate enrollment

---

## 4. POST /api/enrollment/submit

### Purpose:
**Enroll student** in selected class assignments

### Uses:
- Inserts into `class_enrollments` table
- Validates against `class_assignments` (capacity check)

### Request Body:
```json
{
  "studentId": "uuid-here",
  "classAssignmentIds": [
    "class-assignment-id-1",
    "class-assignment-id-2",
    "class-assignment-id-3"
  ]
}
```

### Returns:
```json
{
  "success": true,
  "message": "Successfully enrolled in classes",
  "enrollments": [
    {
      "id": "...",
      "enrollment_status": "enrolled",
      "enrolled_at": "2025-04-11T...",
      "class_assignments": {
        "section": "A",
        "schedule": "MWF 10:00-11:00 AM",
        "room": "Room 301",
        "subjects": {
          "code": "CS101",
          "name": "Introduction to Programming",
          "units": 3
        }
      }
    }
  ],
  "count": 3
}
```

### Logic:
1. Validate input (studentId, classAssignmentIds)
2. Check if student already enrolled in these classes
3. Check class capacity (max_students vs current enrollments)
4. If all checks pass, insert into `class_enrollments`
5. Return success with enrollment details

### Validations:
- ✅ Student not already enrolled in these classes
- ✅ Classes not full (slots available)
- ✅ Valid student ID and class assignment IDs

### Use Case:
- Student selects subjects on enrollment page
- Clicks "Enroll" button
- Creates enrollment records
- Student is now enrolled

---

## 📊 Data Flow Example

### Scenario: Student enrolls in subjects

**Step 1:** Student logs in
- Frontend gets `studentId` from auth

**Step 2:** Student goes to enrollment page
- Frontend calls `GET /api/enrollment/offerings?studentId=...`
- Backend queries `curriculum` for student's program
- Returns subjects assigned to their program (e.g., CS101, CS102, MATH101)

**Step 3:** Student sees available subjects
- Shows schedule, room, available slots
- Only shows subjects from their curriculum

**Step 4:** Student selects subjects
- Checks boxes for CS101 Section A, CS102 Section B

**Step 5:** Student clicks "Enroll"
- Frontend calls `POST /api/enrollment/submit`
- Body: `{ studentId: "...", classAssignmentIds: ["...", "..."] }`

**Step 6:** Backend validates
- ✅ Student not already enrolled
- ✅ Classes not full
- ✅ Inserts into `class_enrollments`

**Step 7:** Success!
- Student is now enrolled
- Can view enrollment status with `GET /api/enrollment/status/:studentId`

---

## 🔍 Key Differences

### /api/subjects vs /api/enrollment/offerings

| Endpoint | Purpose | Data Source | Filter |
|----------|---------|-------------|--------|
| `/api/subjects` | Browse all subjects | `subjects` table | None (all subjects) |
| `/api/enrollment/offerings` | Enroll in assigned subjects | `curriculum` + `class_assignments` | Student's program + year |

**Example:**
- `/api/subjects` returns 100 subjects (entire catalog)
- `/api/enrollment/offerings` returns 8 subjects (only what student should take)

---

## 🎯 Summary

1. **GET /api/subjects** = Browse course catalog (all subjects)
2. **GET /api/enrollment/offerings** = See what you can enroll in (curriculum-based)
3. **GET /api/enrollment/status/:studentId** = Check if already enrolled
4. **POST /api/enrollment/submit** = Enroll in selected classes

---

## 🔧 Tables Used

| Endpoint | Tables |
|----------|--------|
| GET /api/subjects | `subjects` |
| GET /api/enrollment/offerings | `curriculum`, `class_assignments`, `subjects` |
| GET /api/enrollment/status/:studentId | `class_enrollments`, `class_assignments`, `subjects` |
| POST /api/enrollment/submit | `class_enrollments` (insert), `class_assignments` (validate) |

---

**All endpoints have been updated to use the correct tables!** 🎉
