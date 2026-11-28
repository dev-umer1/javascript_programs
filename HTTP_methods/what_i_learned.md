1. What is HTTP?
HTTP (HyperText Transfer Protocol) is a communication protocol that defines rules for communication between a client and a server.

Simple words mein:

HTTP woh rules hain jin ki madad se browser aur server aik doosre ke saath data exchange karte hain.

2. HTTP Methods
Imagine you have a website with users.

You want to:
- See users → GET → Read
- Add a user → POST → Create
- Replace a user's information → PUT → Update (Full)
- Update a user's name only → PATCH → Update (Partial)
- Remove a user → DELETE → Delete

3. HTTP Status Codes
HTTP Status Codes are numbers sent by the server to tell the client whether an HTTP request was successful, failed, or needs further action.

HTTP Status Codes

Understand the result of a request.
- 1xx – Informational
- 2xx – Success
- 3xx – Redirection
- 4xx – Client errors
- 5xx – Server errors

1. 1xx – Informational
Server is still processing the request or providing information.
Code	Meaning
100	Continue
101	Switching Protocols

2. 2xx – Success
Successful response
Your request was successful.
Code	Meaning
200	OK – Request successful
201	Created – New resource created
202	Accepted – Request accepted
204	No Content – Successful, but no response body

3. 3xx – Redirection
Server tells the client to go somewhere else or use a different resource.
Code	Meaning
301	Moved Permanently
302	Found – Temporary redirection
304	Not Modified

4. 4xx – Client Errors
Client-side error
There is a problem with the request sent by the client.
Code	Meaning
400	Bad Request
401	Unauthorized – Authentication required
403	Forbidden – Access denied
404	Not Found – Resource not found
405	Method Not Allowed
408	Request Timeout
409	Conflict
429	Too Many Requests

5. 5xx – Server Errors
Server-side error
The server failed to complete a valid request.
Code	Meaning
500	Internal Server Error
501	Not Implemented
502	Bad Gateway
503	Service Unavailable
504	Gateway Timeout