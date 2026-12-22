---
lang: "en"
translationKey: "clrzjx8mo0002jv082tt4ucfw"
containerName: "Using ASP.NET Core and LeetCode to Build an MVP"
slug: "using-aspnet-core-and-leetcode-to-build-an-mvp"
category: "Cases"
title: "Using ASP.NET Core and LeetCode to Build an MVP"
publishedAt: "2024-01-29T05:25:00Z"
lastModified: "2024-01-29T05:25:00Z"
authorName: "Pietro Bondioli"
excerpt: "In this article, I delve into the journey of developing an MVP using ASP.NET Core and integrating LeetCode concepts into real-world applications. Starting with an introduction to the project's necessities and the client's requirements, I navigate through the strategic organization of the solution, emphasizing the effectiveness of .NET Core and the practical application of data structure and algorithm principles learned from LeetCode."
imageUrl: "/assets/articles/19-using-aspnet-core-and-leetcode-to-build-an-mvp/cover-image.jpg"
imageAlt: "The image displays two muscular versions of the Doge coin mascot, each with a distinctive logo superimposed on its face. On the left, the .NET Core logo covers the mascot's face, while on the right, the face is overlaid with the LeetCode website's logo. This visual pun suggests that both .NET Core and LeetCode are robust and powerful tools for developers."
legacyClaps: 0
---

# Using ASP.NET Core and LeetCode to Build an MVP

## Introduction

