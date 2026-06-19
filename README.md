# Movie Search App

## Overview

Movie Search App is a React-based web application that allows users to search for movies using the OMDB API, view detailed movie information, and manage a personal watchlist.

## Features

* Search movies by title
* View movie posters, titles, and release years
* Fetch detailed movie information in a modal
* Close modal using backdrop click or Escape key
* Add movies to a watchlist
* Remove movies from a watchlist
* Persist watchlist using localStorage
* Toggle between Search View and Watchlist View
* Visual indicator for movies already added to the watchlist
* Responsive user interface

## Tech Stack

* React (Vite)
* JavaScript (ES6+)
* CSS3
* OMDB API

## Installation

1. Clone the repository

```bash
git clone <your-repository-url>
```

2. Navigate to the project folder

```bash
cd movie-search-app
```

3. Install dependencies

```bash
npm install
```

4. Configure OMDB API key

Create or update:

```text
src/config/config.js
```

Add:

```js
export const API_KEY = "YOUR_OMDB_API_KEY";
```

5. Run the development server

```bash
npm run dev
```

6. Open in browser

```text
http://localhost:5173
```

## Project Structure

src
├── components
├── services
├── config
├── App.jsx
├── App.css
└── main.jsx

## Future Improvements

* Debounced search
* Movie type filters
* Sorting by year
* React.memo optimization
* Improved mobile experience

## Author

Manikonda Jaya Bhargav
