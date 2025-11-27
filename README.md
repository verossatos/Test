# Wiki-Style Web Application MVP

This project is the Minimum Viable Product (MVP) for a wiki-style web application designed for tabletop role-playing games. It features a full-stack, containerized application with a React frontend, a FastAPI backend, and a PostgreSQL database.

The core feature of this MVP is a robust User Roles and Access Control system, which distinguishes between 'gm' (Game Master) and 'player' roles.

## Getting Started

Follow these steps to get the application running locally on your machine.

### Prerequisites

*   Docker
*   Docker Compose

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Create an environment file:**
    Create a `.env` file in the root of the project by copying the example file. This file contains the necessary configuration for the application to run.
    ```bash
    cp .env.example .env
    ```
    You can customize the values in the `.env` file if needed, but the default values are configured to work with the Docker setup.

3.  **Build and run the application:**
    Use Docker Compose to build the images and start the containers for the frontend, backend, and database services.
    ```bash
    docker compose up --build -d
    ```

4.  **Access the application:**
    *   The **React frontend** will be available at [http://localhost:3000](http://localhost:3000).
    *   The **FastAPI backend** will be available at [http://localhost:8000](http://localhost:8000), with the API documentation at [http://localhost:8000/docs](http://localhost:8000/docs).

You can now use the application to register new users, log in, and test the protected endpoints.
