# Micro-Frontend Host Application

This project provides a host shell that can load multiple learning-platform apps as remote micro-frontends. You can add more features/apps by registering them in the host config.

## What it does

- A central React host app with a sidebar navigation
- Remote learning-platform apps loaded at runtime via module federation
- Each remote app runs in its own route and is styled independently
- New apps can be added by updating the host configuration (no rebuild of existing remotes)

## Project structure

- `host/` — The central host application (shell + navigation)
- `remote-templates/` — Example remote app templates you can copy and customize
- `docs/` — Setup notes for registering new remotes

## Quick start

1. Run the host app:
   - `cd host && npm install && npm run dev`

2. Each remote app should expose a mounted root component (or a loader script) that the host consumes. The host config lists each remote's entry point and the route that triggers it.

## Adding a new feature app

1. Create or point to a remote learning-platform build.
2. Add its name, route, and remote entry URL to the host config.
3. Add a navigation item in the host sidebar.

## Design notes

- The host owns the layout, top-level navigation, and shared chrome (header, sidebar).
- Remote apps own their internal pages, styles, and routing within their mounted container.
- This keeps each learning platform independent while giving a single centralized entry point.
