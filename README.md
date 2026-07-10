# FlyRank AI x Micronaut

```
  _____ _               _             ___              
 |  ___| | _____      _(_)_ __   ___|  _ \ _ __ _____  __
 | |_  | |/ _ \ \ /\ / / | '_ \ / _ \ |_) | '__/ _ \ \/ /
 |  _| | | (_) \ V  V /| | | | |  __/  __/| | | (_) >  < 
 |_|   |_|\___/ \_/\_/ |_|_| |_|\___|_|   |_|  \___/_/\_\
                  powered by Micronaut 5.0.4
```

## What is this

A minimal backend server built with Micronaut. Two JSON endpoints, that's it. No database, no auth, no extra layers. Just a server that answers requests.

This is assignment BE-01 for the Backend AI Engineering track at FlyRank AI (Week 1).

## Endpoints

| Method | Path      | Description                          |
|--------|-----------|--------------------------------------|
| GET    | /student  | Returns student info as JSON         |
| GET    | /status   | Returns server status as plain text  |

## How to run

You need Java 25 and the Maven wrapper (already included).

```bash
# Windows
set JAVA_HOME=C:\Program Files\Java\jdk-25.0.3
mvnw.bat mn:run

# Linux / Mac
export JAVA_HOME=/path/to/jdk-25
./mvnw mn:run
```

The server starts on `http://localhost:8080`. It watches for file changes and restarts automatically.

## Testing with curl

```bash
curl http://localhost:8080/student
curl http://localhost:8080/status
```

Pretty-print the JSON:

```bash
# Linux / Mac
curl -s http://localhost:8080/student | python3 -m json.tool

# Windows PowerShell
curl.exe -s http://localhost:8080/student | ConvertFrom-Json | ConvertTo-Json
```

## Testing in browser

Open these URLs in your browser:

- http://localhost:8080/student
- http://localhost:8080/status

## Tech stack

- Micronaut 5.0.4
- Java 25
- Maven
- Netty (HTTP server)
- Jackson (JSON)
- JUnit 5 (tests)

## Project structure

```
src/main/java/dev/hamza/
  Application.java                    -- entry point
  controllers/
    ServerController.java             -- GET /status
    StudentController.java            -- GET /student
    studentData.java                  -- record for student response
```
