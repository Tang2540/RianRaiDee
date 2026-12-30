# Local development with Docker Compose

Install and start Docker Desktop, then run these commands from the repository root in PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set the MySQL passwords and session secret. Google sign-in and S3 profile image uploads also require the corresponding optional credentials. For Google sign-in, register `http://localhost:3000/auth/google/callback` as an authorized redirect URI.

```powershell
docker compose up --build
```

Open http://localhost:5173. The API is available at http://localhost:3000. Compose starts MySQL, waits for it to be ready, and runs the Sequelize migrations before starting the API. The database starts empty and is stored in a Docker volume.

The containers use copies of the source code. After changing code or dependencies, run `docker compose up --build` again. To stop the services, run `docker compose down`; this preserves the database volume. MySQL only uses the passwords from `.env` when the database volume is first initialized, so changing them later does not update existing database users.

This setup is intended for local development. The frontend uses localhost URLs, so it must be opened on the same machine running Docker.
