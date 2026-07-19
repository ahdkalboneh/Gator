# Gator RSS Feed Aggregator

Gator is a command-line RSS feed aggregator built with TypeScript, PostgreSQL, and Drizzle ORM.

It allows users to create accounts, follow RSS feeds, continuously fetch new posts from those feeds, and browse the latest posts from feeds they follow.

## Requirements

Before running Gator, make sure you have:

* Node.js installed
* npm installed
* PostgreSQL installed and running

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd gator
```

Install dependencies:

```bash
npm install
```

Create a PostgreSQL database:

```sql
CREATE DATABASE gator;
```

Run database migrations:

```bash
npx drizzle-kit migrate
```

## Configuration

Gator uses a config file located at:

```
~/.gatorconfig.json
```

Create this file with the following format:

```json
{
  "db_url": "postgres://username:password@localhost:5432/gator",
  "current_user_name": ""
}
```

Replace the database URL with your own PostgreSQL connection string.

## Running the Program

Run commands using:

```bash
npm run start <command>
```

## Commands

### Register a user

Creates a new user account:

```bash
npm run start register <username>
```

Example:

```bash
npm run start register ahdka
```

---

### Login

Sets the current active user:

```bash
npm run start login <username>
```

Example:

```bash
npm run start login ahdka
```

---

### Add a feed

Adds a new RSS feed and follows it automatically:

```bash
npm run start addfeed <feed-name> <feed-url>
```

Example:

```bash
npm run start addfeed TechCrunch https://techcrunch.com/feed/
```

---

### List feeds

Displays all available feeds:

```bash
npm run start feeds
```

---

### Follow a feed

Allows the current user to follow an existing feed:

```bash
npm run start follow <feed-url>
```

Example:

```bash
npm run start follow https://hnrss.org/newest
```

---

### Show followed feeds

Displays feeds followed by the current user:

```bash
npm run start following
```

---

### Unfollow a feed

Removes a feed from the user's followed feeds:

```bash
npm run start unfollow <feed-url>
```

Example:

```bash
npm run start unfollow https://hnrss.org/newest
```

---

### Aggregate RSS feeds

Continuously fetches RSS feeds and saves new posts into the database.

```bash
npm run start agg <time-between-requests>
```

Examples:

```bash
npm run start agg 10s
```

```bash
npm run start agg 1m
```

The aggregator runs continuously until stopped with:

```
Ctrl + C
```

---

### Browse posts

Displays the latest posts from feeds followed by the current user.

```bash
npm run start browse
```

You can optionally provide a limit:

```bash
npm run start browse 10
```

## Example RSS Feeds

You can test the aggregator with:

* Hacker News:

```
https://hnrss.org/newest
```

* TechCrunch:

```
https://techcrunch.com/feed/
```

## Technologies Used

* TypeScript
* Node.js
* PostgreSQL
* Drizzle ORM
* Fast XML Parser
* RSS feeds
* CLI application architecture

## Project Features

* User authentication and management
* RSS feed management
* Follow/unfollow feed system
* Background RSS feed aggregation loop
* Automatic post storage
* Browse latest posts from followed feeds
* PostgreSQL relational database design
