# Task manager

A single-page React app for adding, editing, completing and deleting tasks. Framer Motion animates the list as it changes.

**Try it** — Add “Read paper”, edit it to “Read the paper on Friday”, then mark it complete and remove it.

## Run locally

Install Node.js and npm, then run these commands in a terminal.

```sh
git clone https://github.com/suneel114/todo-single.git
cd todo-single
npm install
npm install framer-motion
npm start
```

Open [localhost:3000](http://localhost:3000). The separate install supplies Framer Motion, which [App.js](src/App.js) imports but the current [package.json](package.json) omits.

## Storage

The app uses the browser’s local storage under the key `todos`. Data stays in that browser profile and can be lost when site data is cleared. There is no account sync.
