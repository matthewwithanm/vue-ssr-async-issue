This demos an issue with SSR + an async component. To see it in action, run

```
npm run demo
```

Then open `http://localhost:5173/`. Using Chrome's dev tools to throttle the `index.js`
request makes the issue more obvious.

Expected behavior (stable good state):

- "Loaded Component" is shown in SSR content
- `LoadedComponent` is requested; original content remains in DOM
- `LoadedComponent` load completes; DOM is updated (if necessary)

Actual behavior (good state -> blank -> good state):

- "Loaded Component" is shown in SSR content
- `LoadedComponent` is requested; _original content is removed from DOM_
- `LoadedComponent` load completes; DOM is updated (if necessary)
