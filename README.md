Fieldguide: GMO Crop Catalogue and Enquiry System

A web application for exploring examples of genetically modified (GMO) crops, their traits and their uses, and for sending crop-specific questions that are saved in a database.

Course unit: Web Design and Application Development
Institution: Bugema University, School of Science and Technology, Department of Computing and Informatics
Student: Nalunkuuma Annie
 Registration number:26/BLI/BU/R/1002
 2026/2027 Academic year


The problem

Information about GMO crops is spread across many sources, so a student has to check several places to learn which crop has which trait and what it is used for. Fieldguide brings the crop name, trait, common uses and source links into one searchable catalogue, and gives visitors a structured way to ask questions about a crop.

Objectives

General objective: to develop an educational web application for exploring GMO crop examples and recording enquiries.

Specific objectives:

Present four crops (maize, soybean, canola and papaya) with images, traits and uses on reusable catalogue cards.
Make information easy to find with text search, category filters and expandable details.
Record crop-specific enquiries in a relational database and return a reference after each successful submission.
Work on screens of different sizes and without internet, using a responsive layout and locally stored images, styles and scripts.
Features
Catalogue of four crops with image, trait, uses and expandable details
Combined text search and category filter (All, Grains, Oilseeds, Fruit) with a live count and an empty-state message
"Ask about" link on each card that preselects the crop in the enquiry form
Enquiry form with browser validation and server-side validation
Enquiries saved to MySQL, with a reference such as FG-1 returned to the visitor
Clear error messages, including when the database is unavailable
Responsive layout, keyboard focus styles, labelled form fields and image descriptions
A defense guide page (defense.html) with questions, diagrams, a demo sequence, a test matrix and a marksheet walkthrough
Technologies
Technology	Purpose
HTML5	Semantic page structure, form labels, built-in validation
CSS3	Grid, Flexbox and media queries for a responsive layout without a framework
JavaScript	Search and filtering, card rendering, form submission with fetch
PHP 7.4+ with PDO	Server-side validation and prepared SQL statements
MySQL / MariaDB	Stores crops and enquiries with keys and relationships
XAMPP, phpMyAdmin	Local server and database inspection
Visual Studio Code	Code editing
Project structure
gmo-fieldguide/
├── index.html           Homepage, catalogue controls and enquiry form
├── defense.html         Defense questions, diagrams, demo steps, test matrix
├── api.php              Validates the form, inserts a row, returns JSON
├── config.php           PDO database connection settings
├── database.sql         Creates the database, two tables, foreign key, seed crops
├── START_HERE.txt       Short setup notes
├── assets/
│   ├── style.css        Layout, colours, typography, responsive styles
│   ├── app.js           Crop data, search, filters, card rendering, form submission
│   ├── architecture.svg System architecture diagram
│   ├── relationship.svg Database relationship diagram
│   └── *.jpg            Hero and crop images
└── docs/                Defense document and screenshots
How it works
The browser loads index.html. app.js draws the crop cards and updates them as the visitor searches or filters.
When the visitor submits the form, app.js sends the data to api.php with an HTTP POST.
api.php validates the input and uses PDO to insert one row into the enquiries table with a prepared statement.
PHP replies with JSON. On success it returns {"reference": "FG-<id>"}, otherwise {"message": "..."} with a status code (405, 422 or 503).
app.js shows the reference or the error message.
Database

Database name: fieldguide_gmo

Table	Columns
crops	id (primary key), name, category
enquiries	id (primary key, auto-increment), crop_id (foreign key to crops.id), visitor_name, email, question, created_at

One crop can have many enquiries. The foreign key stops an enquiry being saved for a crop that does not exist. Both tables use the InnoDB engine.

Setup (Windows with XAMPP)
Install XAMPP with Apache, MySQL, PHP and phpMyAdmin.
Download or clone this repository and place the folder in C:\xampp\htdocs\gmo-fieldguide (the file index.html must be directly inside it).
Open the XAMPP Control Panel and start MySQL. Start Apache too if you plan to use it.
Open http://localhost/phpmyadmin/, choose Import, select database.sql and click Import. This creates the fieldguide_gmo database with the crops and enquiries tables.
Open the site using one of these:
Apache: http://localhost/gmo-fieldguide/
PHP built-in server (if Apache shows "Not Found"): open a terminal in the project folder and run C:\xampp\php\php.exe -S localhost:8000, then open http://localhost:8000/

config.php uses the standard XAMPP settings (host 127.0.0.1, port 3306, user root, blank password). Change them if your setup is different.

Opening index.html directly from the file system shows the catalogue, but the enquiry form needs PHP and MySQL, so run the site through localhost.

Demonstration sequence
Open the homepage and explain the problem and objectives.
Click Oilseeds to show soybean and canola. Search "margarine" to show only canola.
Open papaya's Crop details and click Ask about papaya.
Submit a sample enquiry and note the FG- reference.
In phpMyAdmin, open fieldguide_gmo then enquiries then Browse and match the saved ID to the reference.
Open browser developer tools, toggle device mode and show the site at about 390 pixels wide.
Testing
Check	Expected result
Search "oil" under Oilseeds	Soybean and canola are shown
Search for a crop that is not listed	Zero results and an empty-state message
Click an "Ask about" link	The matching crop is selected in the form
Submit with an invalid email	Browser blocks the submission, no record is added
Submit a valid enquiry	An FG- reference appears and the row is in enquiries
Stop MySQL and submit	A database error message appears and the typed details remain
Resize to mobile width	Cards and form reflow without sideways scrolling
Use a second browser	Links, filters and inputs remain usable
Limitations and future work
Only four crops are included, and the crop list is stored in JavaScript and repeated as a whitelist in api.php.
Enquiries are saved but there is no staff page to read or reply to them.
The images are illustrations made for this project, not photographs.
There is no login or rate limiting, and the database uses the default root account, which is suitable only for a local demonstration.

Possible improvements: a password-protected staff dashboard, loading the full crop catalogue from the database, replies to enquiries, more sourced crop entries, photographs with credits, and formal usability sessions with students.

Sources
FDA: GMO Crops, Animal Food, and Beyond
USDA: List of Bioengineered Foods
