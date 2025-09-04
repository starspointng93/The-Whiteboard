# The Whiteboard (In-progress)

# Dependency

- Nodejs
- React
- KonvaJS
- MaterialUI
- Redux

# Features

- Project Management

  - Create New Project
  - Edit Project title/description
  - Delete Project

- Canvas

  - Add/ delete/ reorder page
  - Tools
    - Brush; brush settings
    - eraser; eraser settings
    - shapes (rectangle, circle, triangle, arrow)
    - add text on shape. (In-progress)
    - Text element
    - color picker
    - grid lines
    - zoom
    - pan (In-progress)
    - redo/ undo (in-progress)

- User Authentication

  - Sign in
  - Forgot Pasword (In-progress)
  - Sign up (In progress)

- Storage
  - Localstorage (in-progress)

# Run the project

1. Please have `node > 20` installed
2. In the root folder run `npm install`
3. Run `npm run dev` to start the project. Access the page via given url

# Brief Introduction

## System Architecture

The project is mainly coded by `cloude-4-sonnet` model using cursor AI. In order to prevent the model hallucinate and wastage the tokens, also to make sure the model remember the rules, we have the coding rules, standard and etc added in the `.cursor/rules`.

The code are kept inside the src folder, which has splitted into different directories with different purpose. With that we can ensure the code is structured in object oriented approach, easy to understand and ensure it will be reused.

### Folder Structure

-src
-- app # some root level library files
-- components # Authenticate UI, Canvas, Toolbar , Project and etc
-- constatns # Constants value
-- features # The reducer, action and thunks for different components
-- hooks # The custom hooks.
-- libs # Tools in the toolbar
-- pages # Main pages which tally to routes
-- services # Autentication service, and localstorage service
-- themes # Themes settings for app wide (material UI)
-- types # The type definition of each class, to ensure each variable or object follow the defined type.
-- utils # Other utilities for doing calculations

### The Problem

It is difficult to identify the right folder structure design at begining until we have code it to a certain degree. The continue code refactoring and folder adjustment is an effort. As we have also seen that there are many tools in the whiteboard, to define a base/ abstract class for inherit indirectly create complexity to the design. One can easily making things overcomplicated if there is no domain driven design in mind.

### Room of improvements

Given that more time, would like to continue enhance the existing in-progress modules and also get the localstorage working after page refresh. Also to make the drawing experience smoother. We also needs to have very stong concept of geometry and canvas drawing. Lastly to have user friendly error message showing on the screen.
