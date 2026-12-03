---
title: 'Trip Planner'
summary: 'A full-stack web app for planning trips on a world map: add stops, see the distance of every leg, and reorder the route into a shorter round trip. Built by a team of five for a software engineering course at Colorado State University.'
category: 'full stack'
year: 'Fall 2024'
learned:
  - 'Real-world workflow for a shared Github Repo, including story-boarding, Issue -> PR -> Review -> Merge sequential development, and avoiding common mistakes such as merge conflicts and smelly code.'
  - 'Creating comphrensive testing frameworks with test-first mindset to development'
tags: ['react', 'java', 'rest api', 'algorithms', 'testing']
role: 'Software Engineer'
team: 'Five students'
context: 'Scrum-based Development, Semester Long Project'
stack: ['React', 'Leaflet', 'Java', 'MariaDB', 'Junit 5']
media:
  src: '/projects/trip-planner/demo.mp4'
  caption: 'Adding stops on the map, then optimizing the route'
order: 1
---

## The Project

A web app for planning trips: a React client with a world map, backed by a Java server that does the distance and routing work. Most of the React code was pre-written for us, our main effort was implementing various features for the backend Java server. The main features we implemented include:

- Functionality to build a trip by clicking the map or typing coordinates.
- Multiple distance formulas (Haversines, Cosines, and Vincenty)
- Ability to optimize the route into a shorter round trip with one click.

Note: this was initially implemented using nearest neighbor but refined to use a 1-opt optimization algorithm

- Saving a trip to a file and loading it again later.

## Real-world Development Simulation

While the project itself might not be the most sophisticated, that wasn't entirely the point. The main philosophy behind the class was the introduce us to team-based development of large, complex software systems. This was accomplished by having us students use a variety of real world tools and industry norms such as:

- Communicating with teammates solely through Slack.
- Participating in Scrum meeting with team every class to identify completed work and critical next steps.
- Building in a shared Github repo, using Github Projects for story boarding and burndown charts.
- Using GitHub Actions for continuous integration and delivery.
- Performing integration testing of the server Restful APIs we created using Postman.
- Receiving feedback (smells, duplication, coverage) on our code from Qlty. 
  
## Key Takeaways

Real-world workflow for a shared Github Repo, including story-boarding, Issue -> PR -> Review -> Merge sequential development, and avoiding common mistakes such as merge conflicts and smelly code. 

Creating comphrensive testing frameworks with test-first mindset to development 