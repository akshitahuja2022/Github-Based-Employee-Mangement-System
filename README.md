# Git-Based Employee Management System

A simple Employee Management System (CRUD) built with **Node.js, Express and MongoDB**, developed to demonstrate **version control and team collaboration using Git and GitHub**: feature branches, meaningful commits, Pull Requests and a clean history.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup and Installation](#setup-and-installation)
- [API Endpoints](#api-endpoints)
- [Testing the API](#testing-the-api)
- [Git and GitHub Workflow](#git-and-github-workflow)
- [Screenshots](#screenshots)
- [Responsible AI Use](#responsible-ai-use)
- [Author](#author)

## Features

- **Employee registration**: add a new employee with validation and duplicate-email protection
- **Employee listing**: view all employees, with search (name or email) and department filter
- **Update employee**: edit employee details with schema validation
- **Delete employee**: remove an employee record
- Proper HTTP status codes and error messages (`400`, `404`, `409`, `500`)

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Backend framework | Express.js |
| Database | MongoDB with Mongoose |
| Version control | Git and GitHub |

## Project Structure

```
Github-Based-Employee-Mangement-System/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── employeeController.js  # employee registraion
│   └── employeeDelete.controller.js  # delete employee id
│   └── employeeListing.controller.js # fetched all employees 
│   └── employeeUpdate.controller.js  # update employee id
├── models/
│   └── Employee.js            # Mongoose schema
├── routes/
│   └── employee.route.js      # API routes
├── .env               # Sample environment variables
├── .gitignore
├── package.json
├── server.js                  # App entry point
└── README.md
```

## Setup and Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- [Git](https://git-scm.com/)
- A MongoDB database (local MongoDB)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/akshitahuja2022/Github-Based-Employee-Mangement-System.git
   cd Github-Based-Employee-Mangement-System
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create the environment file**
   ```bash
   cp .env
   ```
   Then edit `.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   (Or `npm run dev` if you use nodemon.)


## API Endpoints

Base URL: `/api/employees`

| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| POST | `/api/create` | Register a new employee | `201` | `400` validation |
| GET | `/api/allEmployees` | Fetched All Employees | `200` | `500` |
| PUT | `/api/employees/:id` | Update an employee | `200` | `400`, `404`, `409`, `500` |
| DELETE | `/api/employees/:id` | Delete an employee | `200` | `400`, `404`, `500` |

### Employee schema

| Field | Type | Rules |
|---|---|---|
| name | String | required |
| email | String | required, unique, lowercase |
| phone | String | optional |
| department | String | required |
| designation | String | required |

### Sample request

```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul Sharma","email":"rahul@example.com","phone": "98XXXXXXXX","department":"IT","designation":"Developer"}'
```

## Testing the API

Each feature was tested manually with Postman before merging:

| Test | Expected result |
|---|---|
| POST a valid employee | `201` with the saved document |
| GET all employees | `200` with all records |
| PUT with a valid ID | `200` with updated document |
| DELETE a valid ID | `200` "Employee deleted successfully" |

## Git and GitHub Workflow

The project follows a **feature-branch workflow**. `main` always holds working, reviewed code. Each feature was built on its own branch, pushed to GitHub, and merged through a **Pull Request**.

| Branch | Purpose |
|---|---|
| `main` | Stable production-ready code |
| `feature/project-setup` | Express server, folder structure, MongoDB connection |
| `feature/employee-registration` | Create employee (POST) |
| `feature/employee-listing` | List and get employees (GET) |
| `feature/update-employee` | Update employee (PUT) |
| `feature/delete-employee` | Delete employee (DELETE) |
| `docs/readme-update` | Project documentation |

### Workflow used for every feature

```bash
git checkout main
git pull origin main
git checkout -b feature/<feature-name>
# write code, then commit in small steps
git add <files>
git commit -m "feat: <what changed>"
git push -u origin feature/<feature-name>
# open a Pull Request on GitHub -> merge into main
```

### Commit message convention

| Prefix | Meaning |
|---|---|
| `feat:` | A new feature |
| `fix:` | A bug fix |
| `docs:` | Documentation changes |
| `chore:` | Setup, config, tooling |
| `refactor:` | Code restructuring without behaviour change |

Example: `feat: add update employee controller with validation`

### Useful commands for reviewing the history

```bash
git log --oneline --graph --all   # visual branch and commit history
git branch -a                     # local and remote branches
git remote -v                     # linked GitHub repository
```

### `.gitignore`

The `.gitignore` excludes files that should not be tracked: `node_modules/`, `.env` (secrets), log files, editor folders and OS files. A `.env.example` is committed instead so others know which variables to set.

## Screenshots

> I have attached a Git Screenshot Images folder in this repo

| Evidence | Screenshot |
|---|---|
| Commit history | `Git Screenshots Images/Git History.png` |
| GitHub repository home | `Git Screenshots Images/Github Repo.png` |
| GitHub branches page | `Git Screenshots Images/Git Branches.png` |
| Github Commits | `Git Screenshots Images/Github Commits.png` |
| Github Commands | `Git Screenshots Images/Git commands.png` |

## Responsible AI Use

An AI assistant (Claude) was used as a guide for planning the Git workflow and for drafting code and documentation. All code was written into the repository by the author, run locally, and verified against the test table above before being committed and merged. AI suggestions were reviewed and adjusted rather than copied blindly.

## Project Summary

This project is a Node.js, Express and MongoDB Employee Management System with employee registration, listing, update and delete features. Git was used for version control from the start: a local repository was created with `git init`, a `.gitignore` excluded `node_modules/`, `.env` and logs, and the project was pushed to GitHub as the central remote. Each feature was built on its own branch (`feature/project-setup`, `feature/employee-registration`, `feature/employee-listing`, `feature/update-employee`, `feature/delete-employee`, `docs/readme-update`) with small commits using `feat:`, `docs:` and `chore:` messages. After manual testing, every branch was pushed and merged into `main` through a Pull Request, keeping `main` stable and the history clean. The history was verified with `git log --oneline --graph --all` and the GitHub commits, branches and Pull Requests pages. Git tracked every change locally, and GitHub provided remote storage, branch visibility and the Pull Request workflow.

## Author

**Akshit Ahuja**
GitHub: [@akshitahuja2022](https://github.com/akshitahuja2022) || UI Developer | Spartan Infosoft Pvt. Ltd

---

*Built as part of the "Git-Based Employee Management System: Version Control and Team Collaboration" project.*
