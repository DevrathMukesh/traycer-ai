# 🎬 Traycer CLI - Demo Script

## 📋 **Demo Overview**
This script demonstrates the simplified Traycer CLI - a clean, reliable planning tool for coding tasks.

---

## 🚀 **1. Introduction (1 min)**

### Show the CLI Banner
```bash
traycer --help
```
**Say:** "Welcome to Traycer CLI - a simple, reliable planning tool for coding tasks. Notice how clean and straightforward the interface is."

### Key Features to Highlight
**Say:** "Traycer provides three core commands:
- `create` - Build new project plans with tasks
- `list` - View all your plans at a glance  
- `status` - Get detailed progress on any plan

No complex features, no bloat - just what you need to plan and track coding projects."

---

## 📝 **2. Create a New Plan (3 min)**

### Create a Simple Plan
```bash
traycer create --title "React Todo App" --description "Build a modern todo application with React"
```
**Say:** "Let's create a new plan. I'll use command line options to speed up the process."

**Interactive Input:**
- Task title: `Setup Project`
- Description: `Initialize React project with Vite and TypeScript`
- Type: `1` (Setup)
- Estimated time: `45`
- Priority: `8`
- Add another task: `y`

- Task title: `Create Components`
- Description: `Build TodoList, TodoItem, and AddTodo components`
- Type: `2` (Implementation)
- Estimated time: `90`
- Priority: `9`
- Add another task: `y`

- Task title: `Add Styling`
- Description: `Implement responsive design with CSS modules`
- Type: `2` (Implementation)
- Estimated time: `60`
- Priority: `6`
- Add another task: `n`

---

## 📊 **3. List All Plans (1 min)**

### View Available Plans
```bash
traycer list
```
**Say:** "Now let's see all our plans. The list command shows a clean overview with progress indicators and key information."

**Highlight:**
- Clean, readable format
- Progress percentages
- Time estimates
- Creation dates

---

## 🔍 **4. Check Plan Status (2 min)**

### Show Detailed Status
```bash
traycer status --file plans/react-todo-app.json
```
**Say:** "Let's get detailed information about our plan. The status command shows everything you need to track progress."

**Highlight:**
- Task breakdown with status icons
- Progress tracking
- Time estimates
- Clean, organized display

---

## 🎯 **5. Create Another Plan (2 min)**

### Quick Plan Creation
```bash
traycer create --title "API Backend" --description "REST API with Node.js and Express"
```
**Say:** "Let's create another plan to show how easy it is to manage multiple projects."

**Interactive Input:**
- Task title: `Setup Server`
- Description: `Initialize Express server with middleware`
- Type: `1` (Setup)
- Estimated time: `30`
- Priority: `9`
- Add another task: `n`

**Say:** "Quick and simple - just the essential information needed to plan your project."

---

## 📈 **6. Final Overview (1 min)**

### Show All Plans Again
```bash
traycer list
```
**Say:** "Now we have multiple plans. Traycer makes it easy to manage several projects at once."

### Key Benefits Summary
**Say:** "Traycer CLI provides:
- **Simple interface** - Just the commands you need
- **Clean codebase** - Easy to understand and maintain
- **Fast performance** - No unnecessary complexity
- **JSON storage** - Your plans are stored in readable format

Perfect for developers who want structured project planning without the bloat."

---
**🎬 Ready to record! This script showcases the simplified, reliable Traycer CLI.**
