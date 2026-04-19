# Backend-Assignment


**Project description:**


This project is a small post section like (facebook, instagram, ...etc ) Where the user can post ,comment and like the posts.





**Setup instructions**


I didn't get what you want And its late to ask you :)



**How to run the project:**


to run the project you neeg to (npm run dev)


to run the docker you need to (mysql -uappuser -pappsecret)


**Description of all available APIs (endpoints, methods, sample requests)**


Users


GET /users — Get all users


GET /users/:id — Get a user by ID


POST /users — Create a new user


PUT /users/:id — Update a user


DELETE /users/:id — Delete a user


Posts


GET /users/:id/posts — Get all posts by a user


POST /users/:id/posts — Create a post


PUT /users/:id/posts/:postId — Update a post


DELETE /users/:id/posts/:postId — Delete a post



Comments


GET /users/:id/posts/:postId/comments — Get all comments on a post


POST /users/:id/posts/:postId/comments — Add a comment


PUT /users/:id/posts/:postId/comments/:commentId — Update a comment


DELETE /users/:id/posts/:postId/comments/:commentId — Delete a comment

Likes


GET /users/:id/posts/:postId/likes — Get all likes on a post


POST /users/:id/posts/:postId/likes — Like a post


DELETE /users/:id/posts/:postId/likes/:likeId — Unlike a post



