export const coursesData = {
  python: {
    id: "python",
    name: "Python",
    icon: "python",
    difficulty: "Beginner",
    duration: "12 Hours",
    lessonsCount: 10,
    description: "Master Python programming from scratch. Build logic, OOP skills, and web APIs.",
    roadmap: [
      {
        level: 1,
        title: "Level 1 – Fundamentals",
        topics: [
          { id: "py-intro", name: "Introduction to Python", status: "unlocked" },
          { id: "py-vars", name: "Variables & Data Types", status: "locked" },
          { id: "py-ops", name: "Operators & Expressions", status: "locked" }
        ]
      },
      {
        level: 2,
        title: "Level 2 – Control Statements",
        topics: [
          { id: "py-cond", name: "Conditional Statements (if/elif/else)", status: "locked" },
          { id: "py-loops", name: "Loops (while & for)", status: "locked" }
        ]
      },
      {
        level: 3,
        title: "Level 3 – Functions",
        topics: [
          { id: "py-funcs", name: "Defining Functions & Parameters", status: "locked" },
          { id: "py-recursion", name: "Recursion & Scope", status: "locked" }
        ]
      },
      {
        level: 4,
        title: "Level 4 – Object-Oriented Programming",
        topics: [
          { id: "py-classes", name: "Classes, Objects & Encapsulation", status: "locked" },
          { id: "py-oop-adv", name: "Inheritance & Polymorphism", status: "locked" }
        ]
      },
      {
        level: 5,
        title: "Level 5 – Advanced Concepts",
        topics: [
          { id: "py-files", name: "File Handling & Exceptions", status: "locked" }
        ]
      }
    ],
    lessons: [
      {
        id: "py-intro",
        level: 1,
        title: "Introduction to Python",
        duration: "10 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: `
          <h3>Welcome to Python!</h3>
          <p>Python is a high-level, interpreted programming language known for its clear syntax and readability. It was created by Guido van Rossum and released in 1991.</p>
          <p>Python's design philosophy emphasizes code readability, and its syntax allows programmers to express concepts in fewer lines of code than possible in languages such as C++ or Java.</p>
          <h4>Why learn Python?</h4>
          <ul>
            <li>Easy to learn and write</li>
            <li>Highly versatile (Data Science, Web Dev, AI, Automation)</li>
            <li>Huge community and libraries</li>
          </ul>
        `,
        aiNotes: {
          summary: "Python is a popular, beginner-friendly programming language created in 1991, known for clean syntax.",
          points: [
            "Interpreted language: code is executed line-by-line.",
            "Dynamically typed: variables do not need explicit type declarations.",
            "Multi-paradigm: supports procedural, object-oriented, and functional programming styles."
          ],
          definitions: {
            "Interpreted": "A type of programming language where the code is read and executed directly by another program (the interpreter) without compiling to machine code first.",
            "Syntax": "The set of rules that defines the combinations of symbols that are considered to be correctly structured programs in that language."
          },
          faqs: [
            { q: "Is Python compiled or interpreted?", a: "It is compiled to bytecode first, which is then interpreted by the Python Virtual Machine (PVM)." },
            { q: "What is PEP 8?", a: "PEP 8 is Python's style guide, offering rules on formatting code for maximum readability." }
          ]
        },
        codeExample: {
          syntax: "print('Hello, World!')",
          description: "Use the print() function to output text to the screen.",
          initialCode: "# Hello World in Python\nprint(\"Hello, World!\")\n",
          output: "Hello, World!"
        },
        practiceQuestion: {
          question: "Who created the Python programming language?",
          options: ["Dennis Ritchie", "Guido van Rossum", "James Gosling", "Bjarne Stroustrup"],
          answer: 1,
          explanation: "Guido van Rossum developed Python in the late 1980s."
        },
        codingExercise: {
          task: "Write a script that prints: 'Learning Python is Fun!'",
          initialCode: "# Print the required phrase below\n",
          testCase: {
            input: "",
            output: "Learning Python is Fun!"
          },
          hints: [
            "Use the print() function.",
            "Ensure the string matches exactly: 'Learning Python is Fun!'"
          ]
        }
      },
      {
        id: "py-vars",
        level: 1,
        title: "Variables & Data Types",
        duration: "15 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: `
          <h3>Python Variables</h3>
          <p>Variables are containers for storing data values. In Python, a variable is created the moment you first assign a value to it.</p>
          <p>Python has standard data types: Integers, Floats, Strings, Booleans, Lists, Tuples, and Dictionaries.</p>
          <h4>Example:</h4>
          <pre>x = 5\ny = "Hello"\nprint(type(x)) # Outputs &lt;class 'int'&gt;</pre>
        `,
        aiNotes: {
          summary: "Variables store data, and Python automatically infers their types. Major data types include int, float, str, and bool.",
          points: [
            "No declarations needed; variables are created on assignment.",
            "Variable names are case-sensitive (e.g., 'age' and 'Age' are different).",
            "Type conversion can be done using int(), float(), str(), etc."
          ],
          definitions: {
            "Variable": "A named storage location in memory that holds a value which can change.",
            "Dynamic Typing": "The variable type is determined at runtime, not compile time."
          },
          faqs: [
            { q: "Can a variable change its data type?", a: "Yes, you can re-assign a variable to a different type at any time." }
          ]
        },
        codeExample: {
          syntax: "x = 10\ny = 3.14\nname = 'Alice'\nis_active = True",
          description: "Variable declaration and outputting multiple data types.",
          initialCode: "age = 25\nheight = 1.75\nname = \"Dev\"\nis_student = True\n\nprint(name)\nprint(age)\n",
          output: "Dev\n25"
        },
        practiceQuestion: {
          question: "Which of the following is an invalid variable name in Python?",
          options: ["my_var", "var_2", "2_var", "_var"],
          answer: 2,
          explanation: "Variable names in Python cannot start with a number."
        },
        codingExercise: {
          task: "Create two variables: 'a' with value 15 and 'b' with value 30. Calculate their sum and print the result.",
          initialCode: "# Define variables a and b, sum them, and print the sum\n",
          testCase: {
            input: "",
            output: "45"
          },
          hints: [
            "Define a = 15 and b = 30.",
            "Use standard '+' operator to add them.",
            "Print the addition result directly using print(a + b) or print(sum_val)."
          ]
        }
      },
      {
        id: "py-ops",
        level: 1,
        title: "Operators & Expressions",
        duration: "15 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: `
          <h3>Python Operators</h3>
          <p>Operators are used to perform operations on variables and values.</p>
          <p>Arithmetic Operators: +, -, *, /, % (modulo), ** (exponentiation), // (floor division).</p>
          <p>Comparison Operators: ==, !=, >, <, >=, <=.</p>
          <p>Logical Operators: and, or, not.</p>
        `,
        aiNotes: {
          summary: "Operators allow mathematical, comparative, and logical calculations inside expressions.",
          points: [
            "// is floor division (rounds down to the nearest integer).",
            "** is exponentiation (power).",
            "Modulo % returns the remainder of a division."
          ],
          definitions: {},
          faqs: []
        },
        codeExample: {
          syntax: "print(10 % 3) # Remainder 1\nprint(2 ** 3) # 2^3 = 8",
          description: "Modulo and exponentiation examples.",
          initialCode: "x = 10\ny = 3\nprint(x // y)\nprint(x % y)\n",
          output: "3\n1"
        },
        practiceQuestion: {
          question: "What is the output of 9 // 2 in Python?",
          options: ["4.5", "4", "5", "1"],
          answer: 1,
          explanation: "// performs floor division, which rounds down the result to the nearest integer, giving 4."
        },
        codingExercise: {
          task: "Write a program that takes variable x = 8 and y = 3. Print the value of x raised to the power of y (x^y).",
          initialCode: "x = 8\ny = 3\n# Print x raised to y\n",
          testCase: {
            input: "",
            output: "512"
          },
          hints: [
            "Use the exponentiation operator: **.",
            "Write print(x ** y)"
          ]
        }
      }
    ]
  },
  javascript: {
    id: "javascript",
    name: "JavaScript",
    icon: "javascript",
    difficulty: "Beginner",
    duration: "14 Hours",
    lessonsCount: 8,
    description: "Learn JS for frontend & backend. Build dynamic web pages and understand modern ES6+ features.",
    roadmap: [
      {
        level: 1,
        title: "Level 1 – Fundamentals",
        topics: [
          { id: "js-intro", name: "Introduction to JavaScript", status: "unlocked" },
          { id: "js-vars", name: "Variables (let, const, var)", status: "locked" }
        ]
      },
      {
        level: 2,
        title: "Level 2 – Control Statements",
        topics: [
          { id: "js-cond", name: "If / Switch Statements", status: "locked" },
          { id: "js-loops", name: "For / While Loops", status: "locked" }
        ]
      },
      {
        level: 3,
        title: "Level 3 – Functions",
        topics: [
          { id: "js-funcs", name: "Arrow Functions & Closures", status: "locked" }
        ]
      },
      {
        level: 4,
        title: "Level 4 – Object-Oriented Programming",
        topics: [
          { id: "js-classes", name: "ES6 Classes & Prototypes", status: "locked" }
        ]
      },
      {
        level: 5,
        title: "Level 5 – Advanced Concepts",
        topics: [
          { id: "js-async", name: "Promises & Async/Await", status: "locked" }
        ]
      }
    ],
    lessons: [
      {
        id: "js-intro",
        level: 1,
        title: "Introduction to JavaScript",
        duration: "12 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: `
          <h3>What is JavaScript?</h3>
          <p>JavaScript is a lightweight, interpreted programming language with first-class functions. It is best known as the scripting language for Web pages, but is also used in many non-browser environments (like Node.js).</p>
          <p>JavaScript is a prototype-based, multi-paradigm, single-threaded, dynamic language, supporting object-oriented, imperative, and declarative styles.</p>
        `,
        aiNotes: {
          summary: "JavaScript powers interactivity on the web, executes client-side in browsers, and also runs server-side via Node.js.",
          points: [
            "Dynamically typed and interpreted script.",
            "Core component of web browsers alongside HTML and CSS.",
            "Can create dynamic animations, handle inputs, and send network calls."
          ],
          definitions: {
            "Client-Side": "Refers to operations that are performed by the client in a client-server relationship, typically in a browser on the user's computer."
          },
          faqs: [
            { q: "Is JavaScript related to Java?", a: "No. They are entirely different languages with different syntax and design structures. The naming was mostly a marketing stunt in 1995." }
          ]
        },
        codeExample: {
          syntax: "console.log('Hello, World!');",
          description: "Use console.log() to print text messages to the browser console.",
          initialCode: "// Console log message\nconsole.log(\"Hello JavaScript\");\n",
          output: "Hello JavaScript"
        },
        practiceQuestion: {
          question: "Where does standard JavaScript code execute?",
          options: ["Only on the web server", "Directly in the client's web browser", "Inside the operating system kernel", "In database engines only"],
          answer: 1,
          explanation: "JavaScript was designed to run client-side inside web browsers, though it can now run on servers with Node.js."
        },
        codingExercise: {
          task: "Write a statement that outputs: 'JS is Awesome' to the console.",
          initialCode: "// Use console.log to output the text below\n",
          testCase: {
            input: "",
            output: "JS is Awesome"
          },
          hints: [
            "Use console.log().",
            "Be sure to match the casing: 'JS is Awesome'"
          ]
        }
      },
      {
        id: "js-vars",
        level: 1,
        title: "Variables (let, const, var)",
        duration: "15 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: `
          <h3>JavaScript Variables</h3>
          <p>In JavaScript, variables can be declared in three ways: <code>var</code>, <code>let</code>, and <code>const</code>.</p>
          <ul>
            <li><strong>var:</strong> Declares a function-scoped variable, optionally initializing it. (Legacy)</li>
            <li><strong>let:</strong> Declares a block-scoped local variable, optionally initializing it. (Modern, mutable)</li>
            <li><strong>const:</strong> Declares a block-scoped read-only named constant. (Modern, immutable)</li>
          </ul>
        `,
        aiNotes: {
          summary: "Use const by default. Use let if the variable needs to be reassigned. Avoid var.",
          points: [
            "Block scoping prevents variable leaks outside loop blocks or conditional brackets.",
            "const variables must be initialized during declaration."
          ],
          definitions: {
            "Block Scope": "The region of code bounded by curly braces '{}' (e.g. inside an if statement or a loop)."
          },
          faqs: [
            { q: "Can const objects be modified?", a: "Yes, the reference cannot change, but properties inside the object can be added or edited." }
          ]
        },
        codeExample: {
          syntax: "const name = 'JS';\nlet level = 1;\nlevel = 2;",
          description: "Variable mutation with let and immutable const definitions.",
          initialCode: "const creator = \"Brendan Eich\";\nlet year = 1995;\nyear = 1996; // reassigning\nconsole.log(creator);\nconsole.log(year);\n",
          output: "Brendan Eich\n1996"
        },
        practiceQuestion: {
          question: "Which keyword is used to declare a variable that cannot be reassigned?",
          options: ["var", "let", "const", "mutable"],
          answer: 2,
          explanation: "const creates a read-only reference to a value, preventing direct reassignments."
        },
        codingExercise: {
          task: "Create a constant variable 'PI' with value 3.14, and a variable 'radius' with value 10. Print the multiplication of double PI times radius (2 * PI * radius).",
          initialCode: "// Define PI and radius, then print the circumference (2 * PI * radius)\n",
          testCase: {
            input: "",
            output: "62.8"
          },
          hints: [
            "const PI = 3.14;",
            "let radius = 10;",
            "console.log(2 * PI * radius);"
          ]
        }
      }
    ]
  },
  java: {
    id: "java",
    name: "Java",
    icon: "java",
    difficulty: "Intermediate",
    duration: "18 Hours",
    lessonsCount: 5,
    description: "Learn Object-Oriented programming with Java. Build robust backend systems.",
    roadmap: [
      { level: 1, title: "Level 1 – Fundamentals", topics: [{ id: "java-intro", name: "Java Setup & Syntax", status: "unlocked" }] }
    ],
    lessons: [
      {
        id: "java-intro",
        level: 1,
        title: "Java Setup & Syntax",
        duration: "15 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: "<h3>Introduction to Java</h3><p>Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible. The slogan is: 'Write Once, Run Anywhere' (WORA).</p>",
        aiNotes: { summary: "Java is compiled to bytecode and runs on the JVM.", points: ["Object Oriented", "Platform Independent", "Strongly Typed"], definitions: {}, faqs: [] },
        codeExample: { syntax: "System.out.println(\"Hello\");", description: "Standard printing", initialCode: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}", output: "Hello Java" },
        practiceQuestion: { question: "Which virtual machine runs Java bytecode?", options: ["PVM", "JVM", "V8", "CLR"], answer: 1, explanation: "The Java Virtual Machine (JVM) executes Java bytecode." },
        codingExercise: {
          task: "Write a Java print statement inside main that prints 'Java is robust'.",
          initialCode: "public class Main {\n  public static void main(String[] args) {\n    // Print 'Java is robust' here\n  }\n}",
          testCase: { input: "", output: "Java is robust" },
          hints: ["Use System.out.println(\"Java is robust\");"]
        }
      }
    ]
  },
  cpp: {
    id: "cpp",
    name: "C++",
    icon: "cpp",
    difficulty: "Advanced",
    duration: "20 Hours",
    lessonsCount: 3,
    description: "Understand system programming, memory pointers, and OOP in C++.",
    roadmap: [
      { level: 1, title: "Level 1 – Fundamentals", topics: [{ id: "cpp-intro", name: "C++ Structure & IO", status: "unlocked" }] }
    ],
    lessons: [
      {
        id: "cpp-intro",
        level: 1,
        title: "C++ Structure & IO",
        duration: "15 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: "<h3>C++ Basics</h3><p>C++ is a general-purpose programming language created by Bjarne Stroustrup as an extension of the C programming language. It provides low-level memory access and OOP features.</p>",
        aiNotes: { summary: "C++ is highly performant and used in systems/game dev.", points: ["Compiled language", "Pointers support", "Strong OOP features"], definitions: {}, faqs: [] },
        codeExample: { syntax: "std::cout << \"Hello\";", description: "C++ standard stream printing", initialCode: "#include <iostream>\nint main() {\n    std::cout << \"Hello C++\" << std::endl;\n    return 0;\n}", output: "Hello C++" },
        practiceQuestion: { question: "Who created C++?", options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Guido van Rossum"], answer: 1, explanation: "Bjarne Stroustrup designed C++ at Bell Labs." },
        codingExercise: {
          task: "Print 'C++ is fast' using std::cout.",
          initialCode: "#include <iostream>\nint main() {\n    // Print 'C++ is fast' here\n    return 0;\n}",
          testCase: { input: "", output: "C++ is fast" },
          hints: ["Use std::cout << \"C++ is fast\";"]
        }
      }
    ]
  },
  html: {
    id: "html",
    name: "HTML",
    icon: "html",
    difficulty: "Beginner",
    duration: "6 Hours",
    lessonsCount: 4,
    description: "Learn HyperText Markup Language to build basic skeletal framework of websites.",
    roadmap: [
      { level: 1, title: "Level 1 – Fundamentals", topics: [{ id: "html-intro", name: "HTML Tags & Document Structure", status: "unlocked" }] }
    ],
    lessons: [
      {
        id: "html-intro",
        level: 1,
        title: "HTML Tags & Document Structure",
        duration: "10 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: "<h3>HTML Basics</h3><p>HTML standardizes the layout structures of web documents using nested tag elements.</p>",
        aiNotes: { summary: "HTML tags represent layout sections of a web page.", points: ["Document skeleton", "Semantic tags", "Hyperlinks and forms"], definitions: {}, faqs: [] },
        codeExample: { syntax: "<h1>Heading</h1>", description: "HTML header element", initialCode: "<h1>Welcome to HTML</h1>\n", output: "Welcome to HTML" },
        practiceQuestion: { question: "What does HTML stand for?", options: ["Hyperlinks Text Markup Language", "HyperText Markup Language", "Home Tool Markup Language", "Hyper Web Markup Language"], answer: 1, explanation: "HTML is HyperText Markup Language." },
        codingExercise: {
          task: "Create a heading tag h1 containing 'Hello World'.",
          initialCode: "<!-- Create h1 heading -->\n",
          testCase: { input: "", output: "<h1>Hello World</h1>" },
          hints: ["Write <h1>Hello World</h1>"]
        }
      }
    ]
  },
  css: {
    id: "css",
    name: "CSS",
    icon: "css",
    difficulty: "Beginner",
    duration: "8 Hours",
    lessonsCount: 4,
    description: "Style websites with Cascading Style Sheets. Learn flexbox, grid, and coloring.",
    roadmap: [
      { level: 1, title: "Level 1 – Fundamentals", topics: [{ id: "css-intro", name: "CSS Selectors & Colors", status: "unlocked" }] }
    ],
    lessons: [
      {
        id: "css-intro",
        level: 1,
        title: "CSS Selectors & Colors",
        duration: "10 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: "<h3>CSS Basics</h3><p>CSS handles styles, typography, placement, alignments and responsiveness of webpages.</p>",
        aiNotes: { summary: "CSS works with HTML selectors to style elements.", points: ["Selectors", "Box Model", "Flexbox & Grid"], definitions: {}, faqs: [] },
        codeExample: { syntax: "body { color: red; }", description: "Color rule for body element", initialCode: "h1 {\n  color: blue;\n}\n", output: "styled" },
        practiceQuestion: { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: 0, explanation: "CSS is Cascading Style Sheets." },
        codingExercise: {
          task: "Write a rule assigning color: red to class 'text-alert'.",
          initialCode: "/* Style .text-alert */\n",
          testCase: { input: "", output: ".text-alert { color: red; }" },
          hints: ["Declare .text-alert { color: red; }"]
        }
      }
    ]
  },
  sql: {
    id: "sql",
    name: "SQL",
    icon: "sql",
    difficulty: "Intermediate",
    duration: "10 Hours",
    lessonsCount: 6,
    description: "Learn SQL to perform CRUD operations and handle databases like PostgreSQL/MySQL.",
    roadmap: [
      { level: 1, title: "Level 1 – Fundamentals", topics: [{ id: "sql-intro", name: "SQL Queries (SELECT)", status: "unlocked" }] }
    ],
    lessons: [
      {
        id: "sql-intro",
        level: 1,
        title: "SQL Queries (SELECT)",
        duration: "12 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: "<h3>SQL SELECT Statement</h3><p>Structured Query Language (SQL) manages relations database tables. SELECT queries filter data rows.</p>",
        aiNotes: { summary: "SELECT statements query relational tables.", points: ["Relational databases", "Column selection", "Filtering with WHERE"], definitions: {}, faqs: [] },
        codeExample: { syntax: "SELECT * FROM users;", description: "Retrieve all records from users database", initialCode: "SELECT name FROM students;\n", output: "Data logs" },
        practiceQuestion: { question: "Which SQL clause is used to filter records?", options: ["FILTER", "WHERE", "SELECT", "GROUP BY"], answer: 1, explanation: "The WHERE clause filters query records based on conditions." },
        codingExercise: {
          task: "Write an SQL query to retrieve all data (*) from table 'courses'.",
          initialCode: "-- Query courses table below\n",
          testCase: { input: "", output: "SELECT * FROM courses;" },
          hints: ["Use SELECT * FROM courses;"]
        }
      }
    ]
  },
  c: {
    id: "c",
    name: "C",
    icon: "c",
    difficulty: "Intermediate",
    duration: "15 Hours",
    lessonsCount: 5,
    description: "Learn the foundational programming language C. Understand registers and structs.",
    roadmap: [
      { level: 1, title: "Level 1 – Fundamentals", topics: [{ id: "c-intro", name: "C Syntax & Compilation", status: "unlocked" }] }
    ],
    lessons: [
      {
        id: "c-intro",
        level: 1,
        title: "C Syntax & Compilation",
        duration: "14 mins",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        content: "<h3>Introduction to C</h3><p>C is a structured, procedural coding language built in 1972 by Dennis Ritchie at Bell Labs. It compiles directly into machine code.</p>",
        aiNotes: { summary: "C language is the parent of modern languages like C++, Java, and C#.", points: ["Procedural", "Low-level capability", "Fast executable"], definitions: {}, faqs: [] },
        codeExample: { syntax: "printf(\"Hello, World!\");", description: "Formatted printing statement", initialCode: "#include <stdio.h>\nint main() {\n    printf(\"Hello C\\n\");\n    return 0;\n}", output: "Hello C" },
        practiceQuestion: { question: "Which developer created the C programming language?", options: ["Bjarne Stroustrup", "Guido van Rossum", "Dennis Ritchie", "Ken Thompson"], answer: 2, explanation: "Dennis Ritchie created the C language at Bell Laboratories." },
        codingExercise: {
          task: "Write a print statement in C that outputs: 'C is structured'",
          initialCode: "#include <stdio.h>\nint main() {\n    // Print here\n    return 0;\n}",
          testCase: { input: "", output: "C is structured" },
          hints: ["Use printf(\"C is structured\");"]
        }
      }
    ]
  }
};

export const practiceQuestions = [
  {
    id: "pq1",
    language: "python",
    question: "Which function displays data outputs on the terminal screen in Python?",
    options: ["input()", "print()", "show()", "out()"],
    answer: 1,
    explanation: "print() takes parameters and displays their string representations on the terminal console."
  },
  {
    id: "pq2",
    language: "javascript",
    question: "Which variable declaration keyword in JavaScript is function-scoped rather than block-scoped?",
    options: ["let", "const", "var", "def"],
    answer: 2,
    explanation: "var has functional scope and hoist behaviors, whereas let and const are strictly block scoped."
  },
  {
    id: "pq3",
    language: "sql",
    question: "Which keyword sorts SELECT outcomes in descending or ascending orders?",
    options: ["GROUP BY", "SORT BY", "ORDER BY", "ALIGN BY"],
    answer: 2,
    explanation: "ORDER BY is the standard keyword used in SQL to sort table outcomes."
  },
  {
    id: "pq4",
    language: "python",
    question: "What is the data structure in Python that is defined with square brackets [] and is mutable?",
    options: ["Tuple", "List", "Set", "Dictionary"],
    answer: 1,
    explanation: "Lists are defined with square brackets [] and their items can be mutated or replaced."
  }
];

export const mockAssessmentQuestions = [
  {
    id: "aq1",
    type: "mcq",
    question: "What will print(type(3.14)) output in Python?",
    options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'double'>"],
    answer: 1,
    explanation: "Decimal values are interpreted as floating-point class instances ('float') in Python."
  },
  {
    id: "aq2",
    type: "mcq",
    question: "Which of the following creates an object structure in JavaScript?",
    options: ["let obj = []", "let obj = {}", "let obj = ()", "let obj = <>"],
    answer: 1,
    explanation: "Curly braces '{}' represent JavaScript object literals."
  },
  {
    id: "aq3",
    type: "mcq",
    question: "Which access modifier allows package classes and subclass variants to access properties in Java?",
    options: ["private", "public", "protected", "default"],
    answer: 2,
    explanation: "protected properties can be read by sub-classes and classes in same packages."
  },
  {
    id: "aq4",
    type: "coding",
    question: "Create a function/statement that checks if variable 'number' (passed or defined as 12) is even. Print 'Even' if it is, and 'Odd' if it is not.",
    initialCodes: {
      python: "number = 12\n# Print Even or Odd based on number\n",
      javascript: "let number = 12;\n// Print Even or Odd based on number\n"
    },
    testCase: {
      input: "",
      output: "Even"
    },
    hints: [
      "Use the modulo operator '%'. If number % 2 == 0 it is even.",
      "Check with if-else clauses and output 'Even' or 'Odd'."
    ]
  }
];
