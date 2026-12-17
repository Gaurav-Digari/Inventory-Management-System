# Inventory Management System

A terminal-based Inventory Management System built using core Node.js and JavaScript. It allows users to manage products, track stock levels and calculate inventory statistics with persistent JSON file storage.

## Features

- Add, display, search, update and delete products.
- Restock and sell products.
- Track low-stock products.
- Calculate total inventory value.
- Sort products by price.
- Interactive terminal menu and formatted tables.
- Input validation and error handling.
- Persistent JSON file storage.

## Tech Stack

- Node.js
- JavaScript (ES6+)
- File System (fs)
- Path Module
- Readline Module
- JSON
- Async/Await

## Project Structure

```text
Inventory-Management-System/
├── data/
│   └── products.json
├── modules/
│   ├── inventory.js
│   ├── product.js
│   └── productOperations.js
├── index.js
├── package.json
├── .gitignore
└── README.md
```

## Installation and Usage

**1. Clone the repository**

```bash
git clone https://github.com/Gaurav-Digari/Inventory-Management-System.git
```

**2. Navigate to the project directory**

```bash
cd Inventory-Management-System
```

**3. Run the application**

```bash
node index.js
```

Make sure Node.js is installed on your system. No external dependencies are required.

## Concepts Implemented

- CRUD operations
- Modular programming
- Asynchronous file operations
- JavaScript array methods
- Command-line interface
- Data persistence
- Error handling

## Future Improvements

- Express.js REST API
- MongoDB integration
- Web-based user interface
- Sales and transaction history