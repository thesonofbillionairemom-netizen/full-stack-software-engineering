
# Umoja Community — System Design Document

## 1. User Stories

The Umoja Community platform will allow users to discover, create, and participate in communities.

1. As a visitor, I want to view available communities so that I can discover groups that interest me.
2. As a visitor, I want to search communities by name so that I can find a specific community easily.
3. As a member, I want to view the details of a community so that I can understand its purpose.
4. As an administrator, I want to create communities so that people with shared interests can connect.
5. As a member, I want to join a community so that I can participate in discussions and activities.
6. As a member, I want to create posts so that I can share information and ideas with other members.
7. As a member, I want to comment on posts so that I can interact with other community members.
8. As an administrator, I want to manage communities so that the platform remains organized.

## 2. Roles

The platform will have two main user roles:

### Admin

An administrator is responsible for managing the platform and its communities.

Responsibilities:
- Create new communities.
- Manage community information.
- Oversee community activities.
- Maintain an organized community environment.

### Member

A member is a registered user who participates in communities.

Responsibilities:
- View available communities.
- Search for communities.
- View community details.
- Join communities.
- Create posts.
- Comment on posts.

## 3. Entities

The system will have five main entities.

### 3.1 User

Represents a person registered on the platform.

Fields:
- id: string
- fullName: string
- email: string
- password: string
- role: Admin or Member
- createdAt: Date

### 3.2 Community

Represents a group created around a shared interest or purpose.

Fields:
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### 3.3 Membership

Represents the relationship between a user and a community.

Fields:
- id: string
- userId: string
- communityId: string
- joinedAt: Date

### 3.4 Post

Represents content shared by a member within a community.

Fields:
- id: string
- title: string
- content: string
- authorId: string
- communityId: string
- createdAt: Date

### 3.5 Comment

Represents a response to a post.

Fields:
- id: string
- content: string
- authorId: string
- postId: string
- createdAt: Date

## 4. API

The API will use REST principles and JSON for request and response data.

All endpoints will use the global `/api` prefix.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=technology | Search communities by name |
| GET | /api/communities/:id | Retrieve a community by ID |
| POST | /api/communities | Create a new community |

### API Behaviour

- GET /api/communities returns a list of communities.
- The optional search query filters communities by name.
- GET /api/communities/:id returns the requested community.
- If a community does not exist, the API returns HTTP 404 Not Found.
- POST /api/communities creates a new community and returns the created record.

### Technology and Architecture

- Backend framework: NestJS
- Programming language: TypeScript
- API architecture: REST
- Data format: JSON
- Week 1 storage: In-memory array inside CommunitiesService
- Planned storage: MongoDB in a future development phase

### Initial Storage Strategy

During Week 1, community records will be stored in an array inside the CommunitiesService.

This means data will be lost whenever the server restarts.

In a future development phase, MongoDB will replace the in-memory storage. The controller will continue communicating with the service, allowing the storage implementation to change without requiring changes to the controller.
