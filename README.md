# Todo FullStack
Angular 22.3.0 + Spring Boot 4.2.0 + Java 21 + PostgreSQL.

## التشغيل على Windows
1. فك الضغط وافتح مجلد Todo-FullStack في VS Code.
2. إذا لم يكن PostgreSQL مثبتاً، نزله من https://www.postgresql.org/download/windows/ (مع pgAdmin). اختر port 5432 وتذكر كلمة مرور postgres.
3. في pgAdmin افتح السيرفر ثم Databases، أنشئ قاعدة اسمها todo_db (أو نفذ database/create-database.sql في Query Tool متصل بقاعدة postgres). لا حاجة لإنشاء جدول todos يدوياً.
4. افتح Terminal من المجلد الرئيسي ونفذ:
   ```powershell
   cd backend
   .\mvnw.cmd
   ```
   هذا الملف مشغل مخصص للمشروع، يطلب كلمة مرور PostgreSQL ويستخدم Maven المثبت أو ينزله مع فحص SHA512. لا تكتب spring-boot:run مرة ثانية. إذا كان اسم المستخدم أو المنفذ مختلفاً اضبط DB_USER أو DB_URL قبل التشغيل. كلمة المرور لا تحفظ في ملفات المشروع.
5. بعد ظهور Started TodoBackendApplication افتح http://localhost:8080/api/todos وتوقع [] إذا كانت القاعدة فارغة.
6. افتح Terminal جديد من المجلد الرئيسي ونفذ:
   ```powershell
   cd frontend
   .\run.cmd
   ```
   أو npm install ثم npm start -- --open. افتح http://localhost:4200. اترك السيرفرين شغالين.

## خيار Docker (بديل عن تثبيت PostgreSQL، وليس مطلوباً)
إذا كان Docker Desktop مثبتاً، من المجلد الرئيسي في PowerShell اضبط $env:DB_PASSWORD بكلمة مرور محلية ثم docker compose up -d. لا تشغل PostgreSQL محلياً على نفس المنفذ. استخدم نفس كلمة المرور في مشغل backend. البيانات تبقى في volume؛ لا تستخدم down -v إن أردت حفظها.

## Architecture
AppComponent -> TodoListComponent -> TodoItemComponent. TodoList uses TodoService -> HttpClient -> /api/todos via Angular dev proxy -> TodoController -> Java TodoService -> TodoRepository -> PostgreSQL. Signals update the UI when HTTP returns successfully. PostgreSQL retains tasks across refreshes and server restarts.

| Method | Path | Body | Success |
|---|---|---|---|
| GET | /api/todos | - | 200 |
| POST | /api/todos | {"title":"Study"} | 201 |
| PATCH | /api/todos/{id} | {"completed":true} | 200 |
| DELETE | /api/todos/{id} | - | 204 |

## الاختبار
- Add task; title clears only after success. Blank titles rejected.
- Toggle completed twice; style and count change.
- Delete: cancel first, then confirm. Refresh and restart backend to verify persistence.
- Stop backend and retry to check error display.
- Optional title editing, searching, filtering and sorting are not included; completion status is the required Update operation.

The archive contains source and configuration, not installed dependencies. Build/runtime verification requires internet for initial dependencies and a running PostgreSQL server; it was not executed in the preparation environment.
