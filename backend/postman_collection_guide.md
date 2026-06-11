# F1 Racing API Postman Testing Guide

This guide describes how to import the generated Postman collection and run tests on all backend API routes.

## How to Import the Collection

1. Open **Postman**.
2. Click **Import** in the top-left corner.
3. Select the file: [F1_Racing_API.postman_collection.json](file:///C:/Users/hp/.gemini/antigravity/brain/0ecf9488-00ab-4a7b-bca8-c896b7d51323/F1_Racing_API.postman_collection.json) and import it.

## Setting Up Variables

The collection relies on two variables:
1. `base_url`: Points to the local Node.js Express server. By default, this is `http://localhost:5000`.
2. `auth_token`: Holds the active JWT token. The login requests inside this collection have a **Test Script** configured to automatically set the `auth_token` variable in Postman global environments upon a successful login.

---

## Testing Each Endpoint (Step-by-Step)

### 1. User Authentication Flow
*   **Register User** (`POST {{base_url}}/api/auth/register`):
    *   **Body Type**: JSON.
    *   **Action**: Sends new user details.
    *   **Test**: Verify the response status is `201 Created` and it returns user info.
*   **Login User** (`POST {{base_url}}/api/auth/login`):
    *   **Body Type**: JSON.
    *   **Action**: Sends registered credentials.
    *   **Test**: Verify the response contains `token`. Postman will save this token to the global `auth_token` variable.
*   **Get User Profile** (`GET {{base_url}}/api/auth/profile`):
    *   **Authentication**: Bearer Token (`{{auth_token}}`).
    *   **Test**: Verify it returns the user’s details (excluding password) and their favorite drivers/teams list.

### 2. Standings & Calendar (Public Read-Only)
*   **Get All Drivers** (`GET {{base_url}}/api/drivers`):
    *   **Action**: Retrieves all seeded drivers.
    *   **Test**: Assert they are ordered by `points` descending. Copy a driver's `_id` to test single driver endpoints.
*   **Get All Teams** (`GET {{base_url}}/api/teams`):
    *   **Action**: Retrieves all seeded constructor teams.
    *   **Test**: Assert they are ordered by `points` descending. Copy a team's `_id`.
*   **Get All Races** (`GET {{base_url}}/api/races`):
    *   **Action**: Retrieves the race calendar.
    *   **Test**: Assert they are ordered by `round` or `date`.
*   **Get All News** (`GET {{base_url}}/api/news`):
    *   **Action**: Retrieves news posts.
    *   **Test**: Assert they are sorted by `publishedAt` descending.

### 3. Favorites Flow (Requires Regular User Login)
*   **Add Favorite Driver** (`POST {{base_url}}/api/favorites/drivers/:driverId`):
    *   **Params**: Replace `:driverId` with a copied driver ID.
    *   **Action**: Adds the driver to your favorites list.
    *   **Test**: Call "Get User Profile" or "Get Favorites List" to confirm it is saved.
*   **Remove Favorite Driver** (`DELETE {{base_url}}/api/favorites/drivers/:driverId`):
    *   **Action**: Removes a driver from favorites.
*   **Add Favorite Team** (`POST {{base_url}}/api/favorites/teams/:teamId`):
    *   **Action**: Adds a team to favorites.

### 4. Admin Operations (Requires Admin Login)
To test admin operations, you must first log in using the **Login Admin** request (credentials: `admin@f1.com` / `admin123`) to refresh the `auth_token` with admin clearance.

*   **Get Dashboard Stats** (`GET {{base_url}}/api/admin/stats`):
    *   **Test**: Verify it returns counts of users, drivers, teams, races, and news.
*   **Create Driver** (`POST {{base_url}}/api/drivers`):
    *   **Body Type**: JSON.
    *   **Action**: Creates a driver. Ensure the `team` field contains a valid team `_id` from the database.
*   **Update/Delete Driver** (`PUT` / `DELETE`):
    *   Use the generated driver ID to verify update and delete queries.
