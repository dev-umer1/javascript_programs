What is Fetch API?
The Fetch API is a built-in JavaScript feature that allows you to send requests to a server and receive data back.

For example, in a Next.js application, you might use it to:
- Get products from an API.
- Get weather information.
- Send login information to a server.
- Fetch users, posts, or other data from a database through an API.

Promise-based
fetch() returns a Promise.
A Promise represents a result that will be available in the future.
For example, when you request data from a server, JavaScript doesn't know immediately how long the server will take to respond.
So, instead of blocking the entire program, JavaScript continues doing other work while waiting.

Asynchronous JavaScript
Asynchronous means JavaScript can start a time-consuming task and continue executing other code without waiting for that task to finish.

Synchronous JavaScript
Synchronous means code executes one by one, in order.

What is an API?
API (Application Programming Interface) is a way for two different software applications to communicate with each other.

The full form of HTTP is Hypertext Transfer Protocol

1. HTTP
HTTP (HyperText Transfer Protocol) is a set of rules used for communication between a client and a server.
2. Response
Response means the answer received from the server after making a request.
3. Object
An object in JavaScript stores information in key-value pairs.

HTTP kya karta hai?
HTTP ek set of rules (protocol) hai jo define karta hai ke client aur server ke darmiyan request aur response kaise exchange honge.

For example:
- Request kaise bhejni hai.
- Response kaise receive karna hai.
- Data kis format mein transfer ho raha hai.

XML (Extensible Markup Language)
XML ek markup language hai jo data ko store aur organize karne ke liye use hoti hai.

XML, Fetch aur XHR mein difference
XML	Fetch	XHR
Data format hai.	JavaScript API hai.	JavaScript object/API hai.
Data organize karta hai.	Server request karta hai.	Server request karta hai.
Data represent karta hai.	Promise use karta hai.	Event/callbacks use karta hai.

Important baat
- XML: Data ka format.
- XHR: Server se data communicate karne ka purana tareeqa.
- Fetch: Server se data communicate karne ka modern tareeqa.