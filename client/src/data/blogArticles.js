
const blogArticles = [
    {
      id: 1,
      title: "Getting Started with React",
      category: "React",
      tags: ["React", "JavaScript", "Frontend"],
      excerpt:
        "Learn the basics of React and how to build reusable UI components.",
  
      content: `React is a popular JavaScript library used to build interactive user interfaces. It helps developers create dynamic web applications by dividing the interface into small, reusable pieces called components.
  
  ## What is React?
  
  React allows developers to build interfaces using components. Each component manages a specific part of the user interface, making applications easier to develop, maintain and scale.
  
  ## Understanding Components
  
  Components are independent and reusable parts of a React application. For example, a navigation bar, button, project card or footer can each be created as a separate component.
  
  ## What are Props?
  
  Props allow components to receive information from their parent components. They help developers reuse the same component with different data.
  
  ## Understanding State
  
  State is used to manage data that can change over time. When state changes, React updates the relevant part of the user interface.
  
  ## Conclusion
  
  React makes frontend development more organized and efficient. Learning components, props and state provides a strong foundation for building modern web applications.`,
  
      author: "Priti Chauhan",
      date: "2026-12-23",
      readTime: "4 min read",
      coverImage: ""
    },
  
    {
      id: 2,
      title: "Understanding Node.js",
      category: "Backend",
      tags: ["Node.js", "JavaScript", "Backend"],
      excerpt:
        "Understand how Node.js allows JavaScript to run on the server.",
  
      content: `Node.js is a JavaScript runtime environment that allows developers to execute JavaScript outside a web browser. It is commonly used to build backend services, APIs and server-side applications.
  
  ## What is Node.js?
  
  Traditionally, JavaScript was mainly used in web browsers. Node.js made it possible to use JavaScript on the server, allowing developers to work with one programming language across frontend and backend development.
  
  ## How Node.js Works
  
  Node.js uses an event-driven, non-blocking I/O model. This helps applications handle multiple operations efficiently without waiting for every task to finish before starting another.
  
  ## What is npm?
  
  npm stands for Node Package Manager. It helps developers install, manage and use packages created by the JavaScript community.
  
  ## Building Backend Applications
  
  Node.js can be used with frameworks such as Express.js to create APIs, manage routes and connect applications with databases.
  
  ## Conclusion
  
  Node.js is an important technology in modern web development. Understanding its runtime environment, packages and asynchronous programming concepts helps developers build scalable backend applications.`,
  
      author: "Priti Chauhan",
      date: "2026-12-23",
      readTime: "4 min read",
      coverImage: ""
    }
  ];
  
  export default blogArticles;
  