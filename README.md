

1. What is JSX, and why is it used?

JSX stands for JavaScript XML. It looks a lot like HTML, but it’s actually JavaScript code.  
In React, JSX is used because it makes the code easier to read and allows us to write UI in a more natural way—mixing HTML-like syntax with JavaScript.  
Behind the scenes, JSX gets converted into normal JavaScript calls like `React.createElement`.



2. What is the difference between State and Props?

Both State and Props are ways of handling data in React, but they are quite different,

State: Belongs to the component itself. It can change over time using `setState` or `useState`.  


Props: Passed down from a parent component to a child. They are read-only and cannot be changed by the child.  
  

In short — State is internal data, Props is external data.



3. What is the useState hook, and how does it work?

`useState` is one of the most common React hooks. It lets you add state to a functional component.  

Example:
```js
const [count, setCount] = useState(0);
````

 `count` is the current value
 `setCount` is the function to update it
 Whenever the state changes, the component re-renders with the new value

Basically, `useState` makes components dynamic by allowing them to “remember” values.



4. How can you share state between components in React?

There are a few ways to share state between components:

* Lifting State Up: Move the state to the closest common parent and pass it down via props.
* Context API: Useful when you need to pass data through many nested components without props drilling.
* State management libraries: For larger apps, tools like Redux, Zustand, or Recoil are often used.

For small projects, simply lifting state up is usually enough.



5. How is event handling done in React?

Event handling in React is similar to normal DOM events, but with a few differences:

* Events use camelCase names (e.g., `onClick`, `onChange`).
* You pass a function, not a string, as the handler.

Example:

```jsx
function Button() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return <button onClick={handleClick}>Click Me</button>;
}


Here, the `onClick` event calls the `handleClick` function when the button is pressed.
Other events like `onChange`, `onSubmit`, and `onMouseEnter` work the same way.