A few months ago, I was assigned to develop an MVP project for a client. The goal was to complete the project in the shortest possible time and in the leanest way possible while focusing on the primary objective, which was to solve the client's pain point. So far, nothing out of the ordinary, just more of the same. However, I wouldn't be writing this article if that was really the case. Around the same time, I was revisiting data structure concepts and had started practicing on LeetCode daily. Contrary to what many say, I applied the concepts I learned in real code much sooner than expected. So, in this article, I will not only talk about LeetCode but also demonstrate how and why .NET Core is an excellent option for MVPs (I'll try not to be biased, I promise. ~~I love you, .NET Core~~).

## Before We Begin

Before discussing the project itself, I'd like to provide some explanations and disclaimers:

- LeetCode is a website containing hundreds of data structure and algorithm problems. The idea is to solve these problems using your preferred programming language and do it daily. The site is free, and you can access it [here](https://leetcode.com/).
- To review data structure concepts, I watched the course [The Last Algorithms Course You'll Need](https://frontendmasters.com/courses/algorithms/) by Primeagen (this was new to me since I usually don't prefer video format when I need to learn something new).
- [MVP](https://www.productplan.com/glossary/minimum-viable-product/) stands for Minimum Viable Product, meaning a product with just enough features to satisfy early customers while providing feedback for future development.

## The Project

The project itself had a well-defined scope. The client's pains and needs were clear. To give a clearer picture, I'll provide some context:

- The client had thousands of attendants, structured in a hierarchy consisting of attendants, managers, supervisors, and service queues.
- The solution was tied to a chatbot. The idea was to handle the client's users, with each user being directed to one of the attendants. Each attendant had: a limit of users they could attend to simultaneously, a level of priority, and a working schedule.

The requirements were:

- The chatbot should be capable of directing users to attendants based on priority level, working hours, and the number of users the attendant had already attended.
- Moreover, the number of services being provided under each manager should always be balanced. Regardless of the number of attendants each manager had, the total number of services from attendants under each manager should be the same.
- Supervisors and managers should be able to view in real-time the number of services being provided by each attendant under them, in addition to being able to view/edit/delete them.

## So, How Was the Solution Organized?

The initial solution consisted of 4 services:

- ChatBot: Responsible for receiving messages from users, guiding them through a flow, and directing them to attendants (based on the API's decision).
- REST API .NET Core: Responsible for processing all the queue logic, making decisions, and persisting data.
- Database: Responsible for persisting data.
- Front-end: Responsible for displaying data to supervisors and managers.

### REST API .NET Core

First things first, I know you, the developer, are eager to learn about the project structure, tools, and libraries used. So, here it is: the API was developed using .NET Core and has a structure inspired by Clean Architecture. It consists of a Solution with the following projects:

- Api: Contains the Controllers and API configurations (Authentication, Authorization, Middlewares, etc.).
- Application: Contains the DTOs (Data Transfer Objects), Interfaces, and the implementation of services that contain the business logic.
- Application.UnitTests: Contains the Application's unit tests.
- Application.FunctionalTests: Contains the Application's functional tests.
- Services: Contains external services and the implementations of infrastructure interfaces (for example, the email sending service, the database context, etc.).
- Services.IntegrationTests: Contains the Services' integration tests.
- Models: Contains database entities, data models, and enums.

The libraries used were mostly from the .NET Core ecosystem, but some third-party libs were also used:

- [EntityFrameworkCore](https://www.nuget.org/packages/Microsoft.EntityFrameworkCore): For data persistence.
- [MediatR](https://www.nuget.org/packages/MediatR): For implementing the mediator pattern.
- [RedLock.net](https://github.com/samcook/RedLock.net): For semaphore implementation.
- [AutoMapper](https://www.nuget.org/packages/automapper/): For mapping DTOs to entities and vice versa.
- [FluentValidation](https://www.nuget.org/packages/FluentValidation): For DTO validation.
- [RestEase](https://www.nuget.org/packages/RestEase): For HTTP calls.
- [Swashbuckle](https://www.nuget.org/packages/Swashbuckle): For API documentation.
- [xUnit](https://www.nuget.org/packages/xunit): For unit tests.
- [Moq](https://www.nuget.org/packages/Moq): For mocks.
- [FluentAssertions](https://www.nuget.org/packages/FluentAssertions): For assertions.
- [Serilog](https://serilog.net/): For logging.

Regarding authentication, as the API served two distinct (yet complementary) purposes, it was implemented with two different types of authentication. For calls made solely by the chatbot (decision-making routes), the routes were protected by an API key and an IP-filtering gateway. For calls made by the frontend, JWT with refresh tokens was used to give users limited access to data based on their queue/position.

### React and the Front-end

As the frontend is not the focus of this article, I will only mention the technologies used to satisfy your curiosity. So, here we go, the frontend was built using React and TypeScript, along with various standard libraries in the React ecosystem, such as:

- [vite](https://vitejs.dev/): An extremely fast and easy-to-configure bundler.
- [tailwindCSS](https://tailwindcss.com/): A CSS framework that uses utility classes.
- [axios](https://github.com/axios/axios): An HTTP client.
- [react-router-dom](https://reactrouter.com/en/main): A library for route management.
- [react-query](https://tanstack.com/query/latest/): A library for cache management and HTTP calls (essentially facilitates data synchronization between the frontend and backend).
- [react-hook-form](https://react-hook-form.com/): A library for handling forms.
- [zustand](https://github.com/pmndrs/zustand): A library for managing global or local states, facilitating communication between components, and integrating with APIs like localStorage and sessionStorage.
- [vitest](https://vitest.dev/): A library for unit testing.
- [cypress](https://www.cypress.io/): A library for end-to-end testing.

### Database

An SQL-based database was used, chosen based on:

- The data structure was well-defined from the start and would not change frequently.
- The system was transaction-based, not query-based.
- Data consistency was crucial.

Therefore, PostgreSQL was chosen as the database that best fit the scenario and was most familiar to the team.

## Where Does LeetCode Come In?

Now that you know how the solution was organized, let's talk about LeetCode. How did I apply the concepts learned on LeetCode to a real project? To answer this question, let's analyze the problem I had:

- We had a list of agents organized in a priority structure (in this case, in 2 levels of priority: priority of the managers and, after that, the priority of the attendants below them).

With this in mind, when we look for data structures that fit this scenario, the first that comes to mind is the [Priority Queue using a Binary Heap](https://www.geeksforgeeks.org/priority-queue-using-binary-heap/). The Binary Heap is a data structure that allows us to access the highest priority element in O(1), and also allows us to insert and remove elements in O(log n). In other words, the Binary Heap is a perfect data structure for this scenario.

Once the path was established, the next step was to implement the Heap structure in a customized way (to define, for example, what method defines the priority of each element) and also to define how elements are inserted and removed from the Heap. Note that with the right tools at your disposal, the solution can be implemented simply and quickly, considering efficiency from the start.

## The First Problem: Multiple Instances and Simultaneous Calls to the Same Queue

With everything implemented and seemingly working, it's just a matter of testing and delivering, right? Wrong. As mentioned at the beginning, the project needed to be scalable, and the API had to handle multiple instances and simultaneous calls to the same queue. So, how to solve this problem?

First, I implemented a [lock](https://www.geeksforgeeks.org/semaphores-in-process-synchronization/) to prevent more than one decision from being made at the same time and to prevent more than one call to the same queue simultaneously. However, this was not enough, as there were still two problems:

- The memory cost to keep the Heap structures in memory in all instances would be high.
- It would still be necessary to implement a synchronization mechanism between instances to keep the heaps updated in all instances, generating unnecessary re-work and computation usage.

In the end, to solve this problem, a Redis database was used to store the current state of the heap of each queue in raw form, and also to store the semaphore of each queue. This way, all instances were synchronized, and the memory cost was reduced.

## The Wonders of .NET Core

If you paid close attention, you might have noticed that the article practically doesn't talk about implementation details, and this was intentional. The truth is that .NET Core is an incredible platform for application development because it provides developers with a series of comprehensive, robust, and flexible tools - easily configurable (cof cof Java), and with incredible documentation - that allow us to develop complex and scalable solutions using a simple and efficient approach.

- Authentication and Authorization? It required 1 file to configure the attribute that handles key authentication, and 1 model in the database + 20 lines of setup to configure JWT.
- Database? Just declare the entities of my application, add 5 lines of configuration in the startup, and generate the migrations, and I was able to use the repositories and the database context.
- Cache? In a few lines, Redis was configured and ready to use.
- Logging? In 9 lines, Serilog was configured to log at the correct level and on the correct server.
- Unit tests? Using an in-memory database and mocks, in a few lines, the project already had the first unit and integration tests, ranging from the service layer to the controller layer.

## Conclusion

In the end, the project was successfully delivered, and I learned a lot from it.

Here are some conclusions I drew from the project:

- LeetCode may seem boring and useless, but the truth is that practicing algorithms and data structures is something every developer should do. It adds a new perspective to our work and enables us to solve problems more efficiently.
- .NET Core is an incredible platform for application development.
- Having the right tools at your disposal and making good technology choices is essential for the success of a project.

I hope this article has been useful to you. If you have any questions or comments, feel free to write to me.
