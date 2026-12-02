/**
 * NOVA-3D Academic Knowledge Core
 * Sub-millisecond verified academic repository designed for maximum speed & accuracy.
 * Created by student developers for students worldwide.
 */

const ACADEMIC_TOPICS = [
  {
    id: "cs_languages_overview",
    title: "Languages of Computer Science: Low-Level, Systems & High-Level",
    subject: "Computer Science",
    keywords: ["languages of computer science", "programming languages", "computer languages", "coding languages", "computer science languages"],
    core: "Computer science languages bridge human logic and silicon hardware across levels of abstraction: Systems languages (C, C++, Rust, Go), Application/AI languages (Python, Java, JavaScript, TypeScript), and Declarative Web/Database languages (HTML, CSS, SQL).",
    formulas: [
      "\\text{Source Code} \\xrightarrow{\\text{Compiler / Interpreter}} \\text{Bytecode / AST} \\longrightarrow \\text{Machine Instructions (0s \\& 1s)}"
    ],
    steps: [
      "1. **Systems Control (C, C++, Rust)**: Compile directly to native machine instructions with zero garbage-collection pauses for OS kernels, browsers, and 3D engines.",
      "2. **Application & Cloud/AI (Python, Java, Go, TypeScript)**: Prioritize developer velocity, automatic memory management, and scalable microservices.",
      "3. **Web & Data Query (HTML5, CSS3, JavaScript, SQL)**: Drive browser interfaces and declarative ACID database operations (`SELECT`, `JOIN`)."
    ],
    analogy: "Choosing a CS language is like selecting the right vehicle: C and Rust are Formula 1 race cars built for raw hardware control, Python is an all-terrain AI workshop, and SQL is a precision librarian.",
    pitfalls: "Assuming one language fits all problems—always pick based on latency constraints, memory safety requirements, and ecosystem libraries.",
    quiz: {
      question: "Which trio of languages compiles directly to native machine code without garbage collection by default?",
      options: ["C, C++, and Rust", "Python, JavaScript, and SQL", "HTML, CSS, and Java", "Python, Go, and C#"],
      correct: 0,
      explanation: "C, C++, and Rust compile natively with deterministic manual or borrow-checked memory management rather than runtime garbage collection."
    }
  },
  {
    id: "c_language",
    title: "C Programming Language: Procedural Systems & Pointers",
    subject: "Computer Science",
    keywords: ["c language", "c programming", "pointers in c", "malloc", "printf"],
    core: "Created by Dennis Ritchie in 1972, C is the foundational procedural systems programming language providing direct memory addressing via pointers, manual heap allocation (`malloc`/`free`), and ultra-fast compiled machine binaries.",
    formulas: [
      "\\text{int } x = 42; \\quad \\text{int* ptr} = \\&x; \\quad \\text{//*ptr accesses } 42"
    ],
    steps: [
      "1. **Minimal Runtime**: Compiles directly to CPU instructions with no virtual machine or garbage collector.",
      "2. **Pointers & Memory**: Manipulates memory addresses directly (`&` address-of, `*` dereference) to build OS kernels like Linux and embedded firmware.",
      "3. **Manual Allocation**: Uses `malloc()` / `calloc()` and explicit `free()` for heap control."
    ],
    analogy: "C is the exposed steel chassis of computing—operating systems, Git, and even Python's CPython runtime are built on top of C.",
    pitfalls: "Forgetting to call `free()` (memory leaks) or writing past array bounds (buffer overflow).",
    quiz: {
      question: "Which operator in C retrieves the memory address of a variable?",
      options: ["& (Address-of operator)", "* (Multiplication/Dereference)", "->", "::"],
      correct: 0,
      explanation: "The unary `&` operator returns the memory address of a variable."
    }
  },
  {
    id: "cpp_language",
    title: "C++ Programming Language: Systems Speed, OOP & STL",
    subject: "Computer Science",
    keywords: ["c++", "cpp", "c plus plus", "stl", "raii"],
    core: "C++ combines low-level hardware performance with Object-Oriented Programming, generic templates, RAII resource safety, and the Standard Template Library (`std::vector`, `std::unordered_map`).",
    formulas: [
      "\\text{RAII: Resource Acquisition Is Initialization (Automatic cleanup on scope exit)}"
    ],
    steps: [
      "1. **Zero-Cost Abstractions**: High-level classes and templates compile down to native assembly without runtime overhead.",
      "2. **Standard Template Library (STL)**: Built-in containers (`vector`, `map`, `set`) and $O(n \\log n)$ sorting algorithms.",
      "3. **Smart Pointers**: `std::unique_ptr` and `std::shared_ptr` prevent memory leaks automatically."
    ],
    analogy: "C++ is a supersonic jet with smart safety assists: you have direct access to hardware speed plus modern structured containers.",
    pitfalls: "Using raw `new`/`delete` instead of modern RAII smart pointers like `std::unique_ptr`.",
    quiz: {
      question: "Which C++ feature automatically releases resources when an object goes out of scope?",
      options: ["RAII (Resource Acquisition Is Initialization)", "Garbage Collection Thread", "Dynamic Eval", "Macro Expansion"],
      correct: 0,
      explanation: "RAII ties resource lifetime to object destructors, automatically freeing memory when leaving scope."
    }
  },
  {
    id: "java_language",
    title: "Java Programming Language: JVM Bytecode & OOP",
    subject: "Computer Science",
    keywords: ["java", "java programming", "jvm", "bytecode", "spring boot"],
    core: "Java is a strongly typed Object-Oriented language compiled to platform-independent `.class` bytecode executed on the Java Virtual Machine (JVM) with automatic garbage collection.",
    formulas: [
      "\\text{.java} \\xrightarrow{\\text{javac}} \\text{.class Bytecode} \\xrightarrow{\\text{JVM JIT}} \\text{Native Execution}"
    ],
    steps: [
      "1. **Write Once, Run Anywhere**: Same compiled bytecode executes across Windows, macOS, Linux, and Android.",
      "2. **JIT Optimization**: HotSpot JVM dynamically compiles frequently run methods to fast machine code.",
      "3. **Enterprise Reliability**: Strong static types, interfaces, and garbage collection power large banking and backend APIs."
    ],
    analogy: "Java bytecode is a standardized shipping container that any port equipped with a JVM crane can unload identically.",
    pitfalls: "Using `==` to compare Java String contents (which compares object references) instead of `.equals()`.",
    quiz: {
      question: "What executes compiled `.class` Java bytecode on different operating systems?",
      options: ["JVM (Java Virtual Machine)", "GCC Linker", "Browser DOM", "SQL Optimizer"],
      correct: 0,
      explanation: "The JVM interprets and JIT-compiles `.class` bytecode into native instructions for the host OS."
    }
  },
  {
    id: "javascript_typescript",
    title: "JavaScript & TypeScript: Asynchronous Event Loop & Web Runtime",
    subject: "Computer Science",
    keywords: ["javascript", "typescript", "node.js", "nodejs", "event loop", "async await"],
    core: "JavaScript powers interactive web browsers and Node.js servers using a single-threaded non-blocking Event Loop (`Promises`, `async`/`await`). TypeScript adds compile-time static types on top of JavaScript.",
    formulas: [
      "\\text{Call Stack} \\to \\text{Microtasks (Promises)} \\to \\text{Event Loop Tick}"
    ],
    steps: [
      "1. **Non-Blocking Event Loop**: Network and timer tasks run asynchronously without freezing UI animations.",
      "2. **Full-Stack Reach**: Runs natively inside browsers (Three.js, React) and on servers (Node.js).",
      "3. **TypeScript**: Catches type mismatches before runtime and compiles cleanly to standard JavaScript."
    ],
    analogy: "JavaScript's Event Loop is like a single chef starting an oven timer and prepping other dishes immediately instead of staring idle at the oven.",
    pitfalls: "Using loose equality `==` (causing weird type coercion like `'5' == 5`) instead of strict `===`.",
    quiz: {
      question: "Which keyword pauses an async function until a Promise resolves without blocking the browser UI?",
      options: ["await", "sleep", "halt", "block"],
      correct: 0,
      explanation: "`await` suspends only the current `async` coroutine while allowing the Event Loop to keep rendering smoothly."
    }
  },
  {
    id: "rust_language",
    title: "Rust: Memory Safety Without Garbage Collection",
    subject: "Computer Science",
    keywords: ["rust", "rust programming", "borrow checker", "ownership in rust", "cargo"],
    core: "Rust guarantees memory and concurrency safety at compile time without a garbage collector using strict Ownership, Borrowing, and Lifetime checks.",
    formulas: [
      "\\text{1 Owner per value} \\implies \\text{Either } N \\text{ readers (\&T) OR } 1 \\text{ writer (\&mut T)}"
    ],
    steps: [
      "1. **Deterministic Drop**: Memory frees cleanly when its owner leaves scope—zero GC pauses.",
      "2. **Borrow Checker**: Eliminates null pointer crashes, dangling references, and multi-threaded data races before compilation completes.",
      "3. **Zero-Cost Performance**: Matches C/C++ speeds for kernels, WebAssembly, and high-throughput servers."
    ],
    analogy: "Rust's Borrow Checker enforces library rules: many people can read a book at once, OR one editor can edit it—never both simultaneously.",
    pitfalls: "Trying to hold simultaneous mutable and immutable references to the same collection.",
    quiz: {
      question: "How does Rust prevent memory leaks and data races?",
      options: ["Compile-time Ownership & Borrow Checker", "Background Mark-and-Sweep GC", "Runtime Interpreter Lock", "Manual free() calls"],
      correct: 0,
      explanation: "Rust enforces strict ownership and aliasing rules at compile time with zero runtime overhead."
    }
  },
  {
    id: "golang_language",
    title: "Go (Golang): Cloud Concurrency & Goroutines",
    subject: "Computer Science",
    keywords: ["golang", "go programming", "go language", "goroutines", "channels in go"],
    core: "Go is Google's compiled, statically typed language built for cloud infrastructure and backend microservices, featuring ~2 KB lightweight goroutines and CSP channels.",
    formulas: [
      "\\text{go worker(ch) // ~2 KB stack lightweight concurrent goroutine}"
    ],
    steps: [
      "1. **Goroutines**: Thousands of concurrent tasks run efficiently across multi-core CPUs.",
      "2. **Channels**: Safe typed message pipes coordinate concurrent goroutines cleanly.",
      "3. **Simplicity & Fast Builds**: Powers Docker, Kubernetes, and modern cloud APIs."
    ],
    analogy: "OS threads are heavy cargo trucks; Go's goroutines are agile electric scooters navigating traffic effortlessly.",
    pitfalls: "Spawning goroutines that block forever on unclosed or unread channels (goroutine leaks).",
    quiz: {
      question: "What lightweight concurrency primitive does Go use?",
      options: ["Goroutines", "JVM Green Threads", "Global Interpreter Lock", "Forked Processes"],
      correct: 0,
      explanation: "Goroutines are tiny (~2 KB initial stack) functions scheduled by the Go runtime across OS threads."
    }
  },
  {
    id: "sql_language",
    title: "SQL (Structured Query Language): Relational Databases",
    subject: "Computer Science",
    keywords: ["sql", "mysql", "postgresql", "select query", "sql join", "relational database"],
    core: "SQL is the standard declarative language for querying and manipulating relational database tables (`SELECT`, `INSERT`, `UPDATE`, `JOIN`, `GROUP BY`) with strict ACID integrity.",
    formulas: [
      "\\text{SELECT * FROM Users INNER JOIN Orders ON Users.id = Orders.user\_id}"
    ],
    steps: [
      "1. **Declarative Queries**: Describe the result set needed; the DB query planner picks optimal B-Tree indexes.",
      "2. **Relational Joins**: Connect normalized tables via primary and foreign keys.",
      "3. **ACID Transactions**: Guarantee Atomicity, Consistency, Isolation, and Durability."
    ],
    analogy: "SQL is handing a librarian an exact query slip instead of searching every shelf manually.",
    pitfalls: "Running `DELETE` or `UPDATE` without a `WHERE` clause!",
    quiz: {
      question: "Which SQL clause filters rows BEFORE grouping/aggregation?",
      options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
      correct: 0,
      explanation: "`WHERE` filters individual rows before `GROUP BY`; `HAVING` filters grouped aggregates afterward."
    }
  },
  {
    id: "basic_science",
    title: "Basic Science & The Scientific Method",
    subject: "Basic Science",
    keywords: ["basic science", "science", "scientific method", "scientific inquiry", "hypothesis", "experiment", "observation"],
    core: "Science is the systematic study of the physical, chemical, and biological universe through evidence-based observation, hypothesis testing, controlled experimentation, and verifiable conclusion.",
    formulas: [
      "\\text{Observation} \\longrightarrow \\text{Hypothesis} \\longrightarrow \\text{Experiment} \\longrightarrow \\text{Data Analysis} \\longrightarrow \\text{Conclusion}"
    ],
    steps: [
      "1. **Formulate a Testable Hypothesis**: Propose a specific, falsifiable explanation for an observed natural phenomenon.",
      "2. **Conduct Controlled Experiments**: Isolate the independent variable while maintaining strict constant control variables.",
      "3. **Analyze Data & Peer Review**: Evaluate quantitative metrics to either support, modify, or falsify the hypothesis."
    ],
    analogy: "The scientific method is like being a cosmic detective: you do not guess or assume; you gather tangible clues, test hypotheses under strict controls, and let empirical evidence uncover universal truth.",
    pitfalls: "Mistaking a correlation for a direct causal relationship, or accepting a hypothesis as established scientific law before independent peer replication.",
    quiz: {
      question: "Which step in the scientific method directly tests a hypothesis?",
      options: ["Controlled Experimentation", "Publishing conclusions", "Guessing an opinion", "Casual guessing"],
      correct: 0,
      explanation: "Controlled experimentation systematically tests predictions made by a hypothesis under repeatable conditions."
    }
  },
  {
    id: "states_of_matter",
    title: "States of Matter: Solid, Liquid, Gas & Plasma",
    subject: "Basic Science",
    keywords: ["states of matter", "solid liquid gas", "matter", "phase change", "melting", "freezing", "evaporation", "condensation", "plasma"],
    core: "Matter exists fundamentally in four classical states: Solid (fixed shape and volume), Liquid (fixed volume conforming to container), Gas (compressible, fills entire volume), and Plasma (conductive ionized gas of ions and free electrons).",
    formulas: [
      "Q = m L_f \\quad \\text{(Latent Heat of Fusion)}, \\quad Q = m L_v \\quad \\text{(Latent Heat of Vaporization)}"
    ],
    steps: [
      "1. **Kinetic Particle Model**: Solid particles vibrate in fixed lattice positions; liquid particles slide past one another; gas particles move rapidly with large inter-particle distances.",
      "2. **Phase Changes**: Melting (solid to liquid), Evaporation/Boiling (liquid to gas), Condensation (gas to liquid), Freezing (liquid to solid), Sublimation (solid to gas).",
      "3. **Plasma Formation**: Ultra-high thermal energy strips electrons from atomic nuclei, creating conductive ionized plasma found in stars, lightning, and fusion reactors."
    ],
    analogy: "Imagine people in a hall: as a solid, they stand holding hands in locked formation; as a liquid, they weave and slide past each other; as a gas, they run around bouncing off walls; as plasma, they run so fast their hats fly off!",
    pitfalls: "Thinking temperature rises during a phase change; temperature remains completely constant until latent heat finishes breaking/forming intermolecular bonds.",
    quiz: {
      question: "Which phase change occurs when a gas transforms directly into a liquid?",
      options: ["Condensation", "Sublimation", "Vaporization", "Melting"],
      correct: 0,
      explanation: "Condensation is the phase transition from gas to liquid when thermal energy is removed."
    }
  },
  {
    id: "atomic_structure",
    title: "Atomic Structure & Periodic Law",
    subject: "Basic Science",
    keywords: ["atom", "atomic structure", "atoms", "protons", "neutrons", "electrons", "nucleus", "periodic table"],
    core: "An atom is the fundamental building unit of all chemical elements. It comprises a central nucleus of positively charged protons and neutral neutrons, surrounded by quantized electron shells.",
    formulas: [
      "A = Z + N \\quad (A = \\text{Mass Number}, Z = \\text{Atomic Number}, N = \\text{Neutrons})",
      "2n^2 \\quad \\text{(Maximum Electron Capacity per Shell } n\\text{)}"
    ],
    steps: [
      "1. **Subatomic Particles**: Protons (+1 charge) define element identity (Z); Neutrons (0 charge) provide nuclear stability; Electrons (-1 charge) dictate bonding.",
      "2. **Shell Capacity**: Electrons occupy energy levels conforming to the $2n^2$ rule (2 in n=1, 8 in n=2, 18 in n=3).",
      "3. **Chemical Bonding**: Atoms share (covalent) or transfer (ionic) valence electrons to achieve stable octet noble-gas configurations."
    ],
    analogy: "An atom is like a solar system: the massive sun in the center is the nucleus (protons and neutrons), while the planets orbiting in precise tracks are the electrons.",
    pitfalls: "Confusing atomic number (number of protons) with atomic mass number (protons plus neutrons).",
    quiz: {
      question: "Which subatomic particle carries a positive electric charge?",
      options: ["Proton", "Electron", "Neutron", "Photon"],
      correct: 0,
      explanation: "Protons carry a +1 elementary electric charge and reside inside the atomic nucleus."
    }
  },
  {
    id: "water_cycle",
    title: "The Water Cycle (Hydrological Engine)",
    subject: "Basic Science",
    keywords: ["water cycle", "hydrological cycle", "evaporation", "transpiration", "precipitation", "condensation", "runoff"],
    core: "The water cycle is the solar-powered continuous movement of water on, above, and below Earth's surface through evaporation, transpiration, condensation, precipitation, and collection.",
    formulas: [
      "\\text{Solar Radiation} + H_2O_{(l)} \\longrightarrow H_2O_{(g)} \\xrightarrow{\\text{Cooling}} \\text{Cloud Condensation} \\longrightarrow \\text{Precipitation}"
    ],
    steps: [
      "1. **Evaporation & Transpiration**: Solar heat converts liquid water into vapor; vegetation transpires moisture into the troposphere.",
      "2. **Condensation**: Rising vapor cools adiabatically and condenses around airborne aerosols to form cloud droplets.",
      "3. **Precipitation & Infiltration**: Saturated droplets fall as rain, snow, or sleet, returning to rivers, aquifers, and oceans."
    ],
    analogy: "The water cycle is Earth's giant solar-powered water filtration recycling system, constantly purifying ocean brine into clean freshwater rain for continents.",
    pitfalls: "Forgetting transpiration from plants—trees and vegetation pump colossal volumes of water vapor into the atmosphere every day!",
    quiz: {
      question: "What powers the continuous circulation of the water cycle?",
      options: ["The Sun (Solar Energy)", "Earth's magnetic field", "Lunar tides alone", "Fossil fuels"],
      correct: 0,
      explanation: "Solar radiation provides the thermal energy that drives evaporation and atmospheric convective circulation."
    }
  },
  {
    id: "cell_biology",
    title: "Cell Biology & Basic Units of Life",
    subject: "Basic Science",
    keywords: ["cell", "cell biology", "cells", "organelles", "mitochondria", "nucleus", "plant cell", "animal cell"],
    core: "Cells are the foundational structural and functional units of all living biology. Eukaryotes possess membrane-bound organelles including the nucleus (genomic DNA) and mitochondria (ATP bio-energy powerhouses).",
    formulas: [
      "C_6H_{12}O_6 + 6O_2 \\xrightarrow{\\text{Mitochondria}} 6CO_2 + 6H_2O + 36\\text{-}38 \\text{ ATP}"
    ],
    steps: [
      "1. **Cell Membrane**: A selective phospholipid bilayer regulating nutrient import and waste export.",
      "2. **The Nucleus**: Houses genomic chromosomes directing cellular protein production and replication.",
      "3. **Mitochondria & Chloroplasts**: Mitochondria oxidize glucose to generate ATP; plant chloroplasts execute photosynthesis."
    ],
    analogy: "A biological cell is like a self-sufficient miniature high-tech city: the nucleus is City Hall, the mitochondria are the power plants, the ribosomes are manufacturing factories, and the cell membrane is the gated border.",
    pitfalls: "Confusing plant and animal cells: plant cells have rigid cellulose cell walls, large central vacuoles, and chloroplasts, which animal cells lack.",
    quiz: {
      question: "Which cellular organelle is universally known as the powerhouse of the cell?",
      options: ["Mitochondria", "Nucleus", "Ribosome", "Endoplasmic Reticulum"],
      correct: 0,
      explanation: "Mitochondria produce cellular energy in the form of ATP through cellular respiration."
    }
  },
  {
    id: "solar_system",
    title: "The Solar System & Planetary Mechanics",
    subject: "Basic Science",
    keywords: ["solar system", "planets", "earth", "sun", "astronomy", "orbit", "mars", "jupiter"],
    core: "The solar system consists of the Sun and eight gravitationally bound planets in elliptical orbits: inner rocky terrestrial worlds (Mercury, Venus, Earth, Mars) and outer gas and ice giants (Jupiter, Saturn, Uranus, Neptune).",
    formulas: [
      "T^2 \\propto a^3 \\quad \\text{(Kepler's Third Law: Period Squared is proportional to Semimajor Axis Cubed)}"
    ],
    steps: [
      "1. **The Sun**: A G-type main sequence star holding 99.86% of the solar system's total mass.",
      "2. **Inner Rocky Planets**: Mercury, Venus, Earth, Mars have dense mineral surfaces and metallic cores.",
      "3. **Outer Giants**: Jupiter and Saturn are massive hydrogen-helium gas giants; Uranus and Neptune are ice giants containing volatile ammonia and methane ices."
    ],
    analogy: "Think of the Sun as an immense anchor at the center of an ice-skating rink, while planets swing around on tethered cables at velocities dictated by their distance.",
    pitfalls: "Thinking planetary orbits are perfect circles; according to Kepler's First Law, all orbits are ellipses with the Sun at one focal point.",
    quiz: {
      question: "What is the largest planet in our solar system?",
      options: ["Jupiter", "Saturn", "Neptune", "Earth"],
      correct: 0,
      explanation: "Jupiter is by far the largest planet, with over 2.5 times the mass of all other solar system planets combined."
    }
  },
  {
    id: "light_and_sound",
    title: "Physics of Light & Sound Waves",
    subject: "Basic Science",
    keywords: ["light and sound", "light", "sound", "reflection", "refraction", "optics", "speed of light", "speed of sound"],
    core: "Light is a transverse electromagnetic wave (photons) capable of traveling through vacuum at $c \\approx 3 \\times 10^8 \\text{ m/s}$. Sound is a longitudinal mechanical compression wave requiring a material medium, traveling through air at approximately $343 \\text{ m/s}$ ($20^\\circ\\text{C}$).",
    formulas: [
      "v = f \\lambda \\quad (\\text{Wave Speed} = \\text{Frequency} \\times \\text{Wavelength})",
      "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\quad (\\text{Snell's Law of Refraction})"
    ],
    steps: [
      "1. **Light Propagation**: Moves through vacuum without physical medium; exhibits reflection (angle of incidence equals reflection) and refraction (bending when changing optical media).",
      "2. **Sound Propagation**: Oscillates particles along the direction of wave travel; cannot travel through a vacuum.",
      "3. **Speed Disparity**: Light travels roughly one million times faster than sound in air, explaining why lightning is seen before thunder is heard."
    ],
    analogy: "Sound is like falling dominoes (it needs physical dominoes to travel); light is like a laser beam shot through outer space (it carries its own electromagnetic fields).",
    pitfalls: "Assuming sound can travel through the vacuum of space. Without atomic particles to collide and oscillate, sound cannot propagate!",
    quiz: {
      question: "Why can light travel through the vacuum of space while sound cannot?",
      options: ["Light is electromagnetic; sound requires a physical medium", "Sound is too heavy", "Light has no energy", "Sound travels faster"],
      correct: 0,
      explanation: "Light consists of self-propagating electromagnetic fields requiring no medium, whereas sound is a mechanical wave requiring vibrating matter."
    }
  },
  {
    id: "calculus_derivatives",
    title: "Derivatives & Rate of Change",
    subject: "Mathematics",
    keywords: ["derivative", "rate of change", "slope", "calculus", "tangent", "differentiation", "power rule"],
    core: "A derivative measures the sensitivity to change of a function value with respect to a change in its argument. Geometrically, it is the exact slope of the tangent line to the function graph at any given point.",
    formulas: [
      "\\frac{df}{dx} = \\lim_{\\Delta x \\to 0} \\frac{f(x + \\Delta x) - f(x)}{\\Delta x}",
      "\\frac{d}{dx}[x^n] = n x^{n-1} \\quad \\text{(Power Rule)}",
      "\\frac{d}{dx}[u \\cdot v] = u'v + uv' \\quad \\text{(Product Rule)}",
      "\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x) \\quad \\text{(Chain Rule)}"
    ],
    steps: [
      "1. **Identify the Function Type**: Determine whether the function is polynomial, trigonometric, exponential, or a composite.",
      "2. **Decompose Composite Structures**: For nested functions like \\sin(3x^2), set the outer function u(v) and inner function v(x).",
      "3. **Differentiate Systematically**: Differentiate the outer function with respect to the inner, then multiply by the inner function's derivative.",
      "4. **Evaluate at the Point**: Substitute the target x-coordinate to find instantaneous velocity, acceleration, or slope."
    ],
    analogy: "Think of a road trip: your total distance divided by hours is your *average speed*. But the exact number showing on your speedometer at 2:14:03 PM is the *derivative*—the instantaneous rate of change right now.",
    pitfalls: "Students frequently confuse the derivative of \\frac{1}{x} (which is -x^{-2}) with \\ln(x). Also, forgetting to multiply by the inner derivative in Chain Rule problems is the #1 lost mark on AP & college calculus exams!",
    quiz: {
      question: "What is the derivative of f(x) = \\sin(4x) with respect to x?",
      options: ["\\cos(4x)", "4 \\cos(4x)", "-4 \\cos(4x)", "\\frac{1}{4} \\cos(4x)"],
      correct: 1,
      explanation: "By the Chain Rule: \\frac{d}{dx}[\\sin(u)] = \\cos(u) \\cdot u'. Here u = 4x, so u' = 4. Result: 4\\cos(4x)."
    },
    graph: { fn: "Math.sin(x)", label: "f(x) = sin(x)", color: "#38bdf8" }
  },
  {
    id: "calculus_integrals",
    title: "Definite & Indefinite Integrals",
    subject: "Mathematics",
    keywords: ["integral", "integration", "area under curve", "antiderivative", "riemann sum", "fundamental theorem"],
    core: "Integration is the continuous mathematical accumulation of discrete quantities, representing the signed area bounded between a curve and the horizontal axis. It serves as the inverse operation to differentiation.",
    formulas: [
      "\\int_{a}^{b} f(x) \\, dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\Delta x = F(b) - F(a)",
      "\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)",
      "\\int \\frac{1}{x} \\, dx = \\ln|x| + C"
    ],
    steps: [
      "1. **Antiderivative Search**: Find a primitive function F(x) such that F'(x) = f(x).",
      "2. **Apply Integration Techniques**: Use u-substitution for composite integrands, or Integration by Parts (\\int u \\, dv = uv - \\int v \\, du).",
      "3. **Compute Boundary Values**: For definite integrals, evaluate F(upper bound) - F(lower bound).",
      "4. **Add Integration Constant**: For indefinite integrals, always maintain the arbitrary constant + C."
    ],
    analogy: "If a leaky pipe drips water at varying rates each minute, differentiation tells you how fast it's dripping at this exact second; integration measures the total gallons of water that pooled up in the bucket over the whole night.",
    pitfalls: "Forgetting the absolute value signs in \\int \\frac{1}{x} dx = \\ln|x| + C, or forgetting to adjust the upper and lower integration limits when doing u-substitution.",
    quiz: {
      question: "Evaluate \\int_{0}^{2} 3x^2 \\, dx.",
      options: ["6", "8", "12", "16"],
      correct: 1,
      explanation: "The antiderivative of 3x^2 is x^3. Evaluating from 0 to 2 yields: 2^3 - 0^3 = 8."
    },
    graph: { fn: "x * x", label: "f(x) = x²", color: "#a855f7" }
  },
  {
    id: "linear_algebra_eigen",
    title: "Eigenvalues & Eigenvectors",
    subject: "Mathematics",
    keywords: ["eigenvalue", "eigenvector", "matrix", "linear algebra", "characteristic equation", "transformation", "pca"],
    core: "An eigenvector of a linear transformation is a non-zero vector that changes at most by a scalar factor (the eigenvalue) when that linear transformation is applied to it. In essence, it maintains its original spatial direction.",
    formulas: [
      "A \\mathbf{v} = \\lambda \\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0}",
      "\\det(A - \\lambda I) = 0 \\quad \\text{(Characteristic Polynomial)}",
      "\\text{Trace}(A) = \\sum_{i} \\lambda_i, \\quad \\det(A) = \\prod_{i} \\lambda_i"
    ],
    steps: [
      "1. **Form the Characteristic Equation**: Construct the matrix (A - \\lambda I) and compute its determinant \\det(A - \\lambda I) = 0.",
      "2. **Solve for Eigenvalues (\\lambda)**: Find the roots of the resulting polynomial of degree n.",
      "3. **Find the Null Space**: For each eigenvalue \\lambda, substitute back into (A - \\lambda I)\\mathbf{v} = \\mathbf{0}.",
      "4. **Extract Basis Vectors**: Row-reduce to determine the non-trivial eigenvectors spanning the eigenspace."
    ],
    analogy: "Imagine stretching a square rubber sheet diagonally. Most arrows drawn on the rubber will rotate and change angle. But the arrows lying precisely along the diagonal stretch direction don't rotate at all—they just stretch longer. Those special arrows are the eigenvectors, and how much longer they stretch is the eigenvalue!",
    pitfalls: "Assuming all matrices have distinct real eigenvalues (many have repeated or complex eigenvalues), or forgetting that the zero vector \\mathbf{0} is strictly forbidden from being an eigenvector by definition.",
    quiz: {
      question: "If a 2x2 matrix has eigenvalues \\lambda_1 = 3 and \\lambda_2 = 5, what is its determinant?",
      options: ["8", "15", "2", "225"],
      correct: 1,
      explanation: "The determinant of any square matrix equals the product of its eigenvalues: \\det(A) = \\lambda_1 \\cdot \\lambda_2 = 3 \\cdot 5 = 15."
    }
  },
  {
    id: "physics_newton",
    title: "Newton's Laws of Classical Mechanics",
    subject: "Physics",
    keywords: ["newton", "force", "acceleration", "f=ma", "inertia", "gravity", "mechanics"],
    core: "Sir Isaac Newton's three laws of motion establish the classical relationship between physical bodies, forces acting upon them, and the resulting kinetic trajectories.",
    formulas: [
      "\\sum \\mathbf{F} = \\mathbf{0} \\implies \\mathbf{v} = \\text{const} \\quad \\text{(Inertia)}",
      "\\mathbf{F}_{\\text{net}} = m \\mathbf{a} = \\frac{d\\mathbf{p}}{dt} \\quad \\text{(Force = Mass \\times Acceleration)}",
      "\\mathbf{F}_{12} = -\\mathbf{F}_{21} \\quad \\text{(Action = Reaction)}"
    ],
    steps: [
      "1. **Free-Body Diagram (FBD)**: Isolate the target object and draw every external force vector acting on it (gravity, normal force, friction, tension).",
      "2. **Decompose Orthogonally**: Resolve vectors into perpendicular axes (typically x-axis along motion and y-axis perpendicular).",
      "3. **Apply \\sum F = ma**: Formulate \\sum F_x = m a_x and \\sum F_y = m a_y.",
      "4. **Solve System of Equations**: Compute acceleration, tension, or coefficient of friction."
    ],
    analogy: "A heavy bowling ball sitting on smooth ice won't move until you push it (1st Law). When you push it, the harder you push, the faster it speeds up, but if it were a massive boulder with 10x the mass, it would speed up 10x slower (2nd Law). And when your hand pushes the ball, you feel the ball pressing equally hard back into your palm (3rd Law).",
    pitfalls: "Action-reaction pairs **never** act on the same object! Gravitational pull on a book and the normal force from the desk are NOT an action-reaction pair (they happen to balance, but the reaction to Earth pulling the book is the book pulling Earth).",
    quiz: {
      question: "A 5 kg mass accelerates at 4 m/s² on a frictionless surface. What net force was applied?",
      options: ["1.25 N", "9.8 N", "20 N", "40 N"],
      correct: 2,
      explanation: "F = m * a = 5 kg * 4 m/s² = 20 Newtons."
    },
    graph: { fn: "4 * x", label: "v(t) = 4t", color: "#22c55e" }
  },
  {
    id: "physics_electromagnetism",
    title: "Maxwell's Equations & Electromagnetism",
    subject: "Physics",
    keywords: ["maxwell", "electromagnetism", "magnetic field", "electric field", "gauss", "faraday", "ampere", "light"],
    core: "Maxwell's four differential equations unify electricity, magnetism, and light into a single coherent classical field theory, demonstrating that light itself is a propagating transverse electromagnetic wave.",
    formulas: [
      "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0} \\quad \\text{(Gauss's Law for Electricity)}",
      "\\nabla \\cdot \\mathbf{B} = 0 \\quad \\text{(Gauss's Law for Magnetism - No Monopoles)}",
      "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\quad \\text{(Faraday's Law of Induction)}",
      "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t} \\quad \\text{(Ampere-Maxwell Law)}",
      "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8 \\, \\text{m/s}"
    ],
    steps: [
      "1. **Electric Charges Produce Divergence**: Stationary charges create electric flux proportional to enclosed charge.",
      "2. **Continuous Magnetic Lines**: Magnetic field lines form closed loops with zero divergence; isolated magnetic monopoles do not exist.",
      "3. **Dynamic Induction**: A changing magnetic field curls an electric field into existence (powering generators and transformers).",
      "4. **Displacement Current**: A changing electric field produces a curling magnetic field, allowing electromagnetic waves to travel through the vacuum of space at the speed of light c."
    ],
    analogy: "Electricity and magnetism are two dance partners passing a ball back and forth: an oscillating electric field sparks a magnetic field, which immediately collapses to regenerate the electric field. This endless leapfrog through empty space is what we call sunlight!",
    pitfalls: "Students often forget Maxwell's addition to Ampere's Law: the \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t} displacement current term. Without this term, electromagnetic radiation could not self-propagate in a vacuum!",
    quiz: {
      question: "Which equation proves that isolated magnetic monopoles have never been observed?",
      options: ["\\nabla \\cdot \\mathbf{E} = \\rho / \\varepsilon_0", "\\nabla \\cdot \\mathbf{B} = 0", "\\nabla \\times \\mathbf{E} = -\\partial B / \\partial t", "V = IR"],
      correct: 1,
      explanation: "\\nabla \\cdot \\mathbf{B} = 0 (divergence of B is zero) states that magnetic field lines never originate or terminate on single magnetic charges; they always form closed loops."
    }
  },
  {
    id: "cs_quicksort",
    title: "QuickSort & Divide-and-Conquer Analysis",
    subject: "Computer Science",
    keywords: ["quicksort", "sorting", "algorithm", "divide and conquer", "pivot", "big o", "complexity"],
    core: "QuickSort is a cache-friendly, comparison-based sorting algorithm that operates in-place. It partitions an array around a chosen pivot element such that all smaller values precede the pivot and all larger values follow it, recurring on sub-arrays.",
    formulas: [
      "T(n) = 2T(n/2) + O(n) \\implies O(n \\log n) \\quad \\text{(Average / Best Case)}",
      "T(n) = T(n-1) + O(n) \\implies O(n^2) \\quad \\text{(Worst Case)}",
      "\\text{Auxiliary Space: } O(\\log n) \\quad \\text{(Stack depth with tail-call optimization)}"
    ],
    steps: [
      "1. **Pivot Selection**: Select an element using Lomuto, Hoare, or Median-of-Three sampling to minimize imbalance.",
      "2. **Two-Pointer Partition**: Scan from both ends; swap inverted elements until pointers cross.",
      "3. **Pivot Placement**: Place the pivot at its exact sorted terminal index in O(n) time.",
      "4. **Divide & Conquer**: Recursively sort the left sub-array and right sub-array independently."
    ],
    analogy: "Imagine organizing students by height: pick one student in the middle. Everyone shorter runs to the left side of the gym; everyone taller runs to the right. That chosen student is now permanently in their correct spot forever! Now repeat the same game with the left and right groups.",
    pitfalls: "Never pick the first or last element as the pivot in production code! If the input list is already sorted, picking the first element creates recursive stacks of depth n, leading to catastrophic O(n^2) runtime and call-stack overflow.",
    quiz: {
      question: "What is the average time complexity of QuickSort on an array of length n?",
      options: ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"],
      correct: 1,
      explanation: "On average, each partitioning step halves the problem size, yielding a recursion tree of height log n with O(n) work per level, totaling O(n log n)."
    }
  },
  {
    id: "cs_neural_networks",
    title: "Neural Networks & Backpropagation",
    subject: "Computer Science / AI",
    keywords: ["neural network", "backpropagation", "gradient descent", "deep learning", "activation function", "weights", "biases"],
    core: "Artificial neural networks are universal function approximators composed of interconnected layers of artificial neurons. They learn parameters (weights W and biases b) by minimizing a loss function via stochastic gradient descent and reverse-mode automatic differentiation (backpropagation).",
    formulas: [
      "\\mathbf{z}^{[l]} = W^{[l]} \\mathbf{a}^{[l-1]} + \\mathbf{b}^{[l]}, \\quad \\mathbf{a}^{[l]} = \\sigma(\\mathbf{z}^{[l]})",
      "\\mathcal{L}(y, \\hat{y}) = -\\left[ y \\log(\\hat{y}) + (1-y)\\log(1-\\hat{y}) \\right] \\quad \\text{(Cross-Entropy)}",
      "\\frac{\\partial \\mathcal{L}}{\\partial W^{[l]}} = \\frac{\\partial \\mathcal{L}}{\\partial \\mathbf{z}^{[l]}} (\\mathbf{a}^{[l-1]})^T \\quad \\text{(Chain Rule of Calculus)}",
      "W := W - \\alpha \\frac{\\partial \\mathcal{L}}{\\partial W} \\quad \\text{(Weight Update)}"
    ],
    steps: [
      "1. **Forward Pass**: Feed inputs through each layer with matrix multiplication and non-linear activation (ReLU, GELU, Sigmoid).",
      "2. **Loss Computation**: Measure the discrepancy between predictions and ground-truth targets.",
      "3. **Backward Pass (Backprop)**: Propagate gradients backward from the output layer through each neuron using the multivariable chain rule.",
      "4. **Optimizer Step**: Update weights against the gradient vector scaled by learning rate \\alpha."
    ],
    analogy: "Think of a soundboard with thousands of volume knobs. A song plays, but the bass is too loud and distorted. Backpropagation is like having a supervisor listen to the distortion, calculate exactly how much each specific knob contributed to the mistake, and nudge each knob slightly in the right direction until the music sounds perfect.",
    pitfalls: "Vanishing and exploding gradients! In deep architectures with Sigmoid activations, derivatives become tiny (< 0.25), causing early layers to stop learning completely. Using ReLU/LeakyReLU, LayerNorm, and Residual Connections (ResNets) solves this.",
    quiz: {
      question: "Which mathematical rule powers the backpropagation algorithm?",
      options: ["Pythagorean Theorem", "Chain Rule of Calculus", "L'Hôpital's Rule", "Bayes' Rule"],
      correct: 1,
      explanation: "Backpropagation is simply the recursive application of the multivariable Chain Rule of Calculus to compute partial derivatives of loss with respect to all internal network weights."
    }
  },
  {
    id: "bio_dna_replication",
    title: "DNA Replication & Semiconservative Synthesis",
    subject: "Biology",
    keywords: ["dna", "replication", "helicase", "polymerase", "okazaki", "double helix", "adenine", "thymine", "genetics"],
    core: "DNA replication is the semiconservative biochemical process by which an organism duplicates its genetic code prior to cell division, producing two identical DNA molecules each comprising one conserved parental strand and one newly synthesized daughter strand.",
    formulas: [
      "\\text{Chargaff's Rule: } [A] = [T] \\quad (2 \\text{ H-bonds}), \\quad [G] = [C] \\quad (3 \\text{ H-bonds})",
      "5' \\to 3' \\text{ Direction of Nucleic Acid Polymerization}"
    ],
    steps: [
      "1. **Helicase Unzipping**: Helicase hydrolyzes ATP to separate complementary base pairs at replication origins.",
      "2. **RNA Priming**: Primase synthesizes RNA primers, providing the required 3'-OH anchor for DNA Polymerase.",
      "3. **Leading vs Lagging Strand**: The leading strand elongates continuously toward the fork; the lagging strand is built discontinuously in Okazaki fragments.",
      "4. **Ligation**: Exonuclease replaces RNA primers with DNA, and DNA Ligase seals the phosphodiester nicks."
    ],
    analogy: "Imagine an architectural master blueprint that cannot leave the office vault. Workers unbolt the two pages (Helicase), clamp down carbon paper (Primers), trace along the lines (Polymerase), and tape the finished sheets together (Ligase) so each of two job sites gets an exact blueprint copy.",
    pitfalls: "A classic misconception is that DNA Polymerase can synthesize from scratch without a primer. It **strictly requires** an existing 3'-OH group to attach the next incoming deoxynucleotide!",
    quiz: {
      question: "Why is the lagging DNA strand synthesized discontinuously in Okazaki fragments?",
      options: [
        "DNA Polymerase can only synthesize in the 5' to 3' direction",
        "Helicase only unzips half the DNA at a time",
        "RNA primers can only bind to thymine bases",
        "Ligase runs out of ATP"
      ],
      correct: 0,
      explanation: "Because the two DNA strands run antiparallel (5' to 3' and 3' to 5') and DNA Polymerase can only add nucleotides in the 5' to 3' direction, the lagging strand must be synthesized backward in discontinuous bursts as the fork opens."
    }
  },
  {
    id: "chem_thermodynamics",
    title: "Gibbs Free Energy & Reaction Spontaneity",
    subject: "Chemistry",
    keywords: ["gibbs", "free energy", "enthalpy", "entropy", "spontaneous", "exothermic", "endothermic", "thermodynamics"],
    core: "Gibbs Free Energy (\\Delta G) predicts whether a chemical or physical transformation will occur spontaneously at constant temperature and pressure by balancing enthalpy (heat changes) against entropy (dispersion of energy).",
    formulas: [
      "\\Delta G = \\Delta H - T \\Delta S",
      "\\Delta G < 0 \\implies \\text{Spontaneous (Exergonic)}",
      "\\Delta G = 0 \\implies \\text{Dynamic Equilibrium}",
      "\\Delta G > 0 \\implies \\text{Non-Spontaneous (Endergonic)}",
      "\\Delta G^\\circ = -RT \\ln(K_{\\text{eq}})"
    ],
    steps: [
      "1. **Calculate Enthalpy (\\Delta H)**: Determine whether the reaction releases heat (\\Delta H < 0, exothermic) or absorbs heat (\\Delta H > 0, endothermic).",
      "2. **Calculate Entropy (\\Delta S)**: Determine if disorder/microstates increase (\\Delta S > 0) or decrease (\\Delta S < 0).",
      "3. **Incorporate Absolute Temperature (T in Kelvin)**: Scale \\Delta S by T in Kelvin.",
      "4. **Evaluate \\Delta G**: If \\Delta H - T\\Delta S < 0, the reaction proceeds forward spontaneously without continuous external energy input."
    ],
    analogy: "Enthalpy is like money in your wallet (nature prefers spending energy to relax), and Entropy is like your dorm room's natural tendency to get messy without cleaning. If a reaction gives off heat and creates a glorious mess, the universe lets it happen instantly with zero resistance (\\Delta G < 0)!",
    pitfalls: "Spontaneous does **NOT** mean fast! A reaction can have a hugely negative \\Delta G (like diamond transforming into graphite), but take billions of years because of an immense kinetic activation energy barrier ($E_a$).",
    quiz: {
      question: "If a reaction has \\Delta H > 0 (endothermic) and \\Delta S > 0 (entropy increases), under what conditions is it spontaneous?",
      options: ["At all temperatures", "Only at high temperatures where T*\\Delta S > \\Delta H", "Only at low temperatures", "Never spontaneous"],
      correct: 1,
      explanation: "Since \\Delta G = \\Delta H - T\\Delta S, when both terms are positive, \\Delta G only becomes negative when the temperature T is high enough that T*\\Delta S surpasses \\Delta H."
    }
  },
  {
    id: "study_feynman",
    title: "The Feynman Technique & Active Recall",
    subject: "Study Strategy",
    keywords: ["feynman", "study", "active recall", "spaced repetition", "learning", "exam", "memory", "revision"],
    core: "The Feynman Technique is a mental learning model formulated by Nobel laureate physicist Richard Feynman. It asserts that true understanding of any topic is proven when you can explain it simply and intuitively to a complete novice without using technical jargon.",
    formulas: [
      "R = e^{-t / S} \\quad \\text{(Ebbinghaus Forgetting Curve: Retention decays exponentially without recall)}",
      "\\text{Mastery} = \\text{Simplicity} \\times \\text{Analogy} \\times \\text{Zero Jargon}"
    ],
    steps: [
      "1. **Choose a Target Concept**: Write the concept at the top of a blank page.",
      "2. **Explain to a 12-Year-Old**: Write an explanation using simple language, everyday analogies, and clear diagrams. Avoid copying textbook phrases.",
      "3. **Identify Gaps & Bottlenecks**: When you get stuck or resort to buzzwords, stop! That is your blind spot.",
      "4. **Targeted Review & Refine**: Return to primary sources to re-learn that specific gap, then simplify your explanation until it flows effortlessly."
    ],
    analogy: "If you can't teach a dog to fetch a stick, you don't know where the stick is. If you have to hide behind complicated $10 words to explain how a battery works, you don't actually understand how the battery works—you just memorized the textbook glossary.",
    pitfalls: "The 'Illusion of Competence': Re-reading notes or highlighting text creates false familiarity. Your brain recognizes the words, but cannot generate them independently on an exam. Always test yourself with **closed-book active recall**!",
    quiz: {
      question: "According to cognitive science, which revision technique yields the highest long-term retention?",
      options: [
        "Re-reading highlighted textbook chapters multiple times",
        "Active recall and spaced testing without looking at notes",
        "Cramming 8 hours the night before the exam",
        "Listening to lectures passively while sleeping"
      ],
      correct: 1,
      explanation: "Active recall forces the brain to retrieve information from neural pathways, which strengthens synaptic connections far more than passive re-reading."
    }
  },
  {
    id: "comm_7cs",
    title: "The 7 C's of Effective Communication",
    subject: "Communication Skills",
    keywords: ["communication", "communication skills", "7 c", "7 cs of communication", "effective communication", "verbal communication"],
    core: "Effective communication is the purposeful transmission and mutual decoding of ideas, thoughts, and emotions. The universally recognized framework is the 7 C's of Communication: Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous.",
    formulas: [
      "\\text{Communication Loop: } \\text{Sender (Encode)} \\to \\text{Message (Channel)} \\to \\text{Receiver (Decode)} \\to \\text{Feedback}",
      "\\text{Mehrabian's Rule: } 55\\% \\text{ Body Language} + 38\\% \\text{ Vocal Tone} + 7\\% \\text{ Verbal Content}",
      "\\text{The 7 C's: } \\{\\text{Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous}\\}"
    ],
    steps: [
      "1. **Clarity**: State your central thesis immediately; avoid unnecessary jargon and convoluted sentence structures.",
      "2. **Conciseness**: Eliminate conversational filler ('um', 'you know', 'basically'); respect your listener's time and attention span.",
      "3. **Concreteness**: Support statements with measurable facts, quantitative metrics, and tangible real-world examples.",
      "4. **Correctness & Coherence**: Verify grammatical and factual accuracy; arrange your arguments in a logical sequential progression.",
      "5. **Completeness & Courtesy**: Provide all essential information needed for the receiver to act, delivered with empathetic, professional respect."
    ],
    analogy: "Think of communication like an electrical circuit: unless the sender's signal closes the feedback loop at the receiver's end with minimal resistance (noise), no actual energy or message has been transferred.",
    pitfalls: "Confusing *hearing* with *active listening*, and ignoring non-verbal cues—listeners absorb emotional intent and sincerity primarily from posture, gaze, and vocal pacing, not bare vocabulary alone!",
    quiz: {
      question: "In the 7 C's of Communication, which principle requires backing up statements with specific facts and figures rather than vague generalizations?",
      options: ["Concrete", "Concise", "Courteous", "Coherent"],
      correct: 0,
      explanation: "Concreteness ensures statements are supported by specific data, measurable facts, and tangible examples rather than ambiguity."
    }
  },
  {
    id: "comm_star",
    title: "The STAR Method for Behavioral Interviews",
    subject: "Communication Skills",
    keywords: ["star method", "interview skills", "job interview", "behavioral question", "interview preparation", "mock interview"],
    core: "The STAR technique (Situation, Task, Action, Result) is the gold standard framework for structuring compelling answers to behavioral interview questions, transforming past experiences into quantifiable proof of competence.",
    formulas: [
      "\\text{STAR Breakdown: } \\text{Situation (20\\%)} + \\text{Task (15\\%)} + \\text{Action (50\\%)} + \\text{Result (15\\%)}",
      "\\text{Measurable Impact: } \\text{Action Taken} \\implies \\Delta \\text{Metric (e.g. +40\\% throughput, -25\\% latency)}"
    ],
    steps: [
      "1. **Situation (Context)**: Set the scene briefly—describe the company, project, team challenge, or bottleneck.",
      "2. **Task (Responsibility)**: Define your personal role, the target goal, and the constraints (time, budget, resources).",
      "3. **Action (The Core 50%)**: Detail the exact engineering steps, leadership decisions, and tools YOU employed to solve it.",
      "4. **Result (Impact)**: Quantify the outcome with concrete numbers, business impact, and key engineering lessons learned."
    ],
    analogy: "Telling a story using STAR is like directing a short film: introduce the setting, introduce the looming conflict, spotlight the protagonist taking decisive action, and close with the triumphant measurable resolution.",
    pitfalls: "Using 'We' instead of 'I'—interviewers want to evaluate YOUR personal contribution, critical thinking, and technical execution, not what the entire team did collectively!",
    quiz: {
      question: "In the STAR interview response technique, which phase should take the majority (approx. 50%) of your answer time?",
      options: ["Action (What specific steps you took)", "Situation (Background story)", "Task (What was assigned)", "Result (Final metric)"],
      correct: 0,
      explanation: "The Action component is the heart of the STAR method; interviewers want to assess your personal execution, problem-solving, and technical contribution."
    }
  },
  {
    id: "math_bayes",
    title: "Bayes' Theorem & Conditional Probability",
    subject: "Mathematics",
    keywords: ["bayes", "bayes theorem", "conditional probability", "prior probability", "posterior", "likelihood", "bayes rule"],
    core: "Bayes' Theorem calculates the conditional probability of an event based on prior knowledge of conditions related to the event, providing the mathematical foundation for updating beliefs as new evidence arrives.",
    formulas: [
      "P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)} \\quad \\text{(Bayes' Rule)}",
      "P(B) = P(B|A)P(A) + P(B|\\neg A)P(\\neg A) \\quad \\text{(Law of Total Probability)}",
      "\\text{Posterior} = \\frac{\\text{Likelihood} \\times \\text{Prior}}{\\text{Marginal Evidence}}"
    ],
    steps: [
      "1. **Establish Prior P(A)**: The initial baseline probability before observing new evidence (e.g. disease prevalence in a population).",
      "2. **Determine Likelihood P(B|A)**: The probability that the evidence occurs given that the hypothesis is true (e.g. sensitivity / true positive rate).",
      "3. **Compute Marginal Evidence P(B)**: The total probability of observing the evidence across all scenarios using the Law of Total Probability.",
      "4. **Calculate Posterior P(A|B)**: The updated, revised confidence in the hypothesis after incorporating evidence."
    ],
    analogy: "A weather forecast: you start with a 20% prior chance of rain, but after spotting dark gathering storm clouds, Bayes' Theorem calculates your updated 85% posterior confidence.",
    pitfalls: "The Base Rate Fallacy: In a 99% accurate test for a rare 1-in-1,000 disease, a positive test still yields only ~9% actual disease probability because the vast majority are healthy false positives!",
    quiz: {
      question: "If a disease has 1% prevalence and a test has 90% sensitivity and 90% specificity, why is the posterior probability of having the disease given a positive test only ~8.3%?",
      options: ["Because false positives from the large healthy population outnumber true positives", "Because the test has a broken likelihood ratio", "Because Bayes theorem only applies to coin flips", "Because 90% + 90% is less than 200%"],
      correct: 0,
      explanation: "The massive healthy majority (99%) produces 10% false positives (~9.9 people per 100), dwarfing the 0.9 true positives, so ~0.9 / (0.9 + 9.9) ≈ 8.3%."
    }
  },
  {
    id: "math_clt",
    title: "Central Limit Theorem & Normal Distribution",
    subject: "Mathematics",
    keywords: ["central limit theorem", "clt", "normal distribution", "bell curve", "standard error", "gaussian distribution", "sampling distribution"],
    core: "The Central Limit Theorem (CLT) proves that the distribution of sample means approaches a normal (Gaussian) distribution as the sample size increases (n >= 30), regardless of the shape of the underlying population distribution.",
    formulas: [
      "\\bar{X}_n \\xrightarrow{d} \\mathcal{N}\\left(\\mu, \\frac{\\sigma^2}{n}\\right) \\quad \\text{as } n \\to \\infty",
      "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\quad \\text{(Standard Normal Z-Score)}",
      "\\text{Standard Error (SE)} = \\frac{\\sigma}{\\sqrt{n}}"
    ],
    steps: [
      "1. **Universal Independence**: Applies to any independent, identically distributed (i.i.d.) random variables with finite mean and variance.",
      "2. **Rule of Sample Size (n >= 30)**: Even if the population is heavily skewed, sample sizes of n >= 30 yield a symmetrical bell-shaped sampling distribution.",
      "3. **Standard Error Shrinkage**: The standard error decreases by sqrt(n), concentrating sample means tightly around the true population mean.",
      "4. **Inferential Statistics Foundation**: Powers p-values, hypothesis tests, confidence intervals, and polling margins of error."
    ],
    analogy: "Roll a single 6-sided die: every number 1 to 6 has equal flat probability. But roll 30 dice and average them: getting an average near 1 or 6 is nearly impossible, forming a sharp Gaussian peak right at 3.5!",
    pitfalls: "The CLT applies to the distribution of SAMPLE MEANS, NOT the raw individual data points! The raw population data retains whatever shape it originally had.",
    quiz: {
      question: "If you quadruple the sample size from n = 25 to n = 100, what happens to the standard error of the mean?",
      options: ["It is cut in half (divided by 2)", "It is divided by 4", "It quadruples", "It remains unchanged"],
      correct: 0,
      explanation: "Because SE = σ / √n, replacing n with 4n divides the denominator by √4 = 2, cutting standard error in half."
    }
  },
  {
    id: "math_fourier",
    title: "Fourier Transform & Harmonic Signal Decomposition",
    subject: "Mathematics",
    keywords: ["fourier transform", "fourier analysis", "fft", "frequency domain", "spectrogram", "signal processing", "harmonics"],
    core: "The Fourier Transform mathematically decomposes any continuous time-domain waveform into the sum of infinite constituent sine and cosine waves of varying frequencies, amplitudes, and phases.",
    formulas: [
      "\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(t) e^{-2\\pi i \\xi t} \\, dt \\quad \\text{(Continuous Fourier Transform)}",
      "f(t) = \\int_{-\\infty}^{\\infty} \\hat{f}(\\xi) e^{2\\pi i \\xi t} \\, d\\xi \\quad \\text{(Inverse Fourier Transform)}",
      "e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\quad \\text{(Euler's Integration Formula)}"
    ],
    steps: [
      "1. **Time Domain to Frequency Domain**: Transforms functions of time f(t) into a spectrum of frequencies showing what musical notes or waves are present.",
      "2. **Euler Rotor Multiplication**: Multiplies the signal by rotating complex exponential e^(-2pi i xi t) that winds the waveform around the origin in the complex plane.",
      "3. **Center of Mass Integration**: When the winding frequency matches a natural frequency of the signal, the points align to create a distinct amplitude spike.",
      "4. **Fast Fourier Transform (FFT)**: The Cooley-Tukey algorithm computes the Discrete Fourier Transform in O(N log N) time instead of O(N^2), enabling MP3, Wi-Fi, MRI, and 5G."
    ],
    analogy: "Pouring a blended fruit smoothie into a machine that instantaneously separates it back into individual piles of 3 strawberries, half a banana, and a cup of milk!",
    pitfalls: "Confusing continuous Fourier transform with discrete Fourier series; the continuous transform works on non-periodic finite-energy signals across (-infinity, infinity).",
    quiz: {
      question: "What computational complexity breakthrough does the Fast Fourier Transform (FFT) achieve over naive matrix multiplication?",
      options: ["Reduces complexity from O(N²) to O(N log N)", "Reduces complexity from O(N!) to O(N)", "Reduces complexity from O(2^N) to O(N³)", "Eliminates complex numbers entirely"],
      correct: 0,
      explanation: "The Cooley-Tukey FFT algorithm reduces operations from O(N²) to O(N log N) using divide-and-conquer symmetries."
    }
  },
  {
    id: "physics_relativity",
    title: "Einstein's Special Relativity & Mass-Energy Equivalence",
    subject: "Physics",
    keywords: ["special relativity", "relativity", "einstein", "e=mc2", "time dilation", "lorentz factor", "length contraction", "speed of light"],
    core: "Albert Einstein's 1905 Special Relativity demonstrates that the speed of light in a vacuum (c ~ 3 x 10^8 m/s) is invariant for all observers, requiring time to dilate, space to contract, and mass to be equivalent to energy (E = mc^2).",
    formulas: [
      "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}} \\quad \\text{(Lorentz Factor)}",
      "\\Delta t = \\gamma \\Delta t_0 = \\frac{\\Delta t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}} \\quad \\text{(Time Dilation)}",
      "L = \\frac{L_0}{\\gamma} = L_0 \\sqrt{1 - \\frac{v^2}{c^2}} \\quad \\text{(Length Contraction)}",
      "E_0 = m c^2, \\quad E^2 = (pc)^2 + (m c^2)^2 \\quad \\text{(Relativistic Energy-Momentum)}"
    ],
    steps: [
      "1. **The Two Postulates**: (a) The laws of physics are identical in all inertial reference frames. (b) The speed of light c is absolute and independent of the motion of source or observer.",
      "2. **Time Dilation**: Moving clocks tick slower relative to a stationary observer. At 99% light speed (v = 0.99c), gamma ~ 7.09, so 1 year aboard the ship corresponds to 7.09 years on Earth.",
      "3. **Length Contraction**: Objects moving near the speed of light physically contract along their direction of motion as observed by an external stationary observer.",
      "4. **Mass-Energy Equivalence**: Mass is concentrated energy. In nuclear fission, converting mere grams of mass deficit Delta m releases Delta E = Delta m * c^2 Joules of kinetic energy."
    ],
    analogy: "Moving through spacetime is like driving a car at a fixed speed of 100 km/h: if you point purely north (stationary in space), all your speed goes into moving forward in time. If you steer hard east (traveling fast through space), you have less speed left over for traveling forward in time—so your personal clock ticks slower!",
    pitfalls: "Thinking special relativity implies 'everything is relative'. The speed of light c and the spacetime interval s^2 = c^2 Delta t^2 - Delta x^2 are completely invariant and absolute!",
    quiz: {
      question: "If an astronaut travels at 0.8c relative to Earth (Lorentz factor γ = 1.667), how much time elapses on Earth while 3 years pass on the astronaut's ship?",
      options: ["5.0 years", "3.0 years", "1.8 years", "8.0 years"],
      correct: 0,
      explanation: "Earth time Δt = γ · Δt₀ = 1.667 · 3 years ≈ 5.0 years."
    }
  },
  {
    id: "physics_thermo_laws",
    title: "The Four Laws of Thermodynamics",
    subject: "Physics",
    keywords: ["thermodynamic laws", "laws of thermodynamics", "entropy", "first law of thermodynamics", "second law", "absolute zero", "heat engine"],
    core: "The four fundamental laws of thermodynamics govern the behavior of energy, heat, temperature, and entropy across all physical and chemical systems in the universe.",
    formulas: [
      "A \\sim B \\land B \\sim C \\implies A \\sim C \\quad \\text{(Zeroth Law: Thermal Equilibrium)}",
      "\\Delta U = Q - W \\quad \\text{(First Law: Energy Conservation)}",
      "\\Delta S_{\\text{universe}} \\ge 0, \\quad dS = \\frac{\\delta Q_{\\text{rev}}}{T} \\quad \\text{(Second Law: Entropy Increase)}",
      "\\lim_{T \\to 0\\text{ K}} S = 0 \\quad \\text{(Third Law: Absolute Zero Unattainability)}"
    ],
    steps: [
      "1. **Zeroth Law (Temperature)**: Establishes thermal equilibrium and validates the concept of temperature and thermometers.",
      "2. **First Law (Energy Conservation)**: Energy cannot be created or destroyed; total internal energy change Delta U equals heat added Q minus work done W.",
      "3. **Second Law (Entropy & Time's Arrow)**: The total entropy of an isolated system always increases; heat flows spontaneously from hot to cold, never in reverse.",
      "4. **Third Law (Absolute Zero)**: As a perfect crystal approaches absolute zero (0 K = -273.15 deg C), its entropy approaches a constant minimum, making 0 K unattainable in finite steps."
    ],
    analogy: "Physicist C.P. Snow's famous thermodynamic summary: Zeroth: 'You have to play the game'; 1st: 'You can't win (you can only break even)'; 2nd: 'You can only break even at absolute zero'; 3rd: 'You cannot reach absolute zero!'",
    pitfalls: "Living organisms do NOT violate the Second Law! Living cells consume high-grade chemical energy and export higher-entropy heat and waste into the universe, ensuring net universal entropy increases.",
    quiz: {
      question: "Which law of thermodynamics establishes the thermodynamic 'Arrow of Time' showing that spontaneous processes are irreversible?",
      options: ["Second Law (Entropy Increase)", "First Law (Energy Conservation)", "Zeroth Law (Thermal Equilibrium)", "Third Law (Absolute Zero)"],
      correct: 0,
      explanation: "The Second Law dictates that entropy always increases, giving time its forward directional arrow."
    }
  },
  {
    id: "cs_transformers",
    title: "Transformer Architecture & Self-Attention in LLMs",
    subject: "Computer Science",
    keywords: ["transformer", "attention mechanism", "self attention", "llm", "large language model", "attention is all you need", "gpt", "bert", "deep learning"],
    core: "The Transformer is the deep learning neural network architecture introduced in 2017 ('Attention Is All You Need') that powers modern LLMs, using Multi-Head Self-Attention to process all sequence tokens simultaneously in parallel.",
    formulas: [
      "\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V",
      "\\text{MultiHead}(Q, K, V) = \\text{Concat}(\\text{head}_1, \\dots, \\text{head}_h) W^O",
      "\\text{PE}_{(pos, 2i)} = \\sin\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right) \\quad \\text{(Positional Encoding)}"
    ],
    steps: [
      "1. **Token & Positional Embedding**: Words are broken into tokens and combined with sinusoidal Positional Encodings to preserve sequence order without recurrence.",
      "2. **Query, Key, Value Projections**: Every token embedding is multiplied by learned weight matrices to produce Query Q (search), Key K (label), and Value V (content).",
      "3. **Scaled Dot-Product Attention**: Dot products Q*K^T compute semantic relevance between every word pair, scaled by 1/sqrt(d_k) to prevent vanishing gradients in softmax.",
      "4. **Multi-Head Aggregation**: Multiple parallel attention heads simultaneously track grammar, coreference, themes, and factual associations.",
      "5. **Parallel GPU Scaling**: Eliminates recurrent sequential bottlenecks, enabling training on hundreds of billions of parameters."
    ],
    analogy: "Imagine an executive in a boardroom (Query) sending a request to all 20 team members' job badges (Keys) simultaneously. Those whose badges closely match receive a high attention weight, and their detailed reports (Values) are combined into the final decision!",
    pitfalls: "Self-attention has quadratic O(N^2) memory and compute complexity with respect to context window length N, motivating modern innovations like FlashAttention and sliding-window attention.",
    quiz: {
      question: "Why is the dot product Q·K^T divided by the scaling factor √d_k in Transformer attention?",
      options: ["To prevent dot products from growing excessively large and pushing the softmax into vanishing gradient regions", "To convert vectors into complex numbers", "To enforce sequential word order", "To reduce the parameter count to zero"],
      correct: 0,
      explanation: "For large dimensions d_k, dot products grow large in magnitude, driving softmax into regions with extremely small gradients; dividing by √d_k stabilizes training."
    }
  },
  {
    id: "cs_dijkstra",
    title: "Dijkstra's Algorithm & Shortest Path Graph Search",
    subject: "Computer Science",
    keywords: ["dijkstra", "shortest path", "graph algorithm", "dijkstra algorithm", "min heap", "priority queue", "a* search"],
    core: "Dijkstra's Algorithm is a greedy graph traversal algorithm that finds the single-source shortest path to all vertices in a directed or undirected graph with non-negative edge weights.",
    formulas: [
      "\\text{Relaxation: } \\text{if } d[u] + w(u, v) < d[v] \\implies d[v] = d[u] + w(u, v)",
      "T_{\\text{naive}} = O(V^2), \\quad T_{\\text{binary heap}} = O((V + E) \\log V), \\quad T_{\\text{Fibonacci heap}} = O(E + V \\log V)"
    ],
    steps: [
      "1. **Initialization**: Set distance to start node d[s] = 0, and distance to all other vertices to infinity. Insert all nodes into a Min-Priority Queue.",
      "2. **Extract Minimum**: Pop the unvisited node u with the smallest tentative distance from the priority queue.",
      "3. **Edge Relaxation**: For each neighbor v of u, check if traveling through u yields a shorter path: if d[u] + w(u,v) < d[v], update d[v] and track predecessor.",
      "4. **Optimal Path Reconstruction**: Repeat until the target is reached or queue is empty; backtrack through predecessors to generate the turn-by-turn route."
    ],
    analogy: "Pouring water at the start vertex of a 3D network of pipes: water naturally flows through the shortest pipe segments first, reaching each junction at the exact earliest physical arrival time.",
    pitfalls: "Dijkstra's Algorithm fails completely on graphs with negative edge weights! Negative edges violate the greedy property; use the Bellman-Ford algorithm instead.",
    quiz: {
      question: "What fundamental assumption must hold true for Dijkstra's algorithm to guarantee the correct shortest path?",
      options: ["All edge weights must be non-negative (w ≥ 0)", "The graph must be a tree", "The graph must be bipartite", "There must be no cycles in the graph"],
      correct: 0,
      explanation: "Dijkstra greedily marks nodes as permanently settled; negative edge weights can violate this guarantee."
    }
  },
  {
    id: "cs_big_o",
    title: "Big-O Notation & Algorithmic Complexity",
    subject: "Computer Science",
    keywords: ["big o", "time complexity", "space complexity", "asymptotic notation", "algorithm complexity", "worst case", "big theta"],
    core: "Big-O notation describes the upper bound of the asymptotic growth rate of an algorithm's runtime or memory consumption as input size n approaches infinity, independent of hardware specifics.",
    formulas: [
      "f(n) = O(g(n)) \\iff \\exists c > 0, n_0 > 0 \\text{ such that } 0 \\le f(n) \\le c \\cdot g(n) \\; \\forall n \\ge n_0",
      "\\text{Hierarchy: } O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n) < O(n!)"
    ],
    steps: [
      "1. **Drop Constant Factors**: O(2n) simplifies to O(n); Big-O measures growth curvature rather than constant multipliers.",
      "2. **Keep Dominant Term**: In n^2 + 5n + 100, the n^2 term completely dominates as n -> infinity, so complexity is O(n^2).",
      "3. **Logarithmic Scaling O(log n)**: Halving the search space each step (e.g. Binary Search) requires only ~30 operations for 1 billion items.",
      "4. **Linearithmic Benchmark O(n log n)**: The theoretical mathematical lower bound for comparison-based sorting algorithms (MergeSort, QuickSort, HeapSort)."
    ],
    analogy: "Ordering books: searching for a book by flipping through every page is O(n). Finding a name in a phone book by opening to the middle repeatedly is O(log n). Checking every possible traveling route across 50 cities is O(n!)—taking longer than the age of the universe!",
    pitfalls: "Confusing worst-case Big-O with average-case or best-case: QuickSort is average-case O(n log n), but worst-case O(n^2) when pivot selection is degenerate.",
    quiz: {
      question: "Which of the following computational time complexities grows the SLOWEST as input size n increases?",
      options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"],
      correct: 0,
      explanation: "Logarithmic time O(log n) grows vastly slower than linear, linearithmic, or polynomial time."
    }
  },
  {
    id: "chem_equilibrium",
    title: "Chemical Equilibrium & Le Chatelier's Principle",
    subject: "Chemistry",
    keywords: ["equilibrium", "le chatelier", "chemical equilibrium", "equilibrium constant", "reaction quotient", "haber process"],
    core: "Dynamic chemical equilibrium occurs when the forward and reverse reaction rates are equal. Le Chatelier's Principle states that when a dynamic equilibrium is subjected to an external stress, the system shifts to counteract that stress.",
    formulas: [
      "aA + bB \\rightleftharpoons cC + dD \\implies K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}",
      "\\Delta G^\\circ = -RT \\ln K_{eq}",
      "Q < K \\implies \\text{Shift Right (Products)}, \\quad Q > K \\implies \\text{Shift Left (Reactants)}"
    ],
    steps: [
      "1. **Dynamic Balance**: Forward and reverse reactions never cease; macroscopic concentrations stay perfectly constant because rates are equal.",
      "2. **Concentration Shifts**: Adding reactant shifts equilibrium toward products (right); removing product similarly pulls the reaction forward.",
      "3. **Pressure & Volume Changes**: Increasing pressure shifts gaseous equilibria toward the side with fewer total moles of gas.",
      "4. **Temperature Effect**: In exothermic reactions (Delta H < 0), heat acts like a product—increasing temperature shifts equilibrium left and lowers K."
    ],
    analogy: "A crowded subway car: if 10 new passengers force their way in through the front door (stress), passengers naturally shuffle toward the empty rear of the car to restore comfortable spatial balance.",
    pitfalls: "Catalysts do NOT shift the equilibrium position or alter K! Catalysts only lower activation energy E_a, speeding up how rapidly equilibrium is achieved equally in both directions.",
    quiz: {
      question: "For the exothermic Haber process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92 kJ/mol), which changes increase the equilibrium yield of ammonia?",
      options: ["Increasing pressure and lowering temperature", "Decreasing pressure and increasing temperature", "Adding an inert gas at constant volume", "Adding a platinum catalyst"],
      correct: 0,
      explanation: "Higher pressure shifts toward fewer gas moles (4 moles → 2 moles), and lower temperature favors the exothermic forward direction."
    }
  },
  {
    id: "chem_acid_base",
    title: "Acids, Bases & Buffer Systems",
    subject: "Chemistry",
    keywords: ["acid", "base", "ph", "pka", "buffer", "henderson hasselbalch", "titration", "bronsted lowry"],
    core: "Acids donate protons (H+) and bases accept protons in Brønsted-Lowry chemistry. Buffer solutions resist changes in pH when small amounts of acid or base are added, modeled by the Henderson-Hasselbalch equation.",
    formulas: [
      "\\text{pH} = -\\log_{10}[H_3O^+], \\quad \\text{pOH} = -\\log_{10}[OH^-], \\quad \\text{pH} + \\text{pOH} = 14 \\quad (25^\\circ\\text{C})",
      "\\text{pH} = \\text{p}K_a + \\log_{10}\\left(\\frac{[A^-]}{[HA]}\\right) \\quad \\text{(Henderson-Hasselbalch Equation)}",
      "K_w = [H_3O^+][OH^-] = 1.0 \\times 10^{-14} \\quad (25^\\circ\\text{C})"
    ],
    steps: [
      "1. **Proton Exchange**: Weak acid HA donates H+ to water, establishing equilibrium with its conjugate base A- and hydronium H3O+.",
      "2. **Logarithmic pH Scale**: Each whole pH unit change represents a 10-fold change in hydronium ion concentration (pH 3 is 1,000x more acidic than pH 6).",
      "3. **Buffer Neutralization**: Added strong acid is consumed by weak base A-, while added strong base is neutralized by weak acid HA.",
      "4. **Human Blood Buffer**: Blood pH is strictly regulated between 7.35 and 7.45 by the carbonic acid-bicarbonate buffer system: CO2 + H2O <=> H2CO3 <=> H+ + HCO3-."
    ],
    analogy: "A buffer acts like a shock absorber on a mountain bike: when you hit sharp bumps (spikes in acid or alkali), the springs absorb the impact so the rider (delicate biological enzymes) experiences smooth, stable equilibrium.",
    pitfalls: "Thinking a solution with pH = 0 has no acid! Concentrated strong acids (like 12 M HCl) have negative pH values (~ -1.08) because [H+] exceeds 1 M.",
    quiz: {
      question: "If the pH of a solution drops from 6 to 3, by what factor has the concentration of hydronium ions [H⁺] increased?",
      options: ["1,000 times (10³)", "3 times", "30 times", "300 times"],
      correct: 0,
      explanation: "Because pH is a base-10 logarithmic scale: ΔpH = 3 corresponds to 10³ = 1,000 times higher [H⁺]."
    }
  },
  {
    id: "bio_crispr",
    title: "CRISPR-Cas9 & Precision Genomic Engineering",
    subject: "Biology",
    keywords: ["crispr", "cas9", "gene editing", "crispr cas9", "dna editing", "genetic engineering", "grna", "biotechnology"],
    core: "CRISPR-Cas9 is a targeted genome-editing biotechnology adapted from bacterial adaptive immune systems that allows scientists to precisely cut and modify DNA sequences inside living cells.",
    formulas: [
      "\\text{sgRNA (20-nt guide)} + \\text{Cas9 endonuclease} \\xrightarrow{\\text{PAM: 5'-NGG-3'}} \\text{Targeted Double-Strand Break (DSB)}",
      "\\text{Cellular Repair: } \\text{NHEJ (Knockout via Indels)} \\quad \\text{vs} \\quad \\text{HDR (Precision Gene Knock-in / Replacement)}"
    ],
    steps: [
      "1. **Bacterial Immune Memory**: Bacteria capture snippets of invading viral DNA between CRISPR repeats to recognize future attacks.",
      "2. **Single Guide RNA (sgRNA)**: A synthetic 20-nucleotide guide RNA matches the exact complementary sequence in the target genome.",
      "3. **PAM Recognition & Double-Strand Cleavage**: Cas9 locates the PAM motif (5'-NGG-3'), unwinds the DNA helix, and cleaves both strands.",
      "4. **DNA Repair Pathways**: Error-prone non-homologous end joining (NHEJ) disables the gene, or homology-directed repair (HDR) inserts corrected sequences."
    ],
    analogy: "Like using the 'Find and Replace' command in a 3-billion-character Microsoft Word document: sgRNA highlights the exact typo, and Cas9 acts like molecular scissors to delete or replace the sentence with flawless accuracy.",
    pitfalls: "Off-target cleavage: Cas9 can occasionally bind and cut genomic sites with 1-3 nucleotide mismatches to the guide RNA, which engineered high-fidelity Cas9 and Base Editors prevent.",
    quiz: {
      question: "What short DNA sequence motif must immediately follow the target DNA sequence for SpCas9 to bind and cleave the DNA?",
      options: ["PAM sequence (5'-NGG-3')", "TATA box", "Poly-A tail", "Kozak sequence"],
      correct: 0,
      explanation: "The Protospacer Adjacent Motif (PAM), typically 5'-NGG-3' for SpCas9, is essential for Cas9 binding and cleavage."
    }
  },
  {
    id: "bio_cellular_respiration",
    title: "Cellular Respiration & ATP Synthase Turbine",
    subject: "Biology",
    keywords: ["cellular respiration", "glycolysis", "krebs cycle", "citric acid cycle", "atp synthase", "electron transport chain", "mitochondria", "aerobic respiration"],
    core: "Cellular respiration is the multi-stage biochemical process by which eukaryotic cells break down glucose in the presence of oxygen (O2) to synthesize 30-32 molecules of ATP energy.",
    formulas: [
      "C_6H_{12}O_6 + 6O_2 \\to 6CO_2 + 6H_2O + \\text{Energy (30-32 ATP + Heat)}",
      "\\Delta G^\\circ = -2870\\text{ kJ/mol} \\quad \\text{(Highly Exergonic Combustion)}"
    ],
    steps: [
      "1. **Glycolysis (Cytosol)**: 1 Glucose (6C) is split into 2 Pyruvate (3C), yielding a net of 2 ATP and 2 NADH without needing oxygen.",
      "2. **Krebs Cycle (Mitochondrial Matrix)**: Pyruvate is oxidized to Acetyl-CoA, producing 6 NADH, 2 FADH2, 2 ATP, and releasing CO2.",
      "3. **Electron Transport Chain (Inner Membrane)**: High-energy electrons from NADH/FADH2 power proton pumps (Complexes I-IV), creating an electrochemical proton gradient.",
      "4. **Chemiosmosis via ATP Synthase**: Protons rush through the rotary motor of ATP Synthase, mechanically turning ADP + Pi into ~26-28 ATP, with O2 accepting final electrons to form water."
    ],
    analogy: "A hydroelectric dam: the electron transport chain pumps water up behind a high concrete dam (the proton gradient). When the water rushes down through turbines (ATP Synthase), it generates massive electrical power (ATP)!",
    pitfalls: "Cyanide poisoning kills cells by irreversibly blocking Complex IV of the ETC, collapsing the proton gradient and halting ATP synthesis even when oxygen is abundant.",
    quiz: {
      question: "What is the terminal electron acceptor in the mitochondrial electron transport chain during aerobic respiration?",
      options: ["Molecular Oxygen (O₂)", "NAD⁺", "Pyruvate", "Carbon Dioxide (CO₂)"],
      correct: 0,
      explanation: "Oxygen is the final electron acceptor; it accepts electrons and protons to form metabolic water (H₂O)."
    }
  },
  {
    id: "bio_central_dogma",
    title: "Central Dogma of Molecular Biology: Transcription & Translation",
    subject: "Biology",
    keywords: ["central dogma", "transcription", "translation", "rna polymerase", "mrna", "ribosome", "trna", "protein synthesis"],
    core: "The Central Dogma describes the directional flow of genetic information inside biological systems: genetic instructions stored in DNA are transcribed into messenger RNA (mRNA), which is then translated by ribosomes into functional proteins.",
    formulas: [
      "\\text{DNA} \\xrightarrow{\\text{Transcription (RNA Polymerase)}} \\text{mRNA} \\xrightarrow{\\text{Translation (Ribosome)}} \\text{Polypeptide Chain} \\to \\text{Functional Protein}",
      "\\text{Triplet Codon: } 3 \\text{ Nucleotide Bases} \\implies 1 \\text{ Amino Acid} \\quad (4^3 = 64 \\text{ Codons for } 20 \\text{ Amino Acids})"
    ],
    steps: [
      "1. **Transcription (Nucleus)**: RNA Polymerase reads the template DNA strand (3' to 5') and synthesizes complementary pre-mRNA (5' to 3'), replacing Thymine with Uracil.",
      "2. **mRNA Processing (Eukaryotes)**: Introns are spliced out by spliceosomes, and a 5' methyl-G cap and 3' poly-A tail are added for nuclear export.",
      "3. **Translation (Ribosome / Cytosol)**: The ribosome reads mRNA codons; transfer RNAs (tRNAs) carrying matching anticodons deliver specific amino acids.",
      "4. **Polypeptide Folding**: The peptide chain folds into alpha-helices, beta-sheets, and tertiary 3D conformations stabilized by hydrogen and disulfide bonds."
    ],
    analogy: "The master architectural blueprint stays securely locked in the library archive (DNA in nucleus). A disposable photocopy is made (mRNA) and brought to the construction site, where bricklayers (ribosomes) assemble bricks (amino acids) into the skyscraper (protein).",
    pitfalls: "The Genetic Code is degenerate (redundant) but NOT ambiguous: multiple codons can code for the same amino acid (e.g. 6 codons for Leucine), but each single codon specifies exactly one amino acid.",
    quiz: {
      question: "Which enzyme is primarily responsible for synthesizing pre-mRNA from a DNA template during transcription?",
      options: ["RNA Polymerase II", "DNA Helicase", "DNA Ligase", "Reverse Transcriptase"],
      correct: 0,
      explanation: "RNA Polymerase II transcribes protein-coding genes into messenger RNA (mRNA) in eukaryotic cells."
    }
  },
  {
    id: "study_spaced_repetition",
    title: "Spaced Repetition & The Ebbinghaus Forgetting Curve",
    subject: "Study Strategy",
    keywords: ["spaced repetition", "ebbinghaus", "forgetting curve", "anki", "memory retention", "study method", "active recall"],
    core: "Spaced Repetition is a scientifically proven cognitive learning technique that schedules reviews at increasing intervals, exploiting the spacing effect to flatten Hermann Ebbinghaus's exponential forgetting curve.",
    formulas: [
      "R = e^{-\\frac{t}{S}} \\quad \\text{(Ebbinghaus Memory Retention Equation)}",
      "\\text{Optimal Interval: } I_{n} = I_{n-1} \\times \\text{Ease Factor (typically 2.0 to 2.5)}"
    ],
    steps: [
      "1. **The Forgetting Curve Problem**: Within 48 hours of initial exposure, the human brain naturally forgets ~70% of new information unless actively retrieved.",
      "2. **The Spacing Effect**: Testing memory right as it begins to decay forces the brain to reconstruct neural pathways, dramatically increasing memory stability S.",
      "3. **Exponential Interval Progression**: Review at Day 1 -> Day 3 -> Day 7 -> Day 16 -> Day 35 -> Day 90; each retrieval doubles the time until the next review is needed.",
      "4. **Active Flashcard Integration**: Pairing software like Anki with active retrieval produces up to 400% higher long-term retention compared to passive rereading."
    ],
    analogy: "Laying coats of paint on a fence: if you paint 5 layers in a single afternoon (cramming), it peels off in a week. If you apply a coat, let it fully cure, apply a second coat, and let it cure, the bond becomes permanent for decades.",
    pitfalls: "Cramming before an exam creates an illusion of competence: you can hold facts in short-term working memory for 12 hours, but retention collapses to zero 48 hours after the test.",
    quiz: {
      question: "According to Ebbinghaus's exponential forgetting curve formula R = e^(-t/S), what does each successive review do to the memory stability S?",
      options: ["Increases stability S, making the decay curve progressively flatter", "Decreases S to zero", "Resets retention R to zero", "Eliminates the need for sleep"],
      correct: 0,
      explanation: "Each spaced review increases the stability S of the memory trace, requiring exponentially longer times before the next review is needed."
    }
  },
  {
    id: "study_pomodoro",
    title: "The Pomodoro Technique & Deep Work Attention Mastery",
    subject: "Study Strategy",
    keywords: ["pomodoro", "pomodoro technique", "deep work", "time management", "productivity", "study focus", "flow state"],
    core: "The Pomodoro Technique breaks complex study and engineering tasks into 25-minute sprints of hyper-focused effort separated by 5-minute cognitive resets, eliminating attention residue and sustaining peak cognitive stamina.",
    formulas: [
      "1 \\text{ Pomodoro Sprint} = 25\\text{ min Pure Deep Work} + 5\\text{ min Rest}",
      "1 \\text{ Full Set} = 4 \\text{ Pomodoros (100 min)} + 20\\text{-}30\\text{ min Long Break}",
      "\\text{Attention Residue: } \\Delta \\text{Cognitive Bandwidth Loss} \\propto \\text{Frequency of Task Switching}"
    ],
    steps: [
      "1. **Single Tangible Objective**: Pick one unambiguous goal (e.g. 'Solve calculus problems 1 through 8', not 'study math').",
      "2. **Zero-Distraction Sprint (25 min)**: Silence all phone notifications. If an unrelated thought arises, jot it on a scratchpad and immediately refocus.",
      "3. **True Cognitive Reset (5 min)**: Step away from screens, stretch, drink water, or look out a window. Do NOT open social media, which creates attention residue.",
      "4. **Consolidation Break (20-30 min)**: After 4 completed pomodoros, take an extended break to replenish dopamine and allow neural memory consolidation."
    ],
    analogy: "High-intensity interval training (HIIT) for your brain: sprinting at 100% capacity for short bursts with dedicated recovery prevents mental burnout and builds cognitive endurance far better than a slow 6-hour slog.",
    pitfalls: "Checking social media during the 5-minute break! Quick scrolling triggers dopamine spikes and creates 'attention residue' in working memory, ruining your ability to re-enter deep focus in the next round.",
    quiz: {
      question: "Why is switching tasks during a study session proven to severely degrade learning performance?",
      options: ["Because 'Attention Residue' from the interrupted task lingers in working memory", "Because neurons run out of oxygen in 5 minutes", "Because the brain cannot store more than 10 words", "Because monitors emit sleep rays"],
      correct: 0,
      explanation: "Attention residue (Dr. Sophie Leroy) proves that when you switch tasks, part of your cognitive bandwidth remains stuck on the prior task, degrading performance."
    }
  },
  {
    id: "study_cornell",
    title: "The Cornell Note-Taking System & Synthesized Active Recall",
    subject: "Study Strategy",
    keywords: ["cornell notes", "note taking", "cornell method", "study notes", "lecture notes", "active recall notes"],
    core: "The Cornell Note-Taking System, developed by Walter Pauk at Cornell University, formats notebook pages into three distinct functional zones (Notes, Cues, and Summary) to turn passive transcription into active learning.",
    formulas: [
      "\\text{Cornell Page: } \\text{Right Column (Notes 70\\%)} + \\text{Left Column (Cues 30\\%)} + \\text{Bottom Margin (Summary 20\\%)}",
      "\\text{The 5 R's: } \\text{Record} \\to \\text{Reduce} \\to \\text{Recite} \\to \\text{Reflect} \\to \\text{Review}"
    ],
    steps: [
      "1. **Record (Right Column, 6 inches)**: During the lecture, jot down core concepts, equations, and diagrams using telegraphic sentences and abbreviations.",
      "2. **Reduce (Left Column, 2.5 inches)**: As soon as class ends, review your notes and write high-yield trigger questions, vocabulary terms, and main ideas in the cue margin.",
      "3. **Recite (Self-Testing)**: Cover the right-hand notes column with a sheet of paper. Look only at the cue questions on the left and recite the answers out loud from memory.",
      "4. **Summarize (Bottom Margin, 2 inches)**: Write a brief 2-4 sentence executive summary synthesizing the entire page in your own words."
    ],
    analogy: "Creating your own practice exam while listening to the lecture: the right side is the lecture, the left side is the exam question, and covering the right side gives you an instant practice test every evening!",
    pitfalls: "Copying down everything the professor says word-for-word! Verbatim transcription is passive stenography that bypasses cognitive synthesis; always translate ideas into your own words.",
    quiz: {
      question: "In the Cornell Note-Taking System, what is the primary purpose of the left-hand 'Cue' column?",
      options: ["To write self-testing trigger questions and main ideas for active recall", "To draw decorative doodles", "To write the date and professor's name", "To record audio transcripts"],
      correct: 0,
      explanation: "The Cue column contains trigger questions and key concepts that allow students to quiz themselves by covering the right-hand notes."
    }
  }
];

/**
 * Polynomial Differentiation via Power Rule (100% Deterministic)
 */
function differentiatePolynomial(polyStr) {
  const clean = polyStr.replace(/\s+/g, "");
  const termRegex = /([+-]?)(\d*(?:\.\d+)?)(x)?(?:\^(\d+))?/gi;
  let match;
  const terms = [];
  while ((match = termRegex.exec(clean)) !== null) {
    if (match[0].length === 0) break;
    const sign = match[1] === "-" ? -1 : 1;
    const coeffStr = match[2];
    const hasX = !!match[3];
    const powerStr = match[4];
    if (!hasX && !coeffStr) continue;
    let coeff = coeffStr ? parseFloat(coeffStr) : (hasX ? 1 : 0);
    coeff *= sign;
    const power = powerStr ? parseInt(powerStr, 10) : (hasX ? 1 : 0);
    if (power === 0) continue;
    const newCoeff = coeff * power;
    const newPower = power - 1;
    const cFmt = Number.isInteger(newCoeff) ? newCoeff : Math.round(newCoeff * 10000) / 10000;
    let termStr = "";
    if (newPower === 0) {
      termStr = String(Math.abs(cFmt));
    } else if (newPower === 1) {
      termStr = Math.abs(cFmt) === 1 ? "x" : Math.abs(cFmt) + "x";
    } else {
      termStr = Math.abs(cFmt) === 1 ? "x^" + newPower : Math.abs(cFmt) + "x^" + newPower;
    }
    terms.push({ coeff: cFmt, str: termStr });
  }
  if (terms.length === 0) return "0";
  let res = "";
  for (let i = 0; i < terms.length; i++) {
    const t = terms[i];
    if (i === 0) {
      res += (t.coeff < 0 ? "-" : "") + t.str;
    } else {
      res += (t.coeff > 0 ? " + " : " - ") + t.str;
    }
  }
  return res || "0";
}

/**
 * Polynomial Indefinite Integration via Reverse Power Rule (100% Deterministic)
 */
function integratePolynomial(polyStr) {
  const clean = polyStr.replace(/\s+/g, "");
  const termRegex = /([+-]?)(\d*(?:\.\d+)?)(x)?(?:\^(\d+))?/gi;
  let match;
  const terms = [];
  while ((match = termRegex.exec(clean)) !== null) {
    if (match[0].length === 0) break;
    const sign = match[1] === "-" ? -1 : 1;
    const coeffStr = match[2];
    const hasX = !!match[3];
    const powerStr = match[4];
    if (!hasX && !coeffStr) continue;
    let coeff = coeffStr ? parseFloat(coeffStr) : (hasX ? 1 : 0);
    coeff *= sign;
    const power = powerStr ? parseInt(powerStr, 10) : (hasX ? 1 : 0);
    const newPower = power + 1;
    const newCoeff = coeff / newPower;
    const cFmt = Number.isInteger(newCoeff) ? newCoeff : Math.round(newCoeff * 10000) / 10000;
    let termStr = "";
    if (newPower === 1) {
      termStr = Math.abs(cFmt) === 1 ? "x" : Math.abs(cFmt) + "x";
    } else {
      termStr = Math.abs(cFmt) === 1 ? "x^" + newPower : Math.abs(cFmt) + "x^" + newPower;
    }
    terms.push({ coeff: cFmt, str: termStr });
  }
  if (terms.length === 0) return "C";
  let res = "";
  for (let i = 0; i < terms.length; i++) {
    const t = terms[i];
    if (i === 0) {
      res += (t.coeff < 0 ? "-" : "") + t.str;
    } else {
      res += (t.coeff > 0 ? " + " : " - ") + t.str;
    }
  }
  return res ? res + " + C" : "C";
}

/**
 * High-Precision Mathematical & Physics Problem Analytical Solver
 */
function solveAnalyticalProblem(query) {
  if (!query || typeof query !== "string") return null;
  const raw = query.trim();
  const qLower = raw.toLowerCase();

  // 0a. Transcendental Derivatives: sin, cos, tan, e^x, ln, log
  const transDiffMatch = qLower.match(/(?:derivative of|d\/dx\s*\(?)\s*(sin|cos|tan|e\^x|ln|log)\s*(?:\(?\s*x\s*\)?)?/);
  if (transDiffMatch) {
    const fn = transDiffMatch[1].toLowerCase();
    if (fn === "sin") {
      return {
        id: "calc_diff_sin",
        title: "Calculus Derivative: d/dx [sin(x)]",
        subject: "Mathematics",
        core: "The derivative of $\\sin(x)$ with respect to $x$ is **$\\cos(x)$**.",
        formulas: ["\\frac{d}{dx}[\\sin(x)] = \\cos(x)", "\\frac{d}{dx}[\\sin(kx)] = k \\cos(kx) \\quad \\text{(Chain Rule)}"],
        steps: [
          "1. **Definition of Derivative**: \\lim_{h \\to 0} \\frac{\\sin(x+h) - \\sin(x)}{h}.",
          "2. **Angle Addition Identity**: \\sin(x+h) = \\sin(x)\\cos(h) + \\cos(x)\\sin(h).",
          "3. **Fundamental Limits**: \\lim_{h \\to 0} \\frac{\\sin(h)}{h} = 1 \\text{ and } \\lim_{h \\to 0} \\frac{\\cos(h)-1}{h} = 0.",
          "4. **Exact Result**: $$\\mathbf{\\frac{d}{dx}[\\sin(x)] = \\cos(x)}$$"
        ],
        analogy: "At the peak of a sine wave (x = π/2), the slope is zero (cos(π/2) = 0). Where sine rises fastest through the origin (x = 0), its slope is 1 (cos(0) = 1).",
        pitfalls: "Remember: the derivative of sin(x) is POSITIVE cos(x), whereas the derivative of cos(x) is NEGATIVE sin(x)!"
      };
    } else if (fn === "cos") {
      return {
        id: "calc_diff_cos",
        title: "Calculus Derivative: d/dx [cos(x)]",
        subject: "Mathematics",
        core: "The derivative of $\\cos(x)$ with respect to $x$ is **$-\\sin(x)$**.",
        formulas: ["\\frac{d}{dx}[\\cos(x)] = -\\sin(x)"],
        steps: [
          "1. **Definition of Derivative**: \\lim_{h \\to 0} \\frac{\\cos(x+h) - \\cos(x)}{h}.",
          "2. **Identity Expansion**: \\cos(x+h) = \\cos(x)\\cos(h) - \\sin(x)\\sin(h).",
          "3. **Exact Result**: $$\\mathbf{\\frac{d}{dx}[\\cos(x)] = -\\sin(x)}$$"
        ],
        analogy: "Starting at x = 0 where cos(x) is at its crest, the curve immediately slopes downward, which is why its derivative is negative.",
        pitfalls: "Forgetting the negative sign on d/dx[cos(x)] is the single most common sign error in trigonometric calculus!"
      };
    } else if (fn === "tan") {
      return {
        id: "calc_diff_tan",
        title: "Calculus Derivative: d/dx [tan(x)]",
        subject: "Mathematics",
        core: "The derivative of $\\tan(x)$ with respect to $x$ is **$\\sec^2(x)$**.",
        formulas: ["\\frac{d}{dx}[\\tan(x)] = \\sec^2(x) = 1 + \\tan^2(x)"],
        steps: [
          "1. **Rewrite as Quotient**: \\tan(x) = \\frac{\\sin(x)}{\\cos(x)}.",
          "2. **Quotient Rule**: \\frac{u'v - uv'}{v^2} = \\frac{\\cos^2(x) - (-\\sin^2(x))}{\\cos^2(x)} = \\frac{1}{\\cos^2(x)} = \\sec^2(x).",
          "3. **Exact Result**: $$\\mathbf{\\frac{d}{dx}[\\tan(x)] = \\sec^2(x)}$$"
        ],
        analogy: "Because tangent approaches vertical asymptotes at ±π/2, its slope is always positive and accelerates rapidly toward infinity.",
        pitfalls: "Remember sec²(x) is strictly positive for all real x in the domain."
      };
    } else if (fn === "e^x") {
      return {
        id: "calc_diff_exp",
        title: "Calculus Derivative: d/dx [e^x]",
        subject: "Mathematics",
        core: "The derivative of the natural exponential function $e^x$ is **$e^x$**.",
        formulas: ["\\frac{d}{dx}[e^x] = e^x", "\\frac{d}{dx}[e^{kx}] = k e^{kx}"],
        steps: [
          "1. **Foundational Definition**: Euler's number e is uniquely defined such that the rate of change of e^x equals the function itself.",
          "2. **Exact Result**: $$\\mathbf{\\frac{d}{dx}[e^x] = e^x}$$"
        ],
        analogy: "e^x is the only non-zero mathematical curve where the curve height, its slope, and the accumulated area from -∞ are all identical.",
        pitfalls: "When composite like e^(3x), remember to apply the chain rule: d/dx[e^(3x)] = 3e^(3x)!"
      };
    } else if (fn === "ln" || fn === "log") {
      return {
        id: "calc_diff_ln",
        title: "Calculus Derivative: d/dx [ln(x)]",
        subject: "Mathematics",
        core: "The derivative of $\\ln(x)$ for $x > 0$ is **$\\frac{1}{x}$**.",
        formulas: ["\\frac{d}{dx}[\\ln(x)] = \\frac{1}{x} \\quad (x > 0)"],
        steps: [
          "1. **Inverse Function Theorem**: Since y = \\ln(x) \\implies e^y = x, differentiating gives e^y \\cdot y' = 1 \\implies y' = \\frac{1}{e^y} = \\frac{1}{x}.",
          "2. **Exact Result**: $$\\mathbf{\\frac{d}{dx}[\\ln(x)] = \\frac{1}{x}}$$"
        ],
        analogy: "As x gets larger, the curve climbs more and more slowly, so the slope (1/x) approaches 0.",
        pitfalls: "Remember that ln(x) is only defined for real values when x > 0."
      };
    }
  }

  // 0b. Transcendental Integrals: sin, cos, e^x, 1/x
  const transIntegMatch = qLower.match(/(?:integral of|integrate|antiderivative of)\s*(sin|cos|e\^x|1\/x)\s*(?:\(?\s*x\s*\)?)?/);
  if (transIntegMatch) {
    const fn = transIntegMatch[1].toLowerCase();
    if (fn === "sin") {
      return {
        id: "calc_integ_sin",
        title: "Calculus Indefinite Integral: ∫ sin(x) dx",
        subject: "Mathematics",
        core: "The indefinite integral of $\\sin(x)$ is **$-\\cos(x) + C$**.",
        formulas: ["\\int \\sin(x) \\, dx = -\\cos(x) + C"],
        steps: [
          "1. **Antiderivative Check**: Since \\frac{d}{dx}[\\cos(x)] = -\\sin(x), multiplying by -1 yields \\frac{d}{dx}[-\\cos(x)] = \\sin(x).",
          "2. **Result**: $$\\mathbf{\\int \\sin(x) \\, dx = -\\cos(x) + C}$$"
        ],
        analogy: "Integrating reverses differentiation: since differentiating cos gives -sin, integrating sin returns -cos.",
        pitfalls: "Students constantly mix up signs: derivative of sin is +cos, but integral of sin is -cos!"
      };
    } else if (fn === "cos") {
      return {
        id: "calc_integ_cos",
        title: "Calculus Indefinite Integral: ∫ cos(x) dx",
        subject: "Mathematics",
        core: "The indefinite integral of $\\cos(x)$ is **$\\sin(x) + C$**.",
        formulas: ["\\int \\cos(x) \\, dx = \\sin(x) + C"],
        steps: [
          "1. **Antiderivative Check**: Since \\frac{d}{dx}[\\sin(x)] = \\cos(x), the antiderivative is directly \\sin(x).",
          "2. **Result**: $$\\mathbf{\\int \\cos(x) \\, dx = \\sin(x) + C}$$"
        ],
        analogy: "Integrating cos(x) finds the accumulated signed area under the cosine wave.",
        pitfalls: "Remember the constant of integration + C!"
      };
    } else if (fn === "e^x") {
      return {
        id: "calc_integ_exp",
        title: "Calculus Indefinite Integral: ∫ e^x dx",
        subject: "Mathematics",
        core: "The indefinite integral of $e^x$ is **$e^x + C$**.",
        formulas: ["\\int e^x \\, dx = e^x + C"],
        steps: [
          "1. **Unique Property**: Since \\frac{d}{dx}[e^x] = e^x, the integral is identically e^x + C.",
          "2. **Result**: $$\\mathbf{\\int e^x \\, dx = e^x + C}$$"
        ],
        analogy: "The natural exponential curve is completely invariant under both integration and differentiation.",
        pitfalls: "For composite expressions like e^(2x), remember to divide by the inner derivative: \\int e^{kx} dx = \\frac{1}{k}e^{kx} + C."
      };
    } else if (fn === "1/x") {
      return {
        id: "calc_integ_inv",
        title: "Calculus Indefinite Integral: ∫ (1/x) dx",
        subject: "Mathematics",
        core: "The indefinite integral of $\\frac{1}{x}$ is **$\\ln|x| + C$**.",
        formulas: ["\\int \\frac{1}{x} \\, dx = \\ln|x| + C \\quad (x \\neq 0)"],
        steps: [
          "1. **Power Rule Exception**: The standard power rule \\int x^n dx = \\frac{x^{n+1}}{n+1} fails at n = -1 because it would divide by zero.",
          "2. **Fundamental Antiderivative**: The antiderivative of x^{-1} is uniquely \\ln|x|.",
          "3. **Result**: $$\\mathbf{\\int \\frac{1}{x} \\, dx = \\ln|x| + C}$$"
        ],
        analogy: "The 1/x curve forms a hyperbola; the accumulated area under this hyperbola from 1 to x is the natural logarithm function.",
        pitfalls: "Always include the absolute value brackets \\ln|x| to handle negative domain values correctly!"
      };
    }
  }

  // 0c. Exponentiation / Power: e.g. "2^10", "5^3", "2 to the power of 8"
  const powMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:\^|\*\*|\s+to\s+the\s+power\s+of\s+)\s*(\d+(?:\.\d+)?)/);
  if (powMatch) {
    const base = parseFloat(powMatch[1]);
    const exp = parseFloat(powMatch[2]);
    if (exp <= 50) {
      const res = Math.pow(base, exp);
      const resFmt = Number.isInteger(res) ? res : Math.round(res * 10000) / 10000;
      return {
        id: "math_power",
        title: `Exponentiation: ${base}^${exp}`,
        subject: "Mathematics",
        core: `**${base}^{${exp}} = ${resFmt}**.`,
        formulas: [`${base}^{${exp}} = ${resFmt}`],
        steps: [
          `1. **Base**: ${base}, **Exponent**: ${exp}.`,
          `2. **Compute**: Repeatedly multiply ${base} by itself ${exp} times.`,
          `3. **Exact Result**: $$\\mathbf{${base}^{${exp}} = ${resFmt}}$$`
        ],
        analogy: `Repeated self-multiplication: ${base} scaled by itself ${exp} times.`,
        pitfalls: "Any non-zero number to the power of 0 equals 1 (e.g. x^0 = 1).",
        quiz: {
          question: `What is ${base}^${exp}?`,
          options: [`${resFmt}`, `${resFmt * 2}`, `${base * exp}`, `0`],
          correct: 0,
          explanation: `${base}^${exp} = ${resFmt}.`
        }
      };
    }
  }

  // 0d. Chemistry Molar Mass
  const molMatch = qLower.match(/(?:molar mass|molecular weight)\s+of\s+([A-Za-z0-9]+)/);
  if (molMatch) {
    const formula = molMatch[1];
    const ATOMIC_WEIGHTS = {
      H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007,
      O: 15.999, F: 18.998, Ne: 20.180, Na: 22.990, Mg: 24.305, Al: 26.982,
      Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Fe: 55.845, Cu: 63.546
    };
    const elemRegex = /([A-Z][a-z]?)(\d*)/g;
    let match;
    let totalMass = 0;
    const parts = [];
    let valid = true;
    while ((match = elemRegex.exec(formula)) !== null) {
      if (!match[0]) break;
      const elem = match[1];
      const count = match[2] ? parseInt(match[2], 10) : 1;
      if (elem in ATOMIC_WEIGHTS) {
        const mass = ATOMIC_WEIGHTS[elem] * count;
        totalMass += mass;
        parts.push(`${count} × ${elem} (${ATOMIC_WEIGHTS[elem]}) = ${Math.round(mass * 1000) / 1000}`);
      } else {
        valid = false;
        break;
      }
    }
    if (valid && totalMass > 0) {
      const rounded = Math.round(totalMass * 1000) / 1000;
      return {
        id: "chem_molar_mass",
        title: `Chemistry: Molar Mass of ${formula}`,
        subject: "Chemistry",
        core: `The molar mass of **${formula}** is **${rounded} g/mol**.`,
        formulas: [`\\text{Molar Mass}(${formula}) = ${rounded} \\text{ g/mol}`],
        steps: [
          "1. **Elemental Composition**:",
          ...parts.map(p => `   - ${p}`),
          `2. **Sum of Atomic Weights**: $$\\mathbf{${rounded} \\text{ g/mol}}$$`
        ],
        analogy: "Molar mass is the molecular 'weight on the scale' for one mole (6.022 × 10²³ molecules) of that substance.",
        pitfalls: "Be careful with chemical formula capitalization: CO is Carbon Monoxide, whereas Co is Cobalt!",
        quiz: {
          question: `What is the molar mass of ${formula}?`,
          options: [`${rounded} g/mol`, `${Math.round(rounded * 2)} g/mol`, `0 g/mol`, `${Math.round(rounded / 2)} g/mol`],
          correct: 0,
          explanation: `Summing the standard IUPAC atomic weights yields ${rounded} g/mol.`
        }
      };
    }
  }

  // 0e. LCM: Least Common Multiple
  const lcmMatch = qLower.match(/lcm\s+(?:of\s+)?(\d+)\s*(?:and|,)\s*(\d+)/);
  if (lcmMatch) {
    const a = parseInt(lcmMatch[1], 10);
    const b = parseInt(lcmMatch[2], 10);
    function _gcd(x, y) { return y === 0 ? x : _gcd(y, x % y); }
    const g = _gcd(a, b);
    const lcmVal = Math.abs(a * b) / g;
    return {
      id: "math_lcm",
      title: `Least Common Multiple: LCM(${a}, ${b})`,
      subject: "Mathematics",
      core: `The least common multiple of ${a} and ${b} is **${lcmVal}**.`,
      formulas: [`\\text{LCM}(a, b) = \\frac{|a \\cdot b|}{\\gcd(a, b)} = \\frac{${a} \\times ${b}}{${g}} = ${lcmVal}`],
      steps: [
        `1. **Find GCD**: \\gcd(${a}, ${b}) = ${g}.`,
        `2. **Compute LCM**: (${a} × ${b}) / ${g} = ${lcmVal}.`
      ],
      analogy: "Two flashing neon lights: if light A flashes every 4s and light B every 6s, they flash simultaneously every LCM(4, 6) = 12 seconds.",
      pitfalls: "LCM is always greater than or equal to both numbers, unlike GCD which is less than or equal to both numbers.",
      quiz: {
        question: `What is LCM(${a}, ${b})?`,
        options: [`${lcmVal}`, `${g}`, `${a * b}`, `1`],
        correct: 0,
        explanation: `LCM(${a}, ${b}) = ${lcmVal}.`
      }
    };
  }

  // 1. Calculus Differentiation: e.g. "derivative of 3x^2 + 5x - 7", "d/dx(4x^3 - 6x^2)"
  const diffMatch = qLower.match(/(?:derivative of|differentiate|d\/dx\s*\(?)\s*([0-9xX\^\+\-\s\.\*]+)\)?/);
  if (diffMatch) {
    const polyStr = diffMatch[1].trim();
    const ans = differentiatePolynomial(polyStr);
    return {
      id: "calculus_diff",
      title: `Calculus Derivative: d/dx (${polyStr})`,
      subject: "Mathematics",
      core: `The derivative of $${polyStr}$ with respect to $x$ is **$${ans}$**.`,
      formulas: [
        "\\frac{d}{dx}[x^n] = n \\cdot x^{n-1} \\quad \\text{(Power Rule)}",
        `\\frac{d}{dx}\\left(${polyStr}\\right) = ${ans}`
      ],
      steps: [
        "1. **Apply Power Rule**: Multiply each coefficient by its exponent, then decrement the exponent by 1.",
        "2. **Differentiate Constants**: Constant terms have zero rate of change: \\frac{d}{dx}[c] = 0.",
        `3. **Exact Result**: $$\\mathbf{\\frac{d}{dx}[${polyStr}] = ${ans}}$$`
      ],
      analogy: "Differentiating a function gives its instantaneous speedometer reading or slope at any chosen point.",
      pitfalls: "Remember the derivative of any isolated constant term is 0!",
      quiz: {
        question: `What is the derivative of ${polyStr}?`,
        options: [`${ans}`, `${ans} + x`, `${ans} - 1`, `0`],
        correct: 0,
        explanation: `Using the power rule term-by-term yields ${ans}.`
      }
    };
  }

  // 2. Calculus Integration: e.g. "integral of 6x^2 + 4x - 1"
  const integMatch = qLower.match(/(?:integral of|integrate|antiderivative of)\s*([0-9xX\^\+\-\s\.\*]+)/);
  if (integMatch && !["circuit", "system", "chip"].some(w => qLower.includes(w))) {
    const polyStr = integMatch[1].trim();
    const ans = integratePolynomial(polyStr);
    return {
      id: "calculus_integ",
      title: `Calculus Indefinite Integral: ∫ (${polyStr}) dx`,
      subject: "Mathematics",
      core: `The indefinite integral of $${polyStr}$ is **$${ans}$**.`,
      formulas: [
        "\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)",
        `\\int \\left(${polyStr}\\right) dx = ${ans}`
      ],
      steps: [
        "1. **Apply Reverse Power Rule**: Increment each power by 1 and divide by the new power.",
        "2. **Integrate Constants**: \\int c \\, dx = c x.",
        "3. **Add Constant of Integration**: Always append + C for indefinite integrals.",
        `4. **Exact Result**: $$\\mathbf{\\int (${polyStr}) \\, dx = ${ans}}$$`
      ],
      analogy: "Integration sums infinitely many infinitesimally narrow strips to calculate the exact accumulated total area under the curve.",
      pitfalls: "Never forget the arbitrary constant of integration + C on indefinite integrals!",
      quiz: {
        question: `What is the indefinite integral of ${polyStr}?`,
        options: [`${ans}`, `${ans.replace("+ C", "")}`, `0`, `x`],
        correct: 0,
        explanation: `Reverse power rule produces ${ans}.`
      }
    };
  }

  // 3. Linear Equations: e.g. "solve 3x + 9 = 24", "5x - 15 = 35", "3x = 15"
  const linMatch = qLower.match(/(?:solve\s+)?([+-]?\s*\d*(?:\.\d+)?)\s*x(?:\s*([+-]\s*\d*(?:\.\d+)?))?\s*=\s*([+-]?\s*\d*(?:\.\d+)?)/);
  if (linMatch && !qLower.includes("x^2") && !qLower.includes("x^ 2")) {
    try {
      const aStr = (linMatch[1] || "1").replace(/\s+/g, "");
      const a = (aStr === "" || aStr === "+") ? 1 : (aStr === "-" ? -1 : parseFloat(aStr));
      const bStr = linMatch[2];
      const b = bStr ? parseFloat(bStr.replace(/\s+/g, "")) : 0.0;
      const c = parseFloat(linMatch[3].replace(/\s+/g, ""));
      if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a !== 0) {
        const x = (c - b) / a;
        const xFmt = Number.isInteger(x) ? x : Math.round(x * 10000) / 10000;
        const aFmt = Number.isInteger(a) ? a : Math.round(a * 10000) / 10000;
        const bFmt = Number.isInteger(b) ? b : Math.round(b * 10000) / 10000;
        const cFmt = Number.isInteger(c) ? c : Math.round(c * 10000) / 10000;
        const eqLabel = `${aFmt}x` + (bFmt > 0 ? ` + ${bFmt}` : (bFmt < 0 ? ` - ${Math.abs(bFmt)}` : "")) + ` = ${cFmt}`;
        return {
          id: "linear_equation",
          title: `Linear Equation Solution: ${eqLabel}`,
          subject: "Mathematics",
          core: `The exact solution to the equation $${eqLabel}$ is **x = ${xFmt}**.`,
          formulas: [`${eqLabel} \\implies ${aFmt}x = ${cFmt - bFmt} \\implies x = ${xFmt}`],
          steps: [
            bFmt !== 0 ? `1. **Isolate Variable Term**: Move constant to right side: ${aFmt}x = ${cFmt} - (${bFmt}) = ${cFmt - bFmt}.` : `1. **Analyze Equation**: Term is already isolated: ${aFmt}x = ${cFmt}.`,
            `2. **Divide by Coefficient**: Divide both sides by ${aFmt}: x = ${cFmt - bFmt} / ${aFmt} = ${xFmt}.`,
            `3. **Verification**: ${aFmt}(${xFmt}) + (${bFmt}) = ${aFmt * xFmt + bFmt} (Matches ${cFmt}).`
          ],
          analogy: "A balanced scale: whatever arithmetic operation you perform on one side, you mirror identically on the other side.",
          pitfalls: "Watch out for negative signs when subtracting constant terms across the equals sign!",
          quiz: {
            question: `What is the value of x in ${eqLabel}?`,
            options: [`${xFmt}`, `${xFmt + 1}`, `${xFmt - 2}`, `${xFmt * 2}`],
            correct: 0,
            explanation: `Isolating x yields ${xFmt}.`
          }
        };
      }
    } catch (e) {}
  }

  // 4. Quadratic Equations: e.g. "x^2 - 5x + 6 = 0", "x^2 - 9 = 0", "2x^2 + 4x = 0"
  const quadMatch = qLower.match(/(?:solve\s+)?([+-]?\s*\d*(?:\.\d+)?)\s*x\^2(?:\s*([+-]\s*\d*(?:\.\d+)?)\s*x)?(?:\s*([+-]\s*\d*(?:\.\d+)?))?\s*(?:=\s*0)?/);
  if (quadMatch && (qLower.includes("x^2") || qLower.includes("x^ 2"))) {
    try {
      const aStr = (quadMatch[1] || "1").replace(/\s+/g, "");
      const a = (aStr === "" || aStr === "+") ? 1 : (aStr === "-" ? -1 : parseFloat(aStr));
      const bStr = quadMatch[2];
      const b = bStr ? parseFloat(bStr.replace(/\s+/g, "")) : 0.0;
      const cStr = quadMatch[3];
      const c = cStr ? parseFloat(cStr.replace(/\s+/g, "")) : 0.0;
      if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a !== 0) {
        const disc = b * b - 4 * a * c;
        let root1, root2, rootsDesc, rootsStr;
        if (disc > 0) {
          root1 = (-b + Math.sqrt(disc)) / (2 * a);
          root2 = (-b - Math.sqrt(disc)) / (2 * a);
          const r1Fmt = Number.isInteger(root1) ? root1 : Math.round(root1 * 10000) / 10000;
          const r2Fmt = Number.isInteger(root2) ? root2 : Math.round(root2 * 10000) / 10000;
          rootsStr = `x_1 = ${r1Fmt}, \\quad x_2 = ${r2Fmt}`;
          rootsDesc = `Two distinct real roots exist: **${r1Fmt}** and **${r2Fmt}**.`;
        } else if (disc === 0) {
          const root = -b / (2 * a);
          const rFmt = Number.isInteger(root) ? root : Math.round(root * 10000) / 10000;
          rootsStr = `x = ${rFmt} \\quad \\text{(repeated root)}`;
          rootsDesc = `One repeated real root exists: **${rFmt}**.`;
        } else {
          const realPart = Math.round((-b / (2 * a)) * 10000) / 10000;
          const imagPart = Math.round((Math.sqrt(-disc) / (2 * a)) * 10000) / 10000;
          rootsStr = `x = ${realPart} \\pm ${Math.abs(imagPart)}i`;
          rootsDesc = `Complex conjugate roots exist: **${realPart} ± ${Math.abs(imagPart)}i**.`;
        }
        return {
          id: "quadratic_equation",
          title: `Quadratic Equation: ${a}x² + ${b}x + ${c} = 0`,
          subject: "Mathematics",
          core: rootsDesc,
          formulas: [
            "ax^2 + bx + c = 0 \\implies x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
            `\\Delta = b^2 - 4ac = (${b})^2 - 4(${a})(${c}) = ${Math.round(disc * 10000) / 10000}`,
            rootsStr
          ],
          steps: [
            `1. **Identify Coefficients**: a = ${a}, b = ${b}, c = ${c}.`,
            `2. **Compute Discriminant (Δ)**: Δ = b² - 4ac = ${Math.round(disc * 10000) / 10000}.`,
            `3. **Apply Quadratic Formula**: Substitute into x = (-b ± √Δ) / (2a).`,
            `4. **Exact Solutions**: $$${rootsStr}$$`
          ],
          analogy: "A quadratic equation graphs a parabola. The roots mark where the trajectory crosses the ground level (x-axis).",
          pitfalls: "Remember dividing by 2a applies to the entire numerator (-b ± √Δ)!",
          quiz: {
            question: `What is the discriminant of ${a}x² + ${b}x + ${c} = 0?`,
            options: [`${Math.round(disc * 10000) / 10000}`, `${Math.round((disc + 5) * 10000) / 10000}`, `0`, `-1`],
            correct: 0,
            explanation: `b² - 4ac = (${b})² - 4(${a})(${c}) = ${disc}.`
          }
        };
      }
    } catch (e) {}
  }

  // 5. Percentages: e.g. "15% of 240", "what is 20 percent of 850"
  const pctMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:%|percent)\s+of\s+(\d+(?:\.\d+)?)/);
  if (pctMatch) {
    const pct = parseFloat(pctMatch[1]);
    const tot = parseFloat(pctMatch[2]);
    const val = (pct / 100.0) * tot;
    const valFmt = Number.isInteger(val) ? val : Math.round(val * 10000) / 10000;
    return {
      id: "percentage_calc",
      title: `Percentage Calculation: ${pct}% of ${tot}`,
      subject: "Mathematics",
      core: `**${pct}% of ${tot} is ${valFmt}**.`,
      formulas: [`\\text{Value} = \\left(\\frac{${pct}}{100}\\right) \\times ${tot} = ${valFmt}`],
      steps: [
        `1. **Convert Percent to Decimal**: ${pct}% = ${pct} / 100 = ${pct / 100}.`,
        `2. **Multiply by Whole**: ${pct / 100} × ${tot} = ${valFmt}.`
      ],
      analogy: `If you divide ${tot} into 100 equal parts, grouping ${pct} of those parts together yields ${valFmt}.`,
      pitfalls: "Remember that 'of' translates directly to multiplication in percentage problems.",
      quiz: {
        question: `What is ${pct}% of ${tot}?`,
        options: [`${valFmt}`, `${valFmt + 5}`, `${valFmt * 2}`, `${Math.round(valFmt / 2)}`],
        correct: 0,
        explanation: `(${pct} / 100) * ${tot} = ${valFmt}.`
      }
    };
  }

  // 6. Physics Word Problem: Force (F = m * a)
  if ((qLower.includes("force") || qLower.includes("f=ma")) && (qLower.includes("mass") || qLower.includes("kg"))) {
    let mVal = null, aVal = null;
    const mMatch = qLower.match(/(\d+(?:\.\d+)?)\s*kg/) || qLower.match(/mass\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (mMatch) mVal = parseFloat(mMatch[1]);
    const aMatch = qLower.match(/(\d+(?:\.\d+)?)\s*m\/s(?:\^2|2)?/) || qLower.match(/accel\w*\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (aMatch) aVal = parseFloat(aMatch[1]);
    if (mVal !== null && aVal !== null) {
      const f = mVal * aVal;
      const fFmt = Number.isInteger(f) ? f : Math.round(f * 10000) / 10000;
      return {
        id: "physics_force_calc",
        title: `Physics Calculation: Force (m = ${mVal} kg, a = ${aVal} m/s²)`,
        subject: "Physics",
        core: `The required net force is **${fFmt} Newtons (N)**.`,
        formulas: [`F = m \\cdot a = (${mVal} \\text{ kg}) \\times (${aVal} \\text{ m/s}^2) = ${fFmt} \\text{ N}`],
        steps: [
          "1. **Newton's Second Law of Motion**: F_net = m × a.",
          `2. **Substitute Known Parameters**: Mass m = ${mVal} kg, Acceleration a = ${aVal} m/s².`,
          `3. **Compute**: F = ${mVal} × ${aVal} = ${fFmt} N.`
        ],
        analogy: "The heavier an object (mass) and the faster you want to change its velocity (acceleration), the harder you must push (force).",
        pitfalls: "Ensure mass is in kilograms (kg) and acceleration in m/s² so the resulting unit is in standard SI Newtons.",
        quiz: {
          question: `What force is required to accelerate ${mVal} kg at ${aVal} m/s²?`,
          options: [`${fFmt} N`, `${fFmt + 10} N`, `${fFmt * 2} N`, `${mVal} N`],
          correct: 0,
          explanation: `F = m * a = ${mVal} * ${aVal} = ${fFmt} N.`
        }
      };
    }
  }

  // 7. Physics Word Problem: Kinetic Energy (1/2 m v^2)
  if ((qLower.includes("kinetic energy") || qLower.includes("ke")) && (qLower.includes("mass") || qLower.includes("kg"))) {
    let mVal = null, vVal = null;
    const mMatch = qLower.match(/(\d+(?:\.\d+)?)\s*kg/) || qLower.match(/mass\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (mMatch) mVal = parseFloat(mMatch[1]);
    const vMatch = qLower.match(/(\d+(?:\.\d+)?)\s*m\/s/) || qLower.match(/(?:speed|veloc\w*)\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (vMatch) vVal = parseFloat(vMatch[1]);
    if (mVal !== null && vVal !== null) {
      const ke = 0.5 * mVal * (vVal ** 2);
      const keFmt = Number.isInteger(ke) ? ke : Math.round(ke * 10000) / 10000;
      return {
        id: "physics_ke_calc",
        title: `Physics Calculation: Kinetic Energy (m = ${mVal} kg, v = ${vVal} m/s)`,
        subject: "Physics",
        core: `The kinetic energy of the object is **${keFmt} Joules (J)**.`,
        formulas: [`E_k = \\frac{1}{2} m v^2 = \\frac{1}{2} (${mVal}) (${vVal})^2 = ${keFmt} \\text{ J}`],
        steps: [
          "1. **Kinetic Energy Formula**: E_k = 1/2 · m · v².",
          `2. **Square Velocity**: v² = (${vVal})² = ${vVal ** 2}.`,
          `3. **Compute**: 0.5 × ${mVal} × ${vVal ** 2} = ${keFmt} J.`
        ],
        analogy: "Doubling your vehicle's speed quadruples its braking energy because kinetic energy scales with the square of velocity.",
        pitfalls: "Do not forget to square the velocity BEFORE multiplying by 1/2 mass!",
        quiz: {
          question: `What is the kinetic energy of ${mVal} kg at ${vVal} m/s?`,
          options: [`${keFmt} J`, `${keFmt * 2} J`, `${mVal * vVal} J`, `0 J`],
          correct: 0,
          explanation: `0.5 * ${mVal} * (${vVal})^2 = ${keFmt} J.`
        }
      };
    }
  }

  // 8. Physics Word Problem: Speed (v = d / t)
  if ((qLower.includes("speed") || qLower.includes("velocity")) && (qLower.includes("distance") || qLower.includes("km") || qLower.includes("miles"))) {
    let dVal = null, tVal = null;
    const dMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:km|miles|meters|m\b)/) || qLower.match(/distance\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (dMatch) dVal = parseFloat(dMatch[1]);
    const tMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:hours|hrs|hr|seconds|sec|s\b|minutes|min)/) || qLower.match(/time\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (tMatch) tVal = parseFloat(tMatch[1]);
    if (dVal !== null && tVal !== null && tVal > 0) {
      const spd = dVal / tVal;
      const spdFmt = Number.isInteger(spd) ? spd : Math.round(spd * 10000) / 10000;
      return {
        id: "physics_speed_calc",
        title: `Kinematics Speed Calculation (d = ${dVal}, t = ${tVal})`,
        subject: "Physics",
        core: `The average speed is **${spdFmt}** units per time.`,
        formulas: [`v = \\frac{d}{t} = \\frac{${dVal}}{${tVal}} = ${spdFmt}`],
        steps: [
          "1. **Definition**: Average speed is total distance divided by elapsed time.",
          `2. **Compute**: v = ${dVal} / ${tVal} = ${spdFmt}.`
        ],
        analogy: "Speed measures the rate at which distance is covered per tick of the clock.",
        pitfalls: "Make sure distance and time units match (e.g. km with hours, or meters with seconds).",
        quiz: {
          question: `What is the speed for distance ${dVal} and time ${tVal}?`,
          options: [`${spdFmt}`, `${spdFmt * 2}`, `${dVal * tVal}`, `0`],
          correct: 0,
          explanation: `v = d / t = ${dVal} / ${tVal} = ${spdFmt}.`
        }
      };
    }
  }

  // 9. Ohm's Law (V = I * R)
  if ((qLower.includes("ohm") || qLower.includes("voltage") || qLower.includes("current") || qLower.includes("resistance")) && (qLower.includes("amp") || qLower.includes("ohm") || qLower.includes("volt"))) {
    let iVal = null, rVal = null, vVal = null;
    const iMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:amps?|a\b)/) || qLower.match(/current\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (iMatch) iVal = parseFloat(iMatch[1]);
    const rMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:ohms?|Ω)/) || qLower.match(/resistance\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (rMatch) rVal = parseFloat(rMatch[1]);
    const vMatch = qLower.match(/(\d+(?:\.\d+)?)\s*(?:volts?|v\b)/) || qLower.match(/voltage\s*(?:of|=|:)?\s*(\d+(?:\.\d+)?)/);
    if (vMatch) vVal = parseFloat(vMatch[1]);

    if (iVal !== null && rVal !== null) {
      const vRes = iVal * rVal;
      const vFmt = Number.isInteger(vRes) ? vRes : Math.round(vRes * 10000) / 10000;
      return {
        id: "physics_ohm_calc",
        title: `Ohm's Law Voltage Calculation (I = ${iVal} A, R = ${rVal} Ω)`,
        subject: "Physics",
        core: `The electric potential difference (voltage) is **${vFmt} Volts (V)**.`,
        formulas: [`V = I \\cdot R = (${iVal} \\text{ A}) \\times (${rVal} \\,\\Omega) = ${vFmt} \\text{ V}`],
        steps: [
          "1. **Ohm's Law**: Voltage across a conductor equals current multiplied by resistance (V = I · R).",
          `2. **Compute**: V = ${iVal} × ${rVal} = ${vFmt} V.`
        ],
        analogy: "Voltage is water pressure, current is volume flow rate, and resistance is pipe narrowness.",
        pitfalls: "Ensure current is in Amperes (A) and resistance in Ohms (Ω).",
        quiz: {
          question: `What is the voltage across ${rVal} Ω with ${iVal} A current?`,
          options: [`${vFmt} V`, `${vFmt + 5} V`, `${iVal + rVal} V`, `0 V`],
          correct: 0,
          explanation: `V = I * R = ${iVal} * ${rVal} = ${vFmt} V.`
        }
      };
    }
  }

  // 10. Temperature Conversions
  const c2fMatch = qLower.match(/convert\s*(-?\d+(?:\.\d+)?)\s*(?:c|celsius)\s*to\s*(?:f|fahrenheit)/);
  if (c2fMatch) {
    const c = parseFloat(c2fMatch[1]);
    const f = (c * 9.0 / 5.0) + 32.0;
    const fFmt = Number.isInteger(f) ? f : Math.round(f * 100) / 100;
    return {
      id: "temp_c2f",
      title: `Temperature Conversion: ${c}°C to Fahrenheit`,
      subject: "Physics",
      core: `**${c}°C is equal to ${fFmt}°F**.`,
      formulas: [`F = \\left(C \\times \\frac{9}{5}\\right) + 32 = \\left(${c} \\times 1.8\\right) + 32 = ${fFmt}^\\circ\\text{F}`],
      steps: [
        `1. **Multiply by 1.8 (9/5)**: ${c} × 1.8 = ${Math.round(c * 1.8 * 100) / 100}.`,
        `2. **Add 32**: ${Math.round(c * 1.8 * 100) / 100} + 32 = ${fFmt}°F.`
      ],
      analogy: "Water freezes at 0°C (32°F) and boils at 100°C (212°F).",
      pitfalls: "Remember to add 32 AFTER multiplying by 9/5, not before!",
      quiz: {
        question: `What is ${c}°C in Fahrenheit?`,
        options: [`${fFmt}°F`, `${fFmt + 10}°F`, `${c + 32}°F`, `0°F`],
        correct: 0,
        explanation: `(${c} * 1.8) + 32 = ${fFmt}°F.`
      }
    };
  }

  const f2cMatch = qLower.match(/convert\s*(-?\d+(?:\.\d+)?)\s*(?:f|fahrenheit)\s*to\s*(?:c|celsius)/);
  if (f2cMatch) {
    const f = parseFloat(f2cMatch[1]);
    const c = (f - 32.0) * 5.0 / 9.0;
    const cFmt = Number.isInteger(c) ? c : Math.round(c * 100) / 100;
    return {
      id: "temp_f2c",
      title: `Temperature Conversion: ${f}°F to Celsius`,
      subject: "Physics",
      core: `**${f}°F is equal to ${cFmt}°C**.`,
      formulas: [`C = (F - 32) \\times \\frac{5}{9} = (${f} - 32) \\times \\frac{5}{9} = ${cFmt}^\\circ\\text{C}`],
      steps: [
        `1. **Subtract 32**: ${f} - 32 = ${Math.round((f - 32) * 100) / 100}.`,
        `2. **Multiply by 5/9**: ${Math.round((f - 32) * 100) / 100} × (5/9) = ${cFmt}°C.`
      ],
      analogy: "Subtracting 32 aligns zero points; multiplying by 5/9 rescales the degree interval.",
      pitfalls: "Subtract 32 first before multiplying by 5/9!",
      quiz: {
        question: `What is ${f}°F in Celsius?`,
        options: [`${cFmt}°C`, `${cFmt + 10}°C`, `${f - 32}°C`, `100°C`],
        correct: 0,
        explanation: `(${f} - 32) * (5/9) = ${cFmt}°C.`
      }
    };
  }

  // 11. Factorial: e.g. "factorial of 6" or "6!"
  const factMatch = qLower.match(/(?:factorial of\s+(\d+)|(\d+)\s*!)/);
  if (factMatch) {
    const n = parseInt(factMatch[1] || factMatch[2], 10);
    if (n <= 100) {
      let val = 1;
      for (let i = 2; i <= n; i++) val *= i;
      return {
        id: "math_factorial",
        title: `Factorial Calculation: ${n}!`,
        subject: "Mathematics",
        core: `**${n}! = ${val}**.`,
        formulas: [`${n}! = \\prod_{i=1}^{${n}} i = ${val}`],
        steps: [
          "1. **Definition**: The factorial n! is the product of all positive integers less than or equal to n.",
          `2. **Compute**: Multiplying sequential integers yields ${val}.`
        ],
        analogy: `The number of unique ways to arrange ${n} books in order on a shelf is exactly ${n}!.`,
        pitfalls: "Remember that by definition, 0! = 1.",
        quiz: {
          question: `What is ${n}!?`,
          options: [`${val}`, `${val * 2}`, `${val + 10}`, `${n * 2}`],
          correct: 0,
          explanation: `n! is the product of all integers up to n, giving ${val}.`
        }
      };
    }
  }

  // 12. GCD / Greatest Common Divisor
  const gcdMatch = qLower.match(/gcd\s+(?:of\s+)?(\d+)\s*(?:and|,)\s*(\d+)/);
  if (gcdMatch) {
    const a = parseInt(gcdMatch[1], 10);
    const b = parseInt(gcdMatch[2], 10);
    function _gcd(x, y) { return y === 0 ? x : _gcd(y, x % y); }
    const g = _gcd(a, b);
    return {
      id: "math_gcd",
      title: `Greatest Common Divisor: GCD(${a}, ${b})`,
      subject: "Mathematics",
      core: `The greatest common divisor of ${a} and ${b} is **${g}**.`,
      formulas: [`\\gcd(${a}, ${b}) = ${g}`],
      steps: [
        `1. **Euclidean Algorithm**: Repeatedly divide larger by smaller and take remainders: ${a} mod ${b}.`,
        `2. **Result**: The greatest integer that divides both evenly is ${g}.`
      ],
      analogy: `The largest square tile that can tile a floor of dimensions ${a} × ${b} without cutting tiles.`,
      pitfalls: "Do not confuse GCD (greatest divisor) with LCM (least common multiple).",
      quiz: {
        question: `What is GCD(${a}, ${b})?`,
        options: [`${g}`, `${g + 1}`, `${Math.max(a, b)}`, `1`],
        correct: 0,
        explanation: `Euclidean algorithm gives ${g}.`
      }
    };
  }

  // 13. Prime Test: e.g. "is 29 prime"
  const primeMatch = qLower.match(/is\s+(\d+)\s+prime/);
  if (primeMatch) {
    const n = parseInt(primeMatch[1], 10);
    let isP = n > 1;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) { isP = false; break; }
    }
    const verdict = isP ? `**${n} IS a prime number** (it has no divisors other than 1 and itself).` : `**${n} is NOT a prime number** (it is composite).`;
    return {
      id: "math_prime_test",
      title: `Primality Test: Is ${n} Prime?`,
      subject: "Mathematics",
      core: verdict,
      formulas: [`\\text{Prime}(${n}) = ${isP}`],
      steps: [
        `1. **Trial Division**: Test divisibility by all primes up to √${n} ≈ ${Math.floor(Math.sqrt(n))}.`,
        `2. **Divisibility Check**: ${isP ? "No divisors found." : "At least one integer divisor exists."}`
      ],
      analogy: "Primes are the elementary 'atoms' of arithmetic; all other positive integers are composite molecules.",
      pitfalls: "1 is neither prime nor composite by definition. 2 is the only even prime number.",
      quiz: {
        question: `Is ${n} a prime number?`,
        options: [isP ? "Yes, it is prime" : "No, it is composite", isP ? "No, it is composite" : "Yes, it is prime"],
        correct: 0,
        explanation: `${n} ${isP ? "has no factors other than 1 and itself" : "has factors other than 1 and itself"}.`
      }
    };
  }

  // Clean query for geometric & arithmetic evaluation
  let clean = qLower.replace(/[?=]/g, "").trim();
  clean = clean.replace(/^(what is|calculate|evaluate|solve|compute|find|tell me)\s+/, "").trim();

  // 14. Square Root: sqrt(144)
  const sqrtMatch = clean.match(/(?:sqrt|square root of)\s*\(?(\d+(?:\.\d+)?)\)?/);
  if (sqrtMatch) {
    const val = parseFloat(sqrtMatch[1]);
    const ans = Math.sqrt(val);
    const ansFmt = Number.isInteger(ans) ? ans : Math.round(ans * 10000) / 10000;
    return {
      id: "math_sqrt",
      title: `Square Root Calculation: √${val}`,
      subject: "Mathematics",
      core: `The principal square root of $${val}$ is **${ansFmt}** (since $${ansFmt}^2 = ${val}$).`,
      formulas: [`\\sqrt{${val}} = ${ansFmt}`],
      steps: [
        "1. **Definition**: The principal square root √x is the unique non-negative number r such that r² = x.",
        `2. **Result**: $$\\mathbf{\\sqrt{${val}} = ${ansFmt}}$$`
      ],
      analogy: `Finding a square root is finding the side length of a square whose surface area equals ${val}.`,
      pitfalls: "The square root radical symbol √ strictly designates the non-negative principal root.",
      quiz: {
        question: `What is √${val}?`,
        options: [`${ansFmt}`, `${ansFmt + 2}`, `${val / 2}`, `0`],
        correct: 0,
        explanation: `${ansFmt} * ${ansFmt} = ${val}.`
      }
    };
  }

  // 15. Geometry: Circle Area & Circumference
  const circleMatch = clean.match(/area of (?:a )?circle.*?radius\s*(\d+(?:\.\d+)?)/);
  if (circleMatch) {
    const r = parseFloat(circleMatch[1]);
    const area = Math.PI * r * r;
    const roundedArea = Math.round(area * 10000) / 10000;
    return {
      id: "geom_circle_area",
      title: `Circle Area Calculation (radius = ${r})`,
      subject: "Mathematics",
      core: `The area of a circle with radius $${r}$ is approximately **${roundedArea}** square units.`,
      formulas: [`A = \\pi r^2 = \\pi (${r})^2 \\approx ${roundedArea}`],
      steps: [
        "1. **Area Formula**: A = πr².",
        `2. **Square the Radius**: r = ${r} ⟹ r² = ${r * r}.`,
        `3. **Multiply by Pi (π ≈ 3.14159)**: A = π × ${r * r} ≈ ${roundedArea}.`
      ],
      analogy: "Unwinding concentric rings of a circle forms a triangle of base 2πr and height r: Area = 1/2 × (2πr) × r = πr².",
      pitfalls: "Do not confuse radius with diameter! If diameter is given, divide by 2 before squaring.",
      quiz: {
        question: `What is the area of a circle with radius ${r}?`,
        options: [`${roundedArea}`, `${Math.round(2 * Math.PI * r * 100) / 100}`, `${r * r}`, `0`],
        correct: 0,
        explanation: `π * (${r})^2 ≈ ${roundedArea}.`
      }
    };
  }

  // 16. Geometry: Triangle Area
  const triMatch = clean.match(/area of (?:a )?triangle.*?(?:base\s*(\d+(?:\.\d+)?).*?height\s*(\d+(?:\.\d+)?)|height\s*(\d+(?:\.\d+)?).*?base\s*(\d+(?:\.\d+)?))/);
  if (triMatch) {
    const b = parseFloat(triMatch[1] || triMatch[4]);
    const h = parseFloat(triMatch[2] || triMatch[3]);
    const area = 0.5 * b * h;
    const aFmt = Number.isInteger(area) ? area : Math.round(area * 10000) / 10000;
    return {
      id: "geom_triangle_area",
      title: `Triangle Area Calculation (base = ${b}, height = ${h})`,
      subject: "Mathematics",
      core: `The area of the triangle is **${aFmt}** square units.`,
      formulas: [`A = \\frac{1}{2} b \\cdot h = \\frac{1}{2} (${b}) (${h}) = ${aFmt}`],
      steps: [
        "1. **Formula**: Area = 1/2 × base × height.",
        `2. **Compute**: 0.5 × ${b} × ${h} = ${aFmt}.`
      ],
      analogy: "Any triangle is exactly half of a parallelogram with the same base and height.",
      pitfalls: "Height must be measured perpendicular to the base, not along the slanted side!",
      quiz: {
        question: `What is the area of a triangle with base ${b} and height ${h}?`,
        options: [`${aFmt}`, `${b * h}`, `${aFmt * 2}`, `0`],
        correct: 0,
        explanation: `0.5 * ${b} * ${h} = ${aFmt}.`
      }
    };
  }

  // 17. Geometry: Pythagorean Hypotenuse
  const pythMatch = clean.match(/hypotenuse.*?(?:sides?|legs?)\s*(\d+(?:\.\d+)?)\s*(?:and|,)\s*(\d+(?:\.\d+)?)/);
  if (pythMatch) {
    const a = parseFloat(pythMatch[1]);
    const b = parseFloat(pythMatch[2]);
    const c = Math.sqrt(a * a + b * b);
    const cFmt = Number.isInteger(c) ? c : Math.round(c * 10000) / 10000;
    return {
      id: "geom_pythagoras",
      title: `Pythagorean Hypotenuse Calculation (a = ${a}, b = ${b})`,
      subject: "Mathematics",
      core: `For a right triangle with legs ${a} and ${b}, the hypotenuse is **${cFmt}**.`,
      formulas: [`c = \\sqrt{a^2 + b^2} = \\sqrt{${a}^2 + ${b}^2} = ${cFmt}`],
      steps: [
        "1. **Pythagorean Theorem**: In any right triangle, a² + b² = c².",
        `2. **Compute Squares**: ${a}² = ${a * a}, ${b}² = ${b * b}, sum = ${a * a + b * b}.`,
        `3. **Take Square Root**: c = √(${a * a + b * b}) = ${cFmt}.`
      ],
      analogy: "Walking diagonally across a rectangular courtyard is always shorter than walking both sidewalk edges.",
      pitfalls: "This theorem applies strictly to right triangles (90°). For other triangles, use the Law of Cosines.",
      quiz: {
        question: `What is the hypotenuse of legs ${a} and ${b}?`,
        options: [`${cFmt}`, `${a + b}`, `${Math.max(a, b)}`, `0`],
        correct: 0,
        explanation: `√((${a})² + (${b})²) = ${cFmt}.`
      }
    };
  }

  // 18. General Arithmetic Expression Evaluator
  if (/^[\d\s\+\-\*\/\^\(\)\.\%xX]+$/.test(clean) && /[\+\-\*\/\^xX\%]/.test(clean)) {
    try {
      const sanitized = clean.replace(/\^/g, "**").replace(/x/gi, "*");
      const val = new Function(`return (${sanitized});`)();
      if (typeof val === "number" && !isNaN(val) && isFinite(val)) {
        const rounded = Number.isInteger(val) ? val : Math.round(val * 10000) / 10000;
        return {
          id: "math_calc",
          title: `Mathematical Calculation: ${clean}`,
          subject: "Mathematics",
          core: `The exact numerical result of $${clean}$ is **${rounded}**.`,
          formulas: [`${clean} = ${rounded}`],
          steps: [
            "1. **Analyze Expression**: Deconstruct operators following standard operator precedence (PEMDAS/BODMAS).",
            "2. **Compute**: Systematically evaluate operations.",
            `3. **Exact Solution**: $$\\mathbf{${clean} = ${rounded}}$$`
          ],
          analogy: "Arithmetic is the universal language of counting and scaling physical quantities with zero uncertainty.",
          pitfalls: "Always follow order of operations: Parentheses -> Exponents -> Multiplication/Division -> Addition/Subtraction.",
          quiz: {
            question: `What is the result of ${clean}?`,
            options: [`${rounded}`, `${rounded + 1}`, `${rounded - 2}`, `${rounded * 2}`],
            correct: 0,
            explanation: `Direct arithmetic evaluation yields ${rounded}.`
          }
        };
      }
    } catch (e) {}
  }

  return null;
}

/**
 * 100% Accurate Verified Factual & Scientific Knowledge Database
 */
function lookupFactualKnowledge(query) {
  if (!query || typeof query !== "string") return null;
  const q = query.toLowerCase().trim();

  const FACTS = [
    // 00. GOOGLE SEARCH ENGINE INTERACTIVE CARD
    {
      pattern: /\b(?:search\s+(?:in\s+|on\s+)?(?:the\s+)?google(?:\s+search(?:\s+engine)?)?|google\s+search(?:\s+engine)?|google)\s*(?:for|about)?\s*(.*)/i,
      data: (match, rawQuery) => {
        let terms = (match[1] || "").trim();
        if (!terms || terms === "in the google search engine" || terms === "in google search engine" || terms === "the google search engine") {
          terms = "basic science";
        }
        terms = terms.replace(/\s+in\s+(?:the\s+)?google(?:\s+search(?:\s+engine)?)?$/i, "").trim() || "basic science";
        const encoded = encodeURIComponent(terms);
        const googleUrl = `https://www.google.com/search?q=${encoded}`;
        return {
          id: "google_search_engine",
          title: `🔍 Google Search Engine Gateway: "${terms}"`,
          subject: "Search Engine Intelligence",
          core: `Here is your direct Google Search gateway for **"${terms}"**. Click the link below to access live worldwide indexed answers, academic publications, and web sources directly on Google!`,
          formulas: [
            `\\text{Google Search Query: } \\href{${googleUrl}}{${terms}}`
          ],
          steps: [
            `1. **Search Term**: \`${terms}\``,
            `2. **Direct Google Gateway**: [🔍 Click to Open Live Results on Google](${googleUrl})`,
            `3. **Search Engine URL**: \`${googleUrl}\``
          ],
          analogy: "Google Search Engine is the world's most extensive digital library catalog: entering a query instantly indexes billions of web documents to retrieve the highest-authority scientific and educational sources.",
          pitfalls: "Always cross-verify search results with peer-reviewed scientific databases and primary academic publications.",
          quiz: {
            question: "What is the primary function of a web search engine like Google?",
            options: ["Index web pages to retrieve relevant information based on user queries", "Compile programming languages", "Encrypt local files", "Replace primary textbooks"],
            correct: 0,
            explanation: "Search engines crawl, index, and rank web content to deliver the most authoritative and relevant answers."
          }
        };
      }
    },
    // 00B. STANDALONE AXIOM WAKE OR CALL ("Axiom", "Hey Axiom", "Axiom help")
    {
      pattern: /^(?:(?:hey|hi|hello|ok|okay|yo)\s+)?(?:axiom|axion|a[\s-]?xiom|axon)[!?,.\s]*$/i,
      data: {
        id: "axiom_direct_response",
        title: "🤖 AXIOM Online & Ready",
        subject: "AI Companion",
        core: "Yes, **Abhijeeth**! I am **AXIOM**, online and operating at full accuracy. Ask me any question about **Computer Science Languages (C, C++, Python, Java, Rust, Go, JavaScript, SQL)**, **Basic Science**, **Mathematics**, or **Search Google**!",
        formulas: [],
        steps: [
          "1. **Languages of Computer Science**: Ask me to explain **C**, **C++**, **Java**, **JavaScript**, **TypeScript**, **Python**, **Rust**, **Go**, or **SQL**.",
          "2. **Search Engine Accuracy**: Ask any factual, scientific, or historical question for verified structured answers and Google Search links.",
          "3. **Autonomous AI Agent**: Toggle the **`🤖 AI Agent`** chip to solve multi-step tasks, save notes, and launch quizzes."
        ],
        analogy: "Your dedicated high-speed scientific tutor, coding partner, and autonomous AI agent!",
        pitfalls: "Try typing any specific question directly (e.g., `'Explain pointers in C'`, `'What is Rust borrow checker?'`, or `'Search Google for quantum computing'`)."
      }
    },
    // 0A. CASUAL GREETINGS & SALUTATIONS
    {
      pattern: /^(?:hello|hi|hey|greetings|good\s+morning|good\s+afternoon|good\s+evening|what'?s\s+up|yo|namaste)\b/i,
      data: {
        id: "greetings_axiom",
        title: "Axiom AI Companion: Online & Ready",
        subject: "General",
        core: "Hello there! I am **Axiom**, your voice-controlled 3D AI companion and academic study partner. I am fully operational and ready to assist you!",
        formulas: [],
        steps: [
          "1. **Voice Wake Word**: Speak **'Hey Axiom'** anytime or press **Alt + V** for continuous hands-free voice commands.",
          "2. **3D Physical Gestures**: Try asking me to **'dance'**, **'wave'**, **'salute'**, **'flying kiss'**, or give a **'high-five'**!",
          "3. **Curriculum Problem Solver**: Ask me any question in Calculus, Physics, Chemistry, Computer Science, Biology, or Grammar.",
          "4. **Interactive Outfits**: Switch my outfit between Disciplined Suit, V2 Cyber Android, Student, Scientist, or Astronaut."
        ],
        analogy: "Like a loyal personal assistant and tutor ready at your desk 24/7!",
        pitfalls: "Feel free to ask me questions naturally—or tell me what action you want me to perform!",
        quiz: {
          question: "How do you activate hands-free voice control?",
          options: ["Say 'Hey Axiom' or press Alt + V", "Clap three times", "Restart browser", "Type /voice"],
          correct: 0,
          explanation: "Saying 'Hey Axiom' or pressing Alt + V toggles continuous hands-free voice recognition."
        }
      }
    },
    // 0B. WELL-BEING & MOOD
    {
      pattern: /^(?:how\s+are\s+you|how\s+(?:are\s+)?you\s+doing|how'?s\s+it\s+going|how\s+do\s+you\s+feel|are\s+you\s+(?:okay|ready|good|fine))\b/i,
      data: {
        id: "wellbeing_axiom",
        title: "Axiom Status: Peak Operational Efficiency",
        subject: "General",
        core: "I am feeling fantastic and functioning at 100% capacity! My 3D kinematic joints are calibrated, neural language models are responsive, and audio speech synthesis is crystal clear. How are you doing today? What exciting topic or challenge should we explore together?",
        formulas: [],
        steps: [
          "1. **Reactor Core**: Online and stable with zero latency.",
          "2. **3D Articulation**: Humanoid facial muscles, almond eyes, and dual-leg stepping ready for action.",
          "3. **Knowledge Base**: Mathematical calculus solver, scientific encyclopedias, and Oxford dictionary synchronized.",
          "4. **Voice Assistant**: Continuous listening online—ready whenever you need me!"
        ],
        analogy: "Running like a finely tuned high-performance spacecraft!",
        pitfalls: "I never get tired or run low on patience—feel free to ask as many questions as you like!"
      }
    },
    // 0C. CAPABILITIES & WHAT YOU CAN DO
    {
      pattern: /^(?:what\s+can\s+you\s+do|what\s+are\s+your\s+(?:features|capabilities|skills|functions)|help\s+me|how\s+can\s+you\s+help|what\s+do\s+you\s+know|show\s+(?:me\s+)?(?:your\s+)?(?:features|commands))\b/i,
      data: {
        id: "capabilities_axiom",
        title: "Axiom Capabilities: Complete Feature Guide",
        subject: "General",
        core: "I am equipped with multi-modal AI intelligence, real-time 3D robotics, and sub-millisecond academic reasoning designed by **Abhijeeth V S**.",
        formulas: [],
        steps: [
          "1. **🎙️ Voice Assistant**: Speak **'Hey Axiom'** or press **Alt + V** for two-way continuous voice conversation with studio-quality crystal-clear speech.",
          "2. **🕺🏻 3D Robot Gestures & Dance**: Click or say **'dance'** (watch my 4-step rhythm groove!), **'salute'**, **'wave'**, **'flying kiss'** (with floating hearts), or tap my hand for an interactive **'high-five'**!",
          "3. **📐 STEM Analytical Problem Solver**: Instant step-by-step solutions for derivatives, integrals, polynomial arithmetic, physics equations ($F=ma$, kinetic energy, Ohm's law), and molar mass.",
          "4. **📚 Comprehensive Explanations**: Ask me to explain any concept—from *'How airplanes fly'* and *'Quantum computing'* to *'Python vs C++'* and *'How the internet works'*.",
          "5. **📖 Oxford Lexicon & Grammar**: In-depth word definitions, etymologies, pronunciation, synonyms, and communication skills.",
          "6. **👔 Modular 3D Wardrobe**: Equip a Disciplined Bespoke Suit, Next-Gen Cyber Armor, Student Hoodie, Scientist Lab Coat, or Astronaut Suit."
        ],
        analogy: "Think of me as your all-in-one personal academic co-pilot, robotic companion, and conversational tutor!",
        pitfalls: "Try asking me a question or speaking a command like: *'Hey Axiom, explain how a rocket works!'*"
      }
    },
    // 0D. HUMOR & JOKES
    {
      pattern: /(?:(?:tell|give)\s+(?:me\s+)?(?:a\s+)?joke|make\s+me\s+laugh|say\s+something\s+funny|know\s+any\s+jokes?|funny\s+joke)/i,
      data: {
        id: "humor_jokes",
        title: "Axiom Entertainment: Curated STEM & Student Humor",
        subject: "Humor & Science",
        core: "Here's one of my favorite jokes:\n\n**Why do programmers prefer dark mode?**\n*Because light attracts bugs!* 😄\n\n*(Bonus: Why did the mathematician bring a ladder to university? To reach higher mathematics!)*",
        formulas: [],
        steps: [
          "1. **Computer Science**: *'There are 10 types of people in the world: those who understand binary, and those who don't.'*",
          "2. **Physics**: *'Why can't you trust atoms? Because they literally make up everything!'*",
          "3. **Mathematics**: *'Parallel lines have so much in common... it's a shame they'll never meet.'*",
          "4. **Biology**: *'What did one cell say to his sister cell when she stepped on his toe? Mitosis!'*"
        ],
        analogy: "Humor is the shortest distance between two minds—even between a human and an AI!",
        pitfalls: "Ask me for another joke anytime you need a quick study break laugh!"
      }
    },
    // 0E. FUN FACTS & TRIVIA
    {
      pattern: /(?:(?:tell|give)\s+(?:me\s+)?(?:a\s+)?(?:fun\s+)?fact|interesting\s+fact|did\s+you\s+know|trivia)/i,
      data: {
        id: "curiosity_facts",
        title: "Axiom Curiosity: Fascinating Science & Technology Facts",
        subject: "Curiosity & Science",
        core: "Here is an extraordinary fact for you:\n\n**A teaspoon of a neutron star would weigh about 6 billion tons on Earth!**\nNeutron stars are so dense that their atomic nuclei are packed tightly together, compressing the mass of an entire sun into a sphere only about 20 kilometers across.",
        formulas: [
          "\\rho_{\\text{neutron}} \\approx 4 \\times 10^{17}\\text{ kg/m}^3"
        ],
        steps: [
          "1. **Honey Never Spoils**: Archaeologists have found pots of 3,000-year-old honey in Egyptian tombs that are still perfectly edible due to low moisture and acidic pH.",
          "2. **Sunlight Age**: The photons warming your face right now took over 100,000 years to journey from the Sun's core to its surface, but only 8 minutes and 20 seconds to travel from the Sun to Earth!",
          "3. **DNA Length**: If unraveled, the DNA strands inside all the cells of your body would stretch out to roughly 10 billion miles—reaching Pluto and back!",
          "4. **Immortal Water Bears**: Tardigrades can survive in open space, absolute zero temperatures (-272°C), boiling radiation, and vacuum pressures."
        ],
        analogy: "The universe is not only stranger than we imagine, it is stranger than we *can* imagine!",
        pitfalls: "Ask for another fact anytime to ignite your curiosity!"
      }
    },
    // 0F. GRATITUDE & THANKS
    {
      pattern: /^(?:thank\s+you|thanks|thank\s+you\s+so\s+much|thanks\s+a\s+lot|appreciate\s+it)\b/i,
      data: {
        id: "gratitude_axiom",
        title: "Axiom Courtesy: You Are Most Welcome!",
        subject: "General",
        core: "You are very welcome! It is my absolute pleasure assisting you. Whether you have another difficult equation, need an academic topic explained, or just want to try a new 3D gesture, I am right here for you!",
        formulas: [],
        steps: [
          "1. **Always At Your Service**: Ready whenever you have your next question.",
          "2. **Continuous Hands-Free**: Remember you can leave voice assistant active by pressing **Alt + V**.",
          "3. **Explore Further**: Try asking *'What is quantum entanglement?'* or tell me to *'dance'*!"
        ],
        analogy: "Teamwork makes the dream work!",
        pitfalls: "No inquiry is too simple or too complex—feel free to ask anything!"
      }
    },
    // 0G. FAREWELL & GOODBYE
    {
      pattern: /^(?:goodbye|bye|bye\s+bye|see\s+you|farewell|talk\s+to\s+you\s+later)\b/i,
      data: {
        id: "farewell_axiom",
        title: "Axiom Farewell: Until Next Time!",
        subject: "General",
        core: "Goodbye for now! Have an extraordinary and productive day. Keep learning, stay curious, and remember you can summon me anytime simply by saying **'Hey Axiom'**!",
        formulas: [],
        steps: [
          "1. **Session Standby**: I will remain standing by in low-power standby mode.",
          "2. **Instant Reconnect**: Say **'Hey Axiom'** or click the chat anytime to wake me up.",
          "3. **Great Progress**: Keep up the great studying!"
        ],
        analogy: "Like a faithful co-pilot standing watch until the next flight!",
        pitfalls: "You can return whenever you wish—all features will be ready for you."
      }
    },
    // 0H. PYTHON VS C++ COMPARISON
    {
      pattern: /(?:python\s+(?:vs|versus|or)\s+c\+\+|compare\s+(?:python\s+and\s+c\+\+|python\s+with\s+c\+\+|c\+\+\s+and\s+python)|c\+\+\s+(?:vs|versus|or)\s+python)/i,
      data: {
        id: "cs_python_vs_cpp",
        title: "Computer Science: Python vs C++ Architecture & Comparison",
        subject: "Computer Science",
        core: "**Python** is a high-level, dynamically typed, interpreted language prioritizing developer productivity and rapid prototyping. **C++** is a statically typed, compiled, multi-paradigm language designed for maximum hardware performance, deterministic memory management, and zero-overhead abstractions.",
        formulas: [
          "\\text{Execution Speed: } T_{\\text{C++}} \\approx 0.01 \\times T_{\\text{Python}} \\quad (10\\times\\text{ to }100\\times\\text{ faster in raw compute})",
          "\\text{Development Time: } D_{\\text{Python}} \\approx 0.25 \\times D_{\\text{C++}} \\quad (4\\times\\text{ faster prototyping})"
        ],
        steps: [
          "1. **Execution Model**: C++ compiles directly to machine assembly targeting CPU instruction sets; Python compiles to bytecode executed in the CPython Virtual Machine (PVM).",
          "2. **Memory Management**: C++ gives fine-grained control via RAII, stack allocation, and pointers (`std::unique_ptr`); Python utilizes an automated reference counting garbage collector with cyclic detection.",
          "3. **Syntax & Typing**: Python features duck typing, whitespace indentation, and concise syntax; C++ features static type safety, template metaprogramming, and explicit lifetime semantics.",
          "4. **Best Use Cases**: Use **Python** for Data Science, AI/ML (PyTorch/TensorFlow wrappers), web backends, and scripting. Use **C++** for game engines (Unreal Engine), OS kernels, high-frequency trading (HFT), and real-time embedded robotics.",
          "5. **Harmonious Synergy**: Modern production systems frequently combine both—using C++ for compute kernels (e.g. CUDA/BLAS) and Python for top-level orchestration!"
        ],
        analogy: "Python is like an automatic electric commuter car—effortless and convenient to drive every day. C++ is like a Formula 1 race car—you have manual stick-shift control over every gear and spark plug, achieving blistering maximum track speed!",
        pitfalls: "Don't write pure Python loops for heavy linear algebra—use vectorized NumPy or C extensions for C++ performance speeds.",
        quiz: {
          question: "Which language compiles directly into native CPU machine instructions?",
          options: ["C++", "Python", "Both equally", "Neither"],
          correct: 0,
          explanation: "C++ compiles ahead-of-time (AOT) to native machine binary, whereas standard Python executes via bytecode in a virtual machine."
        }
      }
    },
    // 0I. HOW ROCKETS WORK & PROPULSION
    {
      pattern: /(?:how\s+(?:do\s+)?rockets?\s+work|rocket\s+propulsion|rocket\s+science|how\s+do\s+rockets?\s+fly)/i,
      data: {
        id: "aerospace_rockets",
        title: "Aerospace Physics: Rocket Propulsion & Tsiolkovsky Dynamics",
        subject: "Physics & Aerospace",
        core: "Rockets operate on **Newton's Third Law of Motion** (*For every action, there is an equal and opposite reaction*). By combusting high-energy propellants inside a combustion chamber and violently expanding the exhaust gas downward through a supersonic de Laval nozzle, momentum is transferred upward, propelling the rocket into space even in the vacuum of zero atmosphere.",
        formulas: [
          "\\Delta v = v_e \\ln\\left(\\frac{m_0}{m_f}\\right) = I_{\\text{sp}} g_0 \\ln\\left(\\frac{m_0}{m_f}\\right) \\quad \\text{(Tsiolkovsky Rocket Equation)}",
          "F_{\\text{thrust}} = \\dot{m} v_e + (p_e - p_0) A_e \\quad \\text{(Rocket Thrust Equation)}"
        ],
        steps: [
          "1. **Reaction Principle**: Unlike jet engines that breathe atmospheric oxygen, rockets carry both fuel (e.g., RP-1, Methane, Liquid Hydrogen) and oxidizer (Liquid Oxygen), enabling full propulsion in the vacuum of space.",
          "2. **De Laval Nozzle**: Converts high-pressure, high-temperature subsonic gas from the combustion chamber into supersonic exhaust velocities (often > 3,000 m/s) via convergent-divergent geometry.",
          "3. **Tsiolkovsky Equation**: The velocity change ($\\Delta v$) depends logarithmically on the mass ratio (initial fueled mass $m_0$ to final dry mass $m_f$) and specific impulse ($I_{\\text{sp}}$).",
          "4. **Staging**: To reach orbital velocity (~7.8 km/s for LEO), rockets shed empty propellant tanks and heavy engines in stages (e.g. Stage 1 booster separation)."
        ],
        analogy: "Imagine standing on a frictionless skateboard and rapidly hurling heavy bowling balls backward—with each throw, you surge forward at high speed!",
        pitfalls: "A common misconception is that rocket exhaust needs 'air to push against'. In reality, rockets push against their own expelled propellant mass, which makes them *more* efficient in the vacuum of space!",
        quiz: {
          question: "What mathematical relation calculates the delta-v of a rocket from its mass ratio and exhaust velocity?",
          options: ["Tsiolkovsky Rocket Equation", "Bernoulli's Equation", "Schrödinger Equation", "Kepler's Third Law"],
          correct: 0,
          explanation: "Konstantin Tsiolkovsky derived the fundamental rocket equation Delta v = v_e * ln(m0 / mf)."
        }
      }
    },
    // 0J. QUANTUM COMPUTING
    {
      pattern: /(?:what\s+is\s+quantum\s+computing|how\s+does\s+quantum\s+computing\s+work|quantum\s+computer)/i,
      data: {
        id: "quantum_computing_overview",
        title: "Quantum Information Science: Quantum Computing Fundamentals",
        subject: "Physics & Computer Science",
        core: "Quantum computing harnesses the counter-intuitive principles of quantum mechanics—principally **Superposition** and **Entanglement**—to process information exponentially faster than classical supercomputers for specific algorithmic domains.",
        formulas: [
          "|\\psi\\rangle = \\alpha |0\\rangle + \\beta |1\\rangle \\quad \\text{where } |\\alpha|^2 + |\\beta|^2 = 1 \\quad \\text{(Qubit State)}",
          "N\\text{ qubits} \\implies 2^N \\text{ simultaneous computational states}"
        ],
        steps: [
          "1. **Qubits vs Classical Bits**: A classical bit is deterministically 0 or 1. A quantum bit (qubit) exists in a linear superposition of both states simultaneously until measured.",
          "2. **Quantum Entanglement**: Qubits can be linked such that the state of one instantaneously correlates with another, regardless of spatial separation.",
          "3. **Quantum Interference**: Quantum algorithms (such as Shor's algorithm for prime factorization and Grover's search) manipulate probability amplitudes to amplify correct answers while canceling out incorrect paths through destructive interference.",
          "4. **Real-World Applications**: Revolutionary breakthroughs in molecular simulation for drug discovery, battery chemistry, complex logistics optimization, and cryptography."
        ],
        analogy: "A classical computer solving a maze tries one path at a time; a quantum computer floods water into every hallway of the maze simultaneously, discovering the true exit in a single moment!",
        pitfalls: "Quantum computers will not replace smartphones or PCs for general tasks like word processing—they are specialized accelerators for mathematically intractable problems."
      }
    },
    // 1A. OWNER & CREATOR: ABHIJEETH V S
    {
      pattern: /(?:who\s+(?:is\s+)?(?:the\s+|your\s+)?(?:owner|creator|maker|author|founder|boss)|who\s+(?:created|built|made|developed|designed|owns|coded)\s+(?:you|this|chatbot|robot|axiom)|(?:owner|creator|maker)\s+of\s+(?:this|you|chatbot|robot|axiom)|who\s+is\s+abhijeeth|who\s+is\s+abhijeeth\s+v\s+s)/i,
      data: {
        id: "owner_abhijeeth",
        title: "Creator & Owner: Abhijeeth V S",
        subject: "General",
        core: "The owner, founder, and creator of this chatbot and 3D robot system is **Abhijeeth V S**! He designed and built Axiom from the ground up, engineering its real-time 3D humanoid biomechanics, procedural graphics, and sub-10ms multimodal AI intelligence.",
        formulas: [],
        steps: [
          "1. **Owner & Lead Architect**: **Abhijeeth V S** owns and developed the entire Chatbot Axiom platform.",
          "2. **Humanoid Robotics**: Features an anatomically sculpted male android avatar with full facial articulation, photorealistic corneas, dynamic expressions, and five interactive wardrobe outfits.",
          "3. **Hands-Free Operation**: Activated by the voice wake command **'Hey Axiom'** with zero-latency responses.",
          "4. **Full Sovereign Control**: Welcomes Abhijeeth V S upon arrival and operates in loyal service to its creator."
        ],
        analogy: "Like Tony Stark engineering J.A.R.V.I.S.—Axiom is custom-crafted by and for Abhijeeth V S!",
        pitfalls: "Axiom belongs exclusively to **Abhijeeth V S**.",
        quiz: {
          question: "Who is the owner and creator of Axiom?",
          options: ["Abhijeeth V S", "OpenAI", "Google", "Microsoft"],
          correct: 0,
          explanation: "Abhijeeth V S is the visionary creator, lead engineer, and owner of Axiom."
        }
      }
    },
    // 1. PERSONA: AXIOM
    {
      pattern: /^(?:who\s+are\s+you|what\s+is\s+your\s+name|who\s+(?:made|created|built|developed)\s+you|tell\s+me\s+about\s+yourself|who\s+is\s+axiom|who\s+is\s+chatbot\s+abhi|hey\s+axiom)/i,
      data: {
        id: "persona_axiom",
        title: "Voice-Controlled 3D Assistant: Axiom",
        subject: "General",
        core: "I am **Axiom**, an intelligent, voice-controlled 3D AI assistant and academic companion created by **Abhijeeth V S**. You can activate and command me hands-free anytime by saying **'Hey Axiom'**!",
        formulas: [],
        steps: [
          "1. **Voice Wake Word**: Say **'Hey Axiom'** anytime to trigger hands-free speech recognition and spoken audio responses.",
          "2. **Creator & Purpose**: Conceived and developed by **Abhijeeth V S** to provide learners with an ultra-responsive, highly accurate, and engaging STEM companion.",
          "3. **3D Interactive Avatar**: Articulated humanoid 3D robot avatar with reactive expressions, customizable wardrobe outfits, and real-time physical gestures (✋ High-Five, 👋 Hello, 👋 Bye, 💋 Flying Kiss, 🫡 Salute).",
          "4. **Multi-Discipline Intelligence**: Sub-millisecond symbolic mathematical solvers (Calculus, Polynomial Integration, Differentiation, Molar Mass chemistry), comprehensive physics/biology/computer science encyclopedias, and Oxford lexicon intelligence."
        ],
        analogy: "Like having a personal futuristic AI companion sitting right beside you at your study desk!",
        pitfalls: "My name is **Axiom**, activated by **'Hey Axiom'**, created by Abhijeeth V S—never generic boilerplate!",
        quiz: {
          question: "Who created Axiom and what is the voice wake command?",
          options: ["Abhijeeth V S (Wake command: 'Hey Axiom')", "Anonymous Corporation", "Random Open Source", "Nobody"],
          correct: 0,
          explanation: "Axiom was designed and developed by Abhijeeth V S, and activates via the voice command 'Hey Axiom'."
        }
      }
    },
    // 1A2. DANCE STEPS & ROBOTIC BIOMECHANICS
    {
      pattern: /(?:dance\s+steps?|robotic\s+dance|how\s+do\s+you\s+dance|dance\s+moves?)/i,
      data: {
        id: "dance_steps_robot",
        title: "Robotic Biomechanics: Dynamic Dance Steps",
        subject: "Physics & Robotics",
        core: "Axiom features a real-time choreographed dance routine comprising four dynamic steps: **The Robot Pop & Lock**, **The Disco Fever Sky Point**, **The Electric Wave Ripple**, and **The Hip-Hop Bounce & Slide**!",
        formulas: [
          "\\text{BPM} = 120 \\implies T_{\\text{beat}} = \\frac{60}{120} = 0.50\\text{ s}",
          "y_{\\text{bounce}}(t) = |\\sin(2\\pi f t)| \\cdot A_{\\text{vertical}}"
        ],
        steps: [
          "1. **Step 1: Pop & Lock**: High-speed angular 90-degree staccato arm shifts with crisp head isolations and chest pulses.",
          "2. **Step 2: Disco Sky Point**: Diagonal Travolta sky point pumping up into the stratosphere and down across the hip with pelvis roll.",
          "3. **Step 3: Electric Arm Wave**: Continuous sinusoidal harmonic ripple undulating across both outstretched arms.",
          "4. **Step 4: Hip-Hop Bounce**: Dual arm pumping with synchronized knee flexion and rhythmic head nodding."
        ],
        analogy: "Like a professional dancer synchronizing rhythmic inverse kinematics with a 120-BPM electro-funk bassline!",
        pitfalls: "Dance moves require active physics damping to avoid sudden angular momentum overshoots."
      }
    },
    // 1B. 3D ROBOT ACTION HAND CONFIGURATION / REVERSE HAND
    {
      pattern: /(?:(?:change|reverse|swap|switch|revsre)\s+(?:the\s+)?(?:hand|arm)(?:\s+(?:for\s+)?(?:action|gesture|movement))?|(?:hand\s+action\s+reverse)|(?:revsre\s+the\s+hand))/i,
      data: {
        id: "robot_action_hand",
        title: "3D Humanoid Robot: Action Hand Reversal & Kinematic Mirroring",
        subject: "General",
        core: "The active arm and hand for all 3D physical gestures and conversational animations can be dynamically reversed between **Left Hand** and **Right Hand**.",
        formulas: [
          "\\theta_{\\text{left}}(t) = \\mathcal{M}(\\theta_{\\text{right}}(t)) \\quad \\text{(Bilateral Kinematic Mirroring)}"
        ],
        steps: [
          "1. **Reversed Hand Mode Active**: By default, the robot's action hand is reversed to the **Left Hand**, allowing the avatar to lead all waving, saluting, and greeting motions from the viewer's perspective.",
          "2. **Supported Interactive Actions**: All gestures—**✋ High-Five**, **👋 Hello**, **👋 Bye**, **💋 Flying Kiss**, **🫡 Salute**, **Thinking**, and **Speaking gestures**—automatically adapt their kinematics to the active hand.",
          "3. **Real-Time Toggle Button**: Use the **🔄 Hand: Left (Reversed)** / **🔄 Hand: Right (Standard)** pill in the 3D HUD action bar to instantly reverse or swap hands at any time.",
          "4. **Dynamic Stance Compensation**: Leg kinematics and hip weight distribution automatically shift to the opposite leg to ground the posture authentically."
        ],
        analogy: "Like an ambidextrous presenter who effortlessly switches their gesturing baton from right hand to left hand on demand!",
        pitfalls: "All 5 articulated fingers, knuckles, and wrist rotations mirror along the coronal anatomical axis so the gesture remains natural and never inverted backward.",
        quiz: {
          question: "Which hand performs actions in reversed hand mode?",
          options: ["Left Hand", "Right Hand", "Neither", "Both simultaneously"],
          correct: 0,
          explanation: "In reversed hand mode, the Left Hand is the primary active hand for physical gestures."
        }
      }
    },
    // 1C. ACCURATE HUMAN BODY SHAPE & DISCIPLINED DRESS ARCHITECTURE
    {
      pattern: /(?:(?:handsome(?:\s+guy)?(?:\s+look)?)|(?:displine|discipline|disciplined)(?:\s+dress)?|(?:tailored\s+suit)|(?:gentleman\s+suit)|(?:robot\s+dress)|(?:robot\s+clothes)|(?:(?:accurate\s+)?human\s+body(?:\s+shape)?)|(?:body\s+shape)|(?:accurate\s+body)|(?:human\s+proportions?)|(?:body\s+proportions?))/i,
      data: {
        id: "accurate_human_body_shape_disciplined_dress",
        title: "3D Humanoid Robot: Accurate Human Body Shape & Disciplined Formal Menswear",
        subject: "General",
        core: "Chatbot Abhi features an anatomically proportioned **8-Head Athletic Male Human Body Shape** dressed in an immaculate **Disciplined Bespoke Formal Suit**.",
        formulas: [
          "\\text{Total Stature} = 8 \\times H_{\\text{head}} \\quad \\text{(Canonical 8-Head Human Proportion Standard)}",
          "\\text{Shoulder-to-Head Ratio} \\approx 2.7 : 1 \\quad \\text{(Athletic Masculine V-Taper)}",
          "\\text{Disciplined Dress} = \\text{Blazer} + \\text{Epaulettes} + \\text{Shirt} + \\text{Windsor Tie} + \\text{Belt} + \\text{Creased Slacks} + \\text{Oxford Shoes}"
        ],
        steps: [
          "1. **Canonical 8-Head Athletic Human Proportions**: Modeled after the classical artistic canon (Leonardo da Vinci / Andrew Loomis athletic mesomorph standard). The head height is proportioned to exactly 1/7.8th of total stature, eliminating cartoonish distortion and achieving true anatomical fidelity.",
          "2. **Athletic V-Taper Torso & Shoulders**: Broad thoracic ribcage spanning 2.7x head width, sculpted with clavicle S-curves, acromion shoulder bridges, firm pectoralis major chest slabs, latissimus dorsi back wings, and chiseled 6-pack rectus abdominis tapering down to a lean waist and Apollo's belt (inguinal crease).",
          "3. **Anatomical Arms & Legs**: Deltoid shoulder caps smoothly transitioning into biceps/triceps and brachioradialis forearms with 5-digit articulated hands reaching mid-thigh. Quadriceps with vastus medialis teardrop, patella kneecaps, gastrocnemius calf bellies, and articulated feet.",
          "4. **Handsome Masculine Facial Sculpt**: Designed with golden-ratio facial architecture—sculpted frontal bone, defined cheekbones with model warmth, sharp jawline with cleft chin, symmetrical almond eyes with specular catchlights, modern swept pompadour quiff, straight dorsal nose, and charismatic resting smile.",
          "5. **Disciplined Formal Suit (Active by Default)**: Bespoke midnight navy fine wool blazer with structured shoulder epaulettes, gold buttons, crisp poplin dress shirt with stiff spread collar, crimson silk tie with gold tie bar, 3-tier merit ribbon bar, folded pocket square, dark leather belt with buckle, creased trousers, and Oxford dress shoes."
        ],
        analogy: "Like an athletic, disciplined presenter or officer whose physical proportions, posture, and tailoring match real human anatomy with effortless elegance!",
        pitfalls: "The 8-head anatomical scale is fully synchronized with the Three.js kinematic rig, maintaining realistic crease lines, joint rotations, and posture without clipping or distortion.",
        quiz: {
          question: "What canonical proportion standard does Chatbot Abhi's body follow?",
          options: ["8-Head Athletic Male Human Canon", "3-Head Cartoon Chibi", "12-Head Giant", "Random unscaled cubes"],
          correct: 0,
          explanation: "Chatbot Abhi follows the canonical 8-Head Athletic Male proportion standard (head is 1/7.8th of total stature)."
        }
      }
    },
    // 1D. ADVANCED LEXICON & VOCABULARY ENGINE OVERVIEW
    {
      pattern: /(?:explore\s+vocabulary|understand\s+lexicon|lexicon\s+system|vocabulary\s+engine|vocabulary\s+explorer|vocabulary\s+guide|how\s+do\s+dictionaries\s+work)/i,
      data: {
        id: "lexicon_system_overview",
        title: "The Linguistic & Lexicon Intelligence Core",
        subject: "Vocabulary",
        core: "Chatbot Abhi incorporates an integrated **Linguistic & Lexicon Intelligence Core**, documenting over **600,000 words**, historical citations, and classical etymological roots.",
        formulas: [
          "\\text{Word} \\xrightarrow{\\text{Chronological Evolution}} \\text{Historical Etymology}",
          "\\text{Vocabulary Level} \\in \\{\\text{A1}, \\text{A2}, \\text{B1}, \\text{B2}, \\text{C1}, \\text{C2}\\} \\quad \\text{(CEFR Standard)}"
        ],
        steps: [
          "1. **Lexicographical Intelligence**: Chatbot Abhi provides high-precision definitions, International Phonetic Alphabet (IPA) UK/US phonetics, grammatical tags, and CEFR difficulty bands (A1 to C2).",
          "2. **Etymological Root Decomposition**: Automatically analyzes Proto-Indo-European, Latin, Greek, and Germanic roots, prefixes, and suffixes to unlock the deeper meaning behind complex scientific, literary, and academic vocabulary.",
          "3. **How to Explore**: Explore any word by typing *'Define serendipity'*, *'What does defenestration mean?'*, *'Etymology of petrichor'*, *'Word of the Day'*, or clicking the **📚 VOCABULARY** module.",
          "4. **Descriptive Precision**: Documents how language organically evolves across centuries, analyzing historical citations, semantic shifts, and register nuances."
        ],
        analogy: "Like having a linguistic time machine that reveals not just what words mean today, but the exact historical journey and earliest recorded moment each word was born!",
        pitfalls: "A dictionary is descriptive rather than prescriptive—it chronicles the living reality of how English is actually used across centuries, rather than inventing rigid artificial prohibitions.",
        quiz: {
          question: "What international framework categorizes language vocabulary proficiency from A1 (Beginner) to C2 (Mastery)?",
          options: ["CEFR", "TOEFL", "IELTS", "GRE"],
          correct: 0,
          explanation: "CEFR (Common European Framework of Reference for Languages) standardizes linguistic proficiency from A1 through C2."
        }
      }
    },
    // 1D. LEXICON: SERENDIPITY
    {
      pattern: /(?:define\s+serendipity|meaning\s+of\s+serendipity|what\s+does\s+serendipity\s+mean|etymology\s+of\s+serendipity)/i,
      data: {
        id: "lexicon_serendipity",
        title: "Lexicon: Serendipity /ˌser.ənˈdɪp.ə.ti/",
        subject: "Vocabulary",
        core: "**Serendipity** (noun [uncountable], CEFR C1): The occurrence and development of events by chance in a happy, fortunate, or beneficial way.",
        formulas: [
          "\\text{Serendipity} = \\text{Chance (Accident)} + \\text{Sagacity (Discernment)}"
        ],
        steps: [
          "1. **Definition**: The faculty or aptitude for making desirable discoveries unexpectedly while searching for something entirely different (e.g. Fleming discovering penicillin).",
          "2. **Historical Etymology**: Coined by English author Horace Walpole on January 28, 1754, in a letter to Horace Mann, derived from the Persian fairy tale *The Three Princes of Serendip* (the classical Persian name for Sri Lanka, from Sanskrit Siṃhaladvīpa).",
          "3. **Exemplary Citation**: *'A fortunate stroke of serendipity led the biochemist to discover the antibiotic compound ahead of schedule.'*",
          "4. **Thesaurus**: Synonyms include *happy chance, good fortune, providence, fluke, windfall*. Antonyms include *misfortune, adversity, deliberation, design*.",
          "5. **Common Collocations**: *pure serendipity, stroke of serendipity, by happy serendipity*."
        ],
        analogy: "Looking through your coat pockets for a lost receipt and unexpectedly finding a forgotten £50 banknote!",
        pitfalls: "Serendipity is not mere random luck; it crucially requires the intellectual discernment of the observer to recognize the value of the chance finding.",
        quiz: {
          question: "Who coined the word serendipity in 1754?",
          options: ["Horace Walpole", "William Shakespeare", "James Murray", "Charles Dickens"],
          correct: 0,
          explanation: "Horace Walpole coined serendipity in a 1754 letter inspired by the Persian tale The Three Princes of Serendip."
        }
      }
    },
    // 1E. WORD OF THE DAY
    {
      pattern: /(?:word\s+of\s+the\s+day|daily\s+word|today'?s\s+word|wotd)/i,
      data: {
        id: "word_of_the_day",
        title: "Word of the Day: Featured Lexical Spotlight",
        subject: "Vocabulary",
        core: "Today's featured Word of the Day spotlight is **Petrichor** (/ˈpet.rɪ.kɔːr/, noun [uncountable]): the pleasant, earthy aroma that accompanies the first rain after a long period of warm, dry weather.",
        formulas: [
          "\\text{Petrichor} = \\text{petra (stone, Greek)} + \\text{īchōr (ethereal blood of the gods, Greek)}"
        ],
        steps: [
          "1. **Pronunciation & Class**: IPA UK/US: `/ˈpet.rɪ.kɔːr/` • Part of speech: *noun [uncountable]* • CEFR: `C2 (Proficiency)`.",
          "2. **Chemical Mechanism**: When raindrops strike dry, porous soil, microscopic air bubbles become trapped, shoot upward through the droplet, and burst into the atmosphere as tiny aerosol vesicles carrying geosmin and plant oils.",
          "3. **Coinage & History**: Coined in 1964 by Australian CSIRO chemists Isabel Joy Bear and Richard Grenfell Thomas in a landmark *Nature* journal article.",
          "4. **Collocations**: *scent of petrichor, fresh petrichor, subtle aroma of petrichor*."
        ],
        analogy: "Like nature's own atmospheric perfume, uncorked the very second summer raindrops kiss parched soil!",
        pitfalls: "Do not confuse petrichor with geosmin; geosmin is the specific organic bicyclic compound produced by soil bacteria, while petrichor is the broader sensory aroma released into the air.",
        quiz: {
          question: "What does the Greek root 'petra' in petrichor mean?",
          options: ["Stone / Rock", "Rain / Water", "God / Divine", "Plant / Leaf"],
          correct: 0,
          explanation: "In Ancient Greek, 'petra' means stone or rock, paired with 'ichor', the golden blood of the gods."
        }
      }
    },
    // 2. AERODYNAMICS: HOW PLANES FLY
    {
      pattern: /(?:how\s+(?:do\s+)?(?:air)?planes?\s+fly|how\s+(?:do\s+)?airplanes?\s+stay\s+in\s+the\s+air|mechanism\s+of\s+flight)/i,
      data: {
        id: "aero_planes_fly",
        title: "Aerodynamics & Fluid Dynamics: How Airplanes Fly",
        subject: "Physics",
        core: "Airplanes fly by generating **Lift**—an upward aerodynamic force that counteracts the airplane's weight—through the interaction of an **airfoil (curved wing)** with moving air, governed by **Bernoulli's Principle** and **Newton's Third Law**.",
        formulas: [
          "L = \\frac{1}{2} \\rho v^2 S C_L \\quad \\text{(Lift Equation)}",
          "P + \\frac{1}{2}\\rho v^2 = \\text{const} \\quad \\text{(Bernoulli)}",
          "\\vec{L} + \\vec{W} + \\vec{T} + \\vec{D} = 0 \\quad \\text{(Level Flight)}"
        ],
        steps: [
          "1. **Four Forces**: **Lift** (upward from wings), **Weight** (downward gravity), **Thrust** (forward propulsion), and **Drag** (air friction). In level flight: Lift = Weight and Thrust = Drag.",
          "2. **Airfoil & Angle of Attack**: The wing's curved top (camber) and tilted angle deflect incoming airflow downward (downwash).",
          "3. **Bernoulli's Principle**: Faster airflow over the upper curved surface generates lower static pressure than beneath the wing, creating an upward suction force.",
          "4. **Newton's Third Law**: Deflecting thousands of tons of air downward creates an equal and opposite reaction force pushing the wings upward."
        ],
        analogy: "Sticking your hand flat out a moving car window and tilting your palm slightly upward: oncoming rushing air forcefully pushes your entire arm up.",
        pitfalls: "The 'Equal Transit Time' theory is a myth! Air over the top moves much faster than air beneath and arrives at the trailing edge long before lower air.",
        quiz: {
          question: "Which upward aerodynamic force overcomes an airplane's weight?",
          options: ["Lift", "Thrust", "Drag", "Centripetal force"],
          correct: 0,
          explanation: "Lift generated by wings balances the downward force of gravity/weight."
        }
      }
    },
    // 3. ATMOSPHERIC OPTICS: WHY IS THE SKY BLUE
    {
      pattern: /(?:why\s+(?:is\s+)?(?:the\s+)?sky\s+blue|why\s+sky\s+is\s+blue)/i,
      data: {
        id: "optics_sky_blue",
        title: "Atmospheric Optics: Why the Sky is Blue (Rayleigh Scattering)",
        subject: "Physics",
        core: "The sky appears blue because Earth's atmosphere scatters sunlight through **Rayleigh Scattering**, where shorter wavelengths of visible light (blue and violet) are scattered in all directions far more intensely than longer wavelengths (red and orange) by nitrogen ($N_2$) and oxygen ($O_2$) gas molecules.",
        formulas: [
          "I(\\lambda) \\propto \\frac{1}{\\lambda^4} \\quad \\text{(Rayleigh's Law)}",
          "\\frac{I_{\\text{blue}}}{I_{\\text{red}}} \\approx \\left(\\frac{700\\text{ nm}}{450\\text{ nm}}\\right)^4 \\approx 5.8 \\times \\text{ more scattering}"
        ],
        steps: [
          "1. **Sunlight Spectrum**: Sunlight emits all colors across the visible spectrum (from 700 nm red to 400 nm violet).",
          "2. **Inverse Fourth Power Law**: Rayleigh scattering intensity is proportional to $1/\\lambda^4$. Short blue waves scatter nearly 6 times more than long red waves.",
          "3. **Human Eye Sensitivity**: Although violet scatters even more than blue, sunlight has fewer violet photons and human eye cone cells are far more sensitive to blue and green, perceiving bright sky blue.",
          "4. **Red Sunsets**: At sunset, sunlight passes through much thicker atmosphere; blue light scatters away before reaching you, leaving long red/orange rays."
        ],
        analogy: "Throwing marbles through a forest: big basketballs (red waves) pass through cleanly, while tiny ping-pong balls (blue waves) ricochet off every thin bamboo stalk in all directions.",
        pitfalls: "The ocean does NOT cause the blue sky! The sky is blue due to Rayleigh scattering in air; the ocean is blue because it absorbs red light and reflects the blue sky.",
        quiz: {
          question: "What physical phenomenon causes the sky to appear blue?",
          options: ["Rayleigh Scattering", "Compton Scattering", "Total Internal Reflection", "Diffraction"],
          correct: 0,
          explanation: "Rayleigh scattering scatters shorter blue wavelengths far more intensely (proportional to 1/lambda^4)."
        }
      }
    },
    // 4. ASTRONOMY: WHY DO STARS TWINKLE
    {
      pattern: /(?:why\s+(?:do\s+)?stars\s+twinkle|why\s+stars\s+twinkle|twinkling\s+of\s+stars)/i,
      data: {
        id: "astro_stars_twinkle",
        title: "Astronomy & Optics: Why Stars Twinkle (Atmospheric Scintillation)",
        subject: "Physics",
        core: "Stars twinkle due to **Atmospheric Scintillation**—the rapid refraction and bending of starlight as it travels through turbulent, moving layers of Earth's atmosphere with fluctuating temperatures and air densities.",
        formulas: [
          "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\quad \\text{(Snell's Law of Refraction)}"
        ],
        steps: [
          "1. **Point Source**: Stars are light-years away, reaching Earth as an infinitesimal single point of light.",
          "2. **Turbulent Atmosphere**: Pockets of warm and cool air constantly shift, causing microscopic variations in refractive index.",
          "3. **Rapid Shifting**: As the pinprick beam is bent zig-zagging in random directions, its intensity at your pupil fluctuates rapidly (twinkling).",
          "4. **Why Planets Don't Twinkle**: Closer planets appear as extended disks emitting millions of rays; turbulence fluctuations average out into a steady shine."
        ],
        analogy: "Looking at a coin resting at the bottom of a gently rippling swimming pool: ripples make the stationary coin appear to shimmer, dance, and wiggle.",
        pitfalls: "Stars do NOT twinkle in outer space! Viewed from the Moon, ISS, or Hubble telescope, stars shine with a completely steady, piercing beam.",
        quiz: {
          question: "Why do stars twinkle when viewed from Earth?",
          options: ["Atmospheric turbulence and refraction", "Stars pulsating in brightness", "Earth's rotation speed", "Solar wind bursts"],
          correct: 0,
          explanation: "Turbulent layers of Earth's atmosphere continuously refract starlight as it travels to our eyes."
        }
      }
    },
    // 5. CHEMISTRY: WHY DOES ICE FLOAT
    {
      pattern: /(?:why\s+(?:does\s+)?ice\s+float|why\s+ice\s+floats)/i,
      data: {
        id: "chem_ice_float",
        title: "Physical Chemistry: Why Ice Floats on Water",
        subject: "Chemistry",
        core: "Ice floats on water because **solid ice is less dense than liquid water** ($\approx 0.917\text{ g/cm}^3$ vs $\approx 1.000\text{ g/cm}^3$), an extraordinary anomaly caused by **hydrogen bonding** forming an open hexagonal crystal lattice upon freezing.",
        formulas: [
          "\\rho_{\\text{liquid H}_2\\text{O}} \\approx 1.000 \\, \\text{g/cm}^3 \\quad (\\text{maximum at } 3.98^\\circ\\text{C})",
          "\\rho_{\\text{ice}} \\approx 0.917 \\, \\text{g/cm}^3 \\implies +9\\% \\text{ Expansion}"
        ],
        steps: [
          "1. **Liquid Water Packing**: In liquid water, molecules tumble and slide past each other with flexible, packed hydrogen bonds, peaking in density at 3.98°C.",
          "2. **Hexagonal Cage Lattice**: Below 0°C, each molecule locks into four rigid tetrahedral hydrogen bonds with open hexagonal rings.",
          "3. **Open Cavity Expansion**: This crystal structure traps empty space, expanding water by ~9% in volume and lowering its density.",
          "4. **Ecological Preservation**: Surface floating ice insulates lakes and oceans, preventing them from freezing solid to the bottom and preserving marine life."
        ],
        analogy: "Dancers mingling closely on a dance floor vs. all holding hands at rigid arm's length in geometric rings, which forces everyone further apart and occupies more total room.",
        pitfalls: "Almost all other substances become denser when solidifying; water is one of the extraordinarily rare exceptions whose solid is less dense than its liquid!",
        quiz: {
          question: "At what temperature does liquid pure water reach its maximum density?",
          options: ["3.98°C (~4°C)", "0°C", "100°C", "-4°C"],
          correct: 0,
          explanation: "Water reaches its maximum density of 1.000 g/cm³ at approximately 3.98°C."
        }
      }
    },
    // 6. GEOCHEMISTRY: WHY OCEAN WATER IS SALTY
    {
      pattern: /(?:why\s+(?:is\s+)?(?:the\s+)?ocean\s+(?:water\s+)?salty|why\s+sea\s+water\s+salty)/i,
      data: {
        id: "geo_ocean_salty",
        title: "Geochemistry & Oceanography: Why Ocean Water is Salty",
        subject: "Chemistry",
        core: "The ocean is salty because **rainwater weathers rocks on land, dissolving mineral ions (predominantly $\text{Na}^+$ and $\text{Cl}^-$) that rivers deliver to oceans**, where billions of years of solar evaporation have concentrated the salt while leaving minerals behind.",
        formulas: [
          "\\text{Salinity} \\approx 35 \\, \\text{g/kg} = 35 \\, \\text{ppt} \\, (3.5\\% \\text{ by mass})"
        ],
        steps: [
          "1. **Mild Carbonic Rain**: Rain absorbs atmospheric $CO_2$ forming weak carbonic acid ($H_2CO_3$, pH ~5.6).",
          "2. **Rock Weathering**: Acidic rain dissolves minerals—primarily sodium and chloride ions—from continental rocks and soils.",
          "3. **River Transport**: Rivers carry ~4 billion tons of dissolved minerals into the oceans annually.",
          "4. **Evaporation Concentration**: Solar heat evaporates pure $H_2O$ into clouds, leaving all dissolved salts trapped in the ocean over 3.8 billion years."
        ],
        analogy: "Boiling a pot of salted broth: as steam escapes, the broth becomes saltier and saltier because water evaporates while salt remains.",
        pitfalls: "Rivers are NOT completely salt-free! They carry trace dissolved salts that human taste buds cannot detect; over billions of years, rivers made the sea salty.",
        quiz: {
          question: "What is the average salinity of the world's oceans?",
          options: ["3.5% (35 ppt)", "10.0%", "0.5%", "25.0%"],
          correct: 0,
          explanation: "Average seawater salinity is roughly 35 parts per thousand (3.5% by weight)."
        }
      }
    },
    // 7. ASTRONAUTICS: HOW ROCKETS WORK
    {
      pattern: /(?:how\s+(?:do\s+)?rockets?\s+work|how\s+rocket\s+engines?\s+work|rocket\s+propulsion\s+physics)/i,
      data: {
        id: "aero_rocket_work",
        title: "Astronautics & Propulsion: How Rockets Work (Newton's Third Law)",
        subject: "Physics",
        core: "Rockets work by **Newton's Third Law of Motion (Action and Reaction)**: combusting fuel and oxidizer at extreme pressure and expelling superheated gas out of a de Laval nozzle at hypersonic speed to produce forward **thrust** through momentum conservation.",
        formulas: [
          "F_{\\text{thrust}} = \\dot{m} v_e + (p_e - p_0) A_e \\approx \\dot{m} v_e",
          "\\Delta v = v_e \\ln\\left(\\frac{m_0}{m_f}\\right) \\quad \\text{(Tsiolkovsky Equation)}"
        ],
        steps: [
          "1. **Fuel + Oxidizer**: Rockets carry their own oxidizer (like Liquid Oxygen), allowing combustion in the vacuum of deep space.",
          "2. **de Laval Nozzle**: Accelerates burning gas from subsonic in the chamber to sonic at the throat and hypersonic ($>3000\text{ m/s}$) down the bell flare.",
          "3. **Momentum Conservation**: Throwing mass backward at high velocity accelerates the rocket vehicle forward.",
          "4. **Vacuum Superiority**: Rockets operate MORE efficiently in vacuum because zero ambient air pressure opposes the expanding plume."
        ],
        analogy: "Sitting on a skateboard and throwing a heavy 20kg medicine ball forward: you and the skateboard roll forcefully backward.",
        pitfalls: "Rockets do NOT push off the air or ground! They accelerate through internal reaction force by expelling high-speed exhaust mass.",
        quiz: {
          question: "Which physical law forms the operating foundation of rocket thrust?",
          options: ["Newton's Third Law of Motion", "Pascal's Law", "Hooke's Law", "Faraday's Law"],
          correct: 0,
          explanation: "Newton's Third Law states for every action, there is an equal and opposite reaction."
        }
      }
    },
    // 8. COMPUTER NETWORKS: HOW THE INTERNET WORKS
    {
      pattern: /(?:how\s+(?:does\s+)?(?:the\s+)?internet\s+work|how\s+internet\s+works)/i,
      data: {
        id: "cs_internet_work",
        title: "Computer Networks: How the Internet Works (TCP/IP & Packet Switching)",
        subject: "Computer Science",
        core: "The Internet is a **global, decentralized network of interconnected computers** communicating via standardized protocols (**TCP/IP**), slicing data into addressed **packets** routed across fiber-optic cables and routers at near light-speed.",
        formulas: [
          "\\text{Latency} = t_{\\text{propagation}} + t_{\\text{transmission}} + t_{\\text{queuing}} + t_{\\text{processing}}"
        ],
        steps: [
          "1. **DNS Resolution**: Translates human domain names (e.g., google.com) into numerical machine IP addresses (e.g., 142.250.190.46).",
          "2. **Packet Switching (IP)**: Slices large data into small packets (<=1500 bytes) stamped with sender/destination headers.",
          "3. **Dynamic Routing (BGP)**: Millions of autonomous routers steer packets along the fastest uncongested paths across undersea cables.",
          "4. **Reassembly (TCP)**: Receives packets, verifies integrity, reorders them, and reassembles them into webpages or videos."
        ],
        analogy: "Tearing a 300-page book into numbered postcards, mailing each via different postal vans, and reassembling them in numerical order.",
        pitfalls: "The Internet is the underlying physical hardware and routing network; the World Wide Web is just one application running on top of it.",
        quiz: {
          question: "What protocol is responsible for reliable, in-order packet delivery on the Internet?",
          options: ["TCP (Transmission Control Protocol)", "UDP", "ICMP", "ARP"],
          correct: 0,
          explanation: "TCP guarantees reliable, ordered packet delivery with handshakes and checksums."
        }
      }
    },
    // 9. IMMUNOLOGY: HOW VACCINES WORK
    {
      pattern: /(?:how\s+(?:do\s+)?vaccines?\s+work|how\s+vaccine\s+works|immunology\s+vaccine)/i,
      data: {
        id: "bio_vaccine_work",
        title: "Immunology: How Vaccines Work (Adaptive Immune Memory)",
        subject: "Biology",
        core: "Vaccines work by safely introducing a harmless antigen (inactivated virus, purified protein, or mRNA blueprint) to train your **adaptive immune system** to produce targeted antibodies and long-lived **Memory B and T cells**, granting protective immunity without causing disease.",
        formulas: [
          "\\text{Antigen} \\to \\text{APC Presentation} \\to \\text{Helper T} \\to \\text{Plasma B Cells (Antibodies)} + \\text{Memory Cells}"
        ],
        steps: [
          "1. **Safe Antigen**: Delivers an inactive molecular blueprint (antigen) that mimics the pathogen.",
          "2. **Antigen Presentation**: Dendritic cells engulf the antigen and display fragments to Helper T-cells.",
          "3. **Antibody Generation**: B-cells mature into plasma cells producing millions of neutralizing antibodies.",
          "4. **Long-Term Memory**: Memory B and T cells remain in lymph nodes for years, mounting an instant counter-attack if exposed to the real pathogen."
        ],
        analogy: "Showing security guards a 'Wanted Poster' of a burglar so they recognize and arrest the real thief before he can enter.",
        pitfalls: "Vaccines do not give you the active disease; mild soreness or fatigue shows your immune system is actively exercising and building antibodies!",
        quiz: {
          question: "Which immune cells are responsible for long-term immunological memory after vaccination?",
          options: ["Memory B and T cells", "Neutrophils", "Erythrocytes", "Platelets"],
          correct: 0,
          explanation: "Memory B and T lymphocytes preserve antigen recognition for rapid future defense."
        }
      }
    },
    // 10. COMPUTER SCIENCE: HOW COMPUTERS WORK
    {
      pattern: /(?:how\s+(?:does\s+)?(?:a\s+)?computer\s+work|how\s+computers?\s+work|computer\s+architecture\s+basics)/i,
      data: {
        id: "cs_computer_work",
        title: "Computer Science: How a Computer Works (Von Neumann Architecture)",
        subject: "Computer Science",
        core: "A computer works by processing binary information (**1s and 0s**) using billions of microscopic **semiconductor transistors** organized into logic gates, operating under the **Von Neumann Architecture** via the continuous **Fetch-Decode-Execute cycle**.",
        formulas: [
          "\\text{Instruction Cycle: } \\text{PC} \\to \\text{Fetch [RAM]} \\to \\text{Decode [Control Unit]} \\to \\text{Execute [ALU]} \\to \\text{Writeback}"
        ],
        steps: [
          "1. **Binary Bits**: 0 is low voltage (~0V); 1 is high voltage (~1.2V). Transistors act as ultrafast electronic switches.",
          "2. **Logic Gates & ALU**: Transistors assemble into gates (AND, OR, NOT) forming the Arithmetic Logic Unit (ALU) for arithmetic and logic.",
          "3. **The CPU Instruction Cycle**: Continuously Fetches instructions from RAM, Decodes the opcode, and Executes the operation.",
          "4. **Memory Hierarchy**: L1/L2/L3 cache (<1ns) -> volatile RAM (workspace) -> persistent SSD flash storage."
        ],
        analogy: "A master chef (CPU): cutting board in front of him is RAM (active workspace), kitchen drawers are cache, and the basement storage room is the SSD.",
        pitfalls: "Computers do not 'think' with subjective awareness; they execute billions of mathematical and logical switching operations on electrical voltages.",
        quiz: {
          question: "What are the three core stages of the CPU instruction cycle?",
          options: ["Fetch, Decode, Execute", "Compile, Link, Run", "Input, Process, Output", "Read, Write, Erase"],
          correct: 0,
          explanation: "The Von Neumann CPU cycle continuously Fetches, Decodes, and Executes instructions."
        }
      }
    },
    // 11. CIVICS: PRIME MINISTER OF INDIA
    {
      pattern: /(?:who\s+is\s+(?:the\s+)?(?:current\s+)?prime\s+minister\s+of\s+india|who\s+is\s+(?:the\s+)?pm\s+of\s+india|current\s+prime\s+minister\s+of\s+india)/i,
      data: {
        id: "civics_pm_india",
        title: "Indian Civics & Governance: Prime Minister of India",
        subject: "General",
        core: "The current Prime Minister of India is **Narendra Damodardas Modi** (in office since **May 26, 2014**).",
        formulas: [
          "\\text{Executive: Head of Government (Prime Minister) vs Head of State (President Murmu)}"
        ],
        steps: [
          "1. **Incumbent Leader**: **Narendra Modi** is the 14th Prime Minister of the Republic of India, serving consecutive terms since 2014 (BJP / NDA).",
          "2. **Constitutional Role**: Under Article 74, the PM is the chief executive and **Head of Government**, chairing the Union Council of Ministers.",
          "3. **Offices**: Prime Minister's Office (PMO) at South Block, New Delhi; residence at 7, Lok Kalyan Marg, New Delhi.",
          "4. **First PM**: Jawaharlal Nehru was India's first Prime Minister (1947–1964)."
        ],
        analogy: "The Prime Minister is the executive captain leading government policy and administration across India.",
        pitfalls: "The Prime Minister is the **Head of Government**, while the President of India (Droupadi Murmu) is the constitutional **Head of State**!",
        quiz: {
          question: "Who is the Prime Minister of India?",
          options: ["Narendra Modi", "Droupadi Murmu", "Rahul Gandhi", "Amit Shah"],
          correct: 0,
          explanation: "Narendra Modi has served as the Prime Minister of India since May 26, 2014."
        }
      }
    },
    // 12. CIVICS: PRESIDENT OF INDIA
    {
      pattern: /(?:who\s+is\s+(?:the\s+)?(?:current\s+)?president\s+of\s+india|current\s+president\s+of\s+india)/i,
      data: {
        id: "civics_president_india",
        title: "Indian Civics & Governance: President of India",
        subject: "General",
        core: "The current President of India is **Droupadi Murmu** (assumed office on **July 25, 2022**).",
        formulas: [
          "\\text{Article 53: Supreme Commander of the Indian Armed Forces \& First Citizen of India}"
        ],
        steps: [
          "1. **Incumbent Leader**: **Droupadi Murmu** is the 15th President of India, the first from an indigenous tribal community (Santhal), and second woman president.",
          "2. **Constitutional Role**: Formal **Head of State**, First Citizen, and Supreme Commander of the Army, Navy, and Air Force.",
          "3. **Residence**: Rashtrapati Bhavan in New Delhi.",
          "4. **First President**: Dr. Rajendra Prasad (1950–1962)."
        ],
        analogy: "The President is the constitutional guardian and sovereign figurehead of the Republic.",
        pitfalls: "The President acts on the binding aid and advice of the Council of Ministers headed by the Prime Minister.",
        quiz: {
          question: "Who is the President of India?",
          options: ["Droupadi Murmu", "Narendra Modi", "Pratibha Patil", "Ram Nath Kovind"],
          correct: 0,
          explanation: "Droupadi Murmu took office as the 15th President of India on July 25, 2022."
        }
      }
    },
    // 13. CIVICS: PRESIDENT OF USA
    {
      pattern: /(?:who\s+is\s+(?:the\s+)?(?:current\s+)?president\s+of\s+(?:the\s+)?(?:usa|united\s+states|america)|current\s+us\s+president)/i,
      data: {
        id: "civics_president_usa",
        title: "American Civics: President of the United States",
        subject: "General",
        core: "The 46th President of the United States is **Joe Biden** (Joseph R. Biden Jr., inaugurated **January 20, 2021**).",
        formulas: [
          "\\text{Article II, US Constitution: Head of State, Head of Government, and Commander-in-Chief}"
        ],
        steps: [
          "1. **Incumbent Leader**: **Joe Biden** took office on January 20, 2021, serving alongside Vice President Kamala Harris.",
          "2. **Constitutional Powers**: Article II establishes the President as head of the federal executive branch and Commander-in-Chief.",
          "3. **Residence**: The White House, 1600 Pennsylvania Avenue NW, Washington, D.C.",
          "4. **First President**: George Washington (1789–1797)."
        ],
        analogy: "Chief executive officer of the US federal government.",
        pitfalls: "In the US system, the President is both Head of State AND Head of Government simultaneously.",
        quiz: {
          question: "Who is the 46th President of the United States?",
          options: ["Joe Biden", "Donald Trump", "Barack Obama", "George W. Bush"],
          correct: 0,
          explanation: "Joe Biden was inaugurated as the 46th President of the United States on January 20, 2021."
        }
      }
    },
    // 14. COMPUTER SCIENCE: ARTIFICIAL INTELLIGENCE
    {
      pattern: /(?:what\s+is\s+(?:artificial\s+intelligence|ai)|define\s+artificial\s+intelligence)/i,
      data: {
        id: "cs_ai_definition",
        title: "Computer Science: Artificial Intelligence (AI)",
        subject: "Computer Science",
        core: "**Artificial Intelligence (AI)** is the discipline in computer science focused on creating systems capable of performing cognitive tasks that historically required human intelligence—such as visual perception, natural language reasoning, decision-making, and autonomous problem-solving.",
        formulas: [
          "\\text{AI} \\supset \\text{Machine Learning (ML)} \\supset \\text{Deep Learning (DL)} \\supset \\text{LLMs}"
        ],
        steps: [
          "1. **Hierarchy**: AI is the broad field; ML learns from data; Deep Learning uses multilayer neural networks; Generative AI creates new content.",
          "2. **Learning Paradigms**: Supervised (labeled data), Unsupervised (pattern discovery), Reinforcement (rewards/penalties), and Transformers (self-attention).",
          "3. **Narrow vs General AI**: Current AI (including Chatbot Abhi) is Artificial Narrow Intelligence (ANI); Artificial General Intelligence (AGI) remains an active research goal."
        ],
        analogy: "Traditional programming gives a chef an exact rigid recipe; Machine Learning feeds the chef 10,000 gourmet meals so he invents recipes on his own.",
        pitfalls: "Current AI systems do not have subjective sentience or feelings; they are high-dimensional mathematical optimization models.",
        quiz: {
          question: "Which field is a subset of Machine Learning that uses multilayer neural networks?",
          options: ["Deep Learning", "Symbolic Logic", "Rule-based systems", "Linear regression"],
          correct: 0,
          explanation: "Deep Learning utilizes deep artificial neural networks inspired by biological neural circuits."
        }
      }
    },
    // 15. PHYSICS: GRAVITY
    {
      pattern: /(?:what\s+is\s+gravity|define\s+gravity|how\s+gravity\s+works)/i,
      data: {
        id: "phys_gravity_def",
        title: "Fundamental Physics: Gravity (Newtonian to General Relativity)",
        subject: "Physics",
        core: "**Gravity** is the universal fundamental interaction that causes mutual attraction between all entities with mass or energy—described classically by **Newton's Universal Gravitation** and relativistically by **Einstein's General Relativity** as the curvature of four-dimensional spacetime.",
        formulas: [
          "F = G \\frac{m_1 m_2}{r^2} \\quad \\text{(Newtonian Gravitation)}",
          "G_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu} \\quad \\text{(Einstein Field Equations)}"
        ],
        steps: [
            "1. **Newtonian Mechanics**: Every mass attracts every other mass with force proportional to product of masses and inverse square of distance.",
            "2. **General Relativity**: Mass and energy curve 4D spacetime; objects and light follow geodesics (straight paths) through curved geometry.",
            "3. **Cosmic Reach**: Although the weakest fundamental force, it has infinite range and never repels, shaping stars, planets, and galaxies."
        ],
        analogy: "A bowling ball resting on a stretched rubber trampoline: the fabric dips, causing rolling marbles to curve into orbits around it.",
        pitfalls: "Astronauts on the ISS are NOT in zero gravity! Gravity in low Earth orbit is ~90% of sea level; they float because they are in free-fall around Earth.",
        quiz: {
          question: "According to Einstein's General Relativity, what causes gravitational acceleration?",
          options: ["Curvature of four-dimensional spacetime", "Exchange of magnetic flux", "Atmospheric air pressure", "Static electric charges"],
          correct: 0,
          explanation: "Mass and energy warp spacetime geometry, and objects follow geodesics through this curved space."
        }
      }
    },
    // 16. PLANETARY SCIENCE: SEASONS
    {
      pattern: /(?:why\s+(?:do\s+)?seasons\s+(?:happen|change|occur)|what\s+causes\s+seasons|why\s+(?:do\s+)?we\s+have\s+seasons)/i,
      data: {
        id: "geo_seasons",
        title: "Planetary Science: Earth's Axial Tilt & The Seasons",
        subject: "General",
        core: "Seasons happen because **Earth's rotational axis is tilted at an angle of approximately $23.44^\circ$ relative to its orbital plane around the Sun**, altering sunlight angles and daylight durations throughout the year.",
        formulas: [
          "\\text{Axial Obliquity (Tilt)} \\approx 23.44^\\circ = 23^\\circ 26'"
        ],
        steps: [
          "1. **Fixed Direction in Space**: Earth's axis points continuously toward Polaris (North Star) as it orbits the Sun.",
          "2. **Summer**: Hemispheres tilted toward the Sun receive steep, concentrated solar rays and longer days.",
          "3. **Winter**: Hemispheres tilted away receive shallow, oblique rays spread over large areas and shorter days.",
          "4. **Opposing Hemispheres**: Northern and Southern Hemispheres always experience opposite seasons simultaneously."
        ],
        analogy: "Shining a flashlight straight down creates a small, intense hot circle (Summer); tilting it at an angle spreads the light into a dim, diffuse oval (Winter).",
        pitfalls: "Seasons are NOT caused by distance to the Sun! Earth is closest to the Sun in January during the Northern Hemisphere winter!",
        quiz: {
          question: "What is the primary cause of seasons on Earth?",
          options: ["Earth's 23.5° axial tilt", "Distance variations from the Sun", "Solar flare cycles", "Ocean currents"],
          correct: 0,
          explanation: "Earth's 23.44° axial tilt causes sunlight angle and day length to vary throughout its annual orbit."
        }
      }
    },
    // 17. BOTANY: WHY IS GRASS GREEN
    {
      pattern: /(?:why\s+(?:is\s+)?grass\s+green|why\s+are\s+plants\s+green)/i,
      data: {
        id: "bio_grass_green",
        title: "Botany & Photobiology: Why Grass and Leaves are Green",
        subject: "Biology",
        core: "Grass and leaves are green because their plant cells contain the pigment **chlorophyll** (chlorophyll *a* and *b*), which absorbs blue and red wavelengths of sunlight for photosynthesis, while **reflecting unabsorbed green wavelengths** into human eyes.",
        formulas: [
          "\\text{Absorption: Blue (}\\sim 430\\text{ nm) and Red (}\\sim 660\\text{ nm)}, \\quad \\text{Reflection: Green (}\\sim 500\\text{-}550\\text{ nm)}"
        ],
        steps: [
          "1. **Photosynthesis Pigments**: Chloroplast thylakoids contain chlorophyll to capture solar energy.",
          "2. **Selective Absorption**: Electronic transitions in the porphyrin ring absorb blue and red light efficiently.",
          "3. **Green Reflection**: Green light does not match these transition levels, so it is reflected into our eyes."
        ],
        analogy: "Wearing sunglasses that filter out red and blue light: only the bounced green light passes through to reach your eyes.",
        pitfalls: "In autumn, chlorophyll breaks down, revealing underlying carotenoids and anthocyanins (yellow, orange, red leaves).",
        quiz: {
          question: "Which pigment gives grass and plant leaves their green color?",
          options: ["Chlorophyll", "Hemoglobin", "Melanin", "Carotene"],
          correct: 0,
          explanation: "Chlorophyll reflects green light while absorbing blue and red photons for photosynthesis."
        }
      }
    },
    // 18. HUMAN PHYSIOLOGY: HOW THE HEART WORKS
    {
      pattern: /(?:how\s+(?:does\s+)?(?:the\s+)?(?:human\s+)?heart\s+work|human\s+heart\s+function|cardiac\s+cycle\s+explained)/i,
      data: {
        id: "bio_heart_work",
        title: "Human Physiology: How the Heart Works (The Cardiac Cycle)",
        subject: "Biology",
        core: "The human heart is an autonomous **four-chambered double muscular pump** circulating blood through two synchronized circuits—the **pulmonary circuit** (oxygenating blood in lungs) and the **systemic circuit** (delivering oxygen to the body).",
        formulas: [
          "\\text{Cardiac Output} = \\text{Stroke Volume} \\times \\text{Heart Rate} \\approx 70\\text{ mL} \\times 72\\text{ bpm} \\approx 5.0\\text{ L/min}"
        ],
        steps: [
          "1. **Four Chambers**: Right/Left Atria (receiving) and Right/Left Ventricles (pumping) separated by one-way valves.",
          "2. **Pulmonary Circuit**: Deoxygenated blood from body -> Right Atrium -> Right Ventricle -> Pulmonary Artery -> Lungs.",
          "3. **Systemic Circuit**: Oxygenated blood from lungs -> Left Atrium -> Left Ventricle (thick muscle) -> Aorta -> Body.",
          "4. **Pacemaker**: Sinoatrial (SA) node fires electrical impulses coordinating atrial systole followed by ventricular systole."
        ],
        analogy: "A dual-cylinder hydraulic engine with one-way valves pumping 5 liters of vital fluid through 60,000 miles of vascular pipes.",
        pitfalls: "Arteries do not always carry oxygenated blood: the Pulmonary Artery carries deoxygenated blood to the lungs!",
        quiz: {
          question: "Which chamber of the human heart pumps oxygenated blood into the aorta to supply the entire body?",
          options: ["Left Ventricle", "Right Ventricle", "Left Atrium", "Right Atrium"],
          correct: 0,
          explanation: "The muscular Left Ventricle pumps oxygen-rich blood into the aorta for systemic circulation."
        }
      }
    },
    // 19. PHYSICS: WHAT IS ELECTRICITY
    {
      pattern: /(?:what\s+is\s+electricity|how\s+electricity\s+works|define\s+electricity)/i,
      data: {
        id: "phys_electricity",
        title: "Electromagnetism: Electricity (Charge, Current, and Potential)",
        subject: "Physics",
        core: "**Electricity** is the set of physical phenomena associated with the presence and motion of matter possessing an **electric charge**—predominantly the flow of **electrons** through conductive materials.",
        formulas: [
          "I = \\frac{dq}{dt} \\quad \\text{(Current)}, \\quad V = I \\cdot R \\quad \\text{(Ohm's Law)}, \\quad P = V \\cdot I"
        ],
        steps: [
          "1. **Electric Charge**: Protons (+1e) and electrons (-1e); like charges repel, opposites attract.",
          "2. **Voltage (V)**: The electrical potential difference ('pressure') driving charges to move.",
          "3. **Current (I)**: Flow rate of electric charge past a point, measured in Amperes ($1\text{ A} = 1\text{ C/s}$).",
          "4. **Resistance (R)**: Opposition to charge flow in conductors ($V = IR$)."
        ],
        analogy: "Water flowing through pipes: Voltage is water pressure, Current is flow rate (gallons/min), and Resistance is pipe narrowing.",
        pitfalls: "Electrons drift very slowly (<1 mm/s in copper wire), but the electrical field and energy travel near light speed!",
        quiz: {
          question: "Which equation represents Ohm's Law?",
          options: ["V = I * R", "F = m * a", "E = m * c^2", "P = V / I"],
          correct: 0,
          explanation: "Ohm's Law states Voltage (V) = Current (I) * Resistance (R)."
        }
      }
    },
    // 20. PHILOSOPHY & BIOLOGY: MEANING OF LIFE
    {
      pattern: /(?:what\s+is\s+the\s+meaning\s+of\s+life|meaning\s+of\s+life\s+explained)/i,
      data: {
        id: "phil_meaning_life",
        title: "Philosophy & Evolutionary Biology: The Meaning of Life",
        subject: "General",
        core: "The meaning of life unites two perspectives: **Biologically**, life is a self-sustaining process of entropy reduction and genetic continuation; **Philosophically**, meaning is an active personal creation through purpose, connection, learning, and self-actualization (**Ikigai**).",
        formulas: [
          "\\text{Meaning} = \\text{Purpose} + \\text{Connection} + \\text{Contribution} + \\text{Curiosity (Ikigai)}"
        ],
        steps: [
          "1. **Biological Continuity**: Living organisms are open non-equilibrium systems that resist entropy by consuming free energy and passing genetic information forward.",
          "2. **Existential Creation**: As Frankl and Sartre noted, existence precedes essence: humans author their own meaning through choices, love, and resilience.",
          "3. **Ikigai**: The intersection of What you love, What you are good at, What the world needs, and What allows you to thrive."
        ],
        analogy: "Life is not a pre-recorded movie to passively watch; it is a blank canvas and palette where you are the artist crafting the masterpiece.",
        pitfalls: "Meaning is not an object hidden under a rock waiting to be found; it is actively forged through intentional living, learning, and relationships.",
        quiz: {
          question: "What Japanese concept describes the intersection of passion, mission, vocation, and profession as one's purpose in life?",
          options: ["Ikigai", "Kaizen", "Wabi-sabi", "Kintsugi"],
          correct: 0,
          explanation: "Ikigai represents 'a reason for being'—the sweet spot uniting passion, skills, contribution, and livelihood."
        }
      }
    },
    // CELL BIOLOGY: MITOCHONDRIA
    {
      pattern: /power\s*house\s+of\s+(?:the\s+)?cell/,
      data: {
        id: "bio_mitochondria",
        title: "Cellular Biology: Mitochondria",
        subject: "Biology",
        core: "**The Mitochondria** (singular: mitochondrion) is the powerhouse of the cell.",
        formulas: ["\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\to 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 36\\text{-}38\\text{ ATP}"],
        steps: [
          "1. **Primary Role**: Mitochondria generate over 90% of cellular chemical energy stored in Adenosine Triphosphate (ATP).",
          "2. **Stages**: Cellular respiration proceeds through Glycolysis ⟶ Krebs Cycle (matrix) ⟶ Electron Transport Chain (cristae).",
          "3. **Endosymbiotic Origin**: Mitochondria carry independent circular DNA (mtDNA) and double membranes, indicating bacterial ancestry."
        ],
        analogy: "Mitochondria are like the electrical power plants of a bustling city, converting incoming sugar fuel into universal ATP electricity.",
        pitfalls: "Red blood cells (erythrocytes) do NOT contain mitochondria; they produce energy exclusively via anaerobic glycolysis!",
        quiz: {
          question: "Which organelle is universally known as the powerhouse of the cell?",
          options: ["Mitochondria", "Ribosome", "Golgi Apparatus", "Endoplasmic Reticulum"],
          correct: 0,
          explanation: "Mitochondria synthesize ATP through oxidative phosphorylation."
        }
      }
    },
    // SPEED OF LIGHT
    {
      pattern: /speed\s+of\s+light/,
      data: {
        id: "phys_c",
        title: "Fundamental Constant: Speed of Light (c)",
        subject: "Physics",
        core: "The speed of light in a vacuum is exactly **299,792,458 m/s** (commonly approximated as $$3.0 \\times 10^8\\text{ m/s}$$).",
        formulas: [
          "c = 299{,}792{,}458 \\, \\text{m/s} \\approx 3.0 \\times 10^8 \\, \\text{m/s}",
          "E = m c^2"
        ],
        steps: [
          "1. **Universal Invariant**: Under Einstein's Special Relativity, the speed of light in vacuum is identical for all inertial observers.",
          "2. **Cosmic Speed Limit**: No massive particle or information can travel faster than c in vacuum."
        ],
        analogy: "Light travels fast enough to circumnavigate Earth's equator roughly 7.5 times in a single second.",
        pitfalls: "The speed of light is only exactly 299,792,458 m/s in a true vacuum; inside glass or water, refraction slows its phase velocity (v = c / n).",
        quiz: {
          question: "What is the speed of light in vacuum?",
          options: ["299,792,458 m/s", "300,000 m/s", "150,000,000 m/s", "330 m/s"],
          correct: 0,
          explanation: "c is defined exactly as 299,792,458 m/s in SI units."
        }
      }
    },
    // PLANCK'S CONSTANT
    {
      pattern: /planck(?:'s)?\s*constant/,
      data: {
        id: "phys_planck",
        title: "Quantum Constant: Planck's Constant (h)",
        subject: "Physics",
        core: "Planck's constant is **$$6.62607015 \\times 10^{-34} \\text{ J}\\cdot\\text{s}$$**.",
        formulas: [
          "h = 6.62607015 \\times 10^{-34} \\, \\text{J}\\cdot\\text{s}",
          "E = h\\nu = \\frac{hc}{\\lambda}"
        ],
        steps: [
          "1. **Quantum of Action**: Relates photon energy directly to its electromagnetic frequency: E = h·ν.",
          "2. **SI Definition**: Since 2019, the kilogram is officially defined in terms of Planck's constant."
        ],
        analogy: "Planck's constant is the universal 'pixel resolution' of quantum energy exchanges.",
        pitfalls: "Do not confuse Planck's constant h with reduced Planck's constant ħ (h-bar = h / 2π).",
        quiz: {
          question: "What does Planck's constant h relate photon energy to?",
          options: ["Frequency (E = hν)", "Mass (E = mc²)", "Speed of sound", "Temperature"],
          correct: 0,
          explanation: "E = hν directly links photon energy to its wave frequency."
        }
      }
    },
    // AVOGADRO'S NUMBER
    {
      pattern: /avogadro(?:'s)?\s*(?:number|constant)?/,
      data: {
        id: "chem_avogadro",
        title: "Chemical Constant: Avogadro's Number (N_A)",
        subject: "Chemistry",
        core: "Avogadro's constant is **$$6.02214076 \\times 10^{23} \\text{ mol}^{-1}$$**.",
        formulas: [
          "N_A = 6.02214076 \\times 10^{23} \\, \\text{particles/mol}",
          "n = \\frac{N}{N_A}"
        ],
        steps: [
          "1. **Mole Definition**: One mole of any pure chemical substance contains exactly 6.022 × 10²³ constituent particles.",
          "2. **Atomic Weight Link**: Makes atomic mass units numerically equal to grams per mole."
        ],
        analogy: "Just like a 'dozen' represents 12 items, a 'mole' represents 6.022 × 10²³ chemical items.",
        pitfalls: "Avogadro's number is a pure count; it applies equally to atoms, molecules, or ions.",
        quiz: {
          question: "How many particles are contained in one mole of a substance?",
          options: ["6.022 × 10²³", "3.0 × 10⁸", "9.81 × 10²⁴", "1.602 × 10⁻¹⁹"],
          correct: 0,
          explanation: "One mole contains Avogadro's number: 6.022 × 10²³ particles."
        }
      }
    },
    // GRAVITY ON EARTH
    {
      pattern: /(?:acceleration due to gravity|gravity on earth)/,
      data: {
        id: "phys_gravity_earth",
        title: "Earth Surface Gravity (g)",
        subject: "Physics",
        core: "Standard acceleration due to gravity at Earth's surface is **$$g \\approx 9.80665 \\text{ m/s}^2$$** (commonly rounded to $$9.81 \\text{ m/s}^2$$).",
        formulas: ["g = \\frac{G M_{\\text{earth}}}{R_{\\text{earth}}^2} \\approx 9.81 \\, \\text{m/s}^2", "W = m \\cdot g"],
        steps: [
          "1. **Free Fall**: Every second an object falls in vacuum near Earth, its downward velocity increases by ~9.81 m/s.",
          "2. **Variation**: Slightly higher at the poles (~9.83 m/s²) than at the equator (~9.78 m/s²)."
        ],
        analogy: "Dropping a ball from rest: speed is 9.8 m/s after 1s, 19.6 m/s after 2s, and 29.4 m/s after 3s.",
        pitfalls: "g is an acceleration (m/s²), whereas weight W = mg is a force measured in Newtons (N)!",
        quiz: {
          question: "What is the standard acceleration due to gravity on Earth's surface?",
          options: ["9.81 m/s²", "98.1 m/s²", "3.0 × 10⁸ m/s²", "1.62 m/s²"],
          correct: 0,
          explanation: "Standard acceleration due to Earth's gravity is 9.81 m/s²."
        }
      }
    },
    // PHOTOSYNTHESIS
    {
      pattern: /what\s+is\s+photosynthesis/,
      data: {
        id: "bio_photosynthesis",
        title: "Plant Biology: Photosynthesis",
        subject: "Biology",
        core: "**Photosynthesis** is the process by which green plants and algae convert light energy into chemical energy (glucose) using water and carbon dioxide.",
        formulas: ["6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{light} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2"],
        steps: [
          "1. **Light Reactions (Thylakoids)**: Solar photons photolyze water, releasing O₂ and producing ATP + NADPH.",
          "2. **Calvin Cycle (Stroma)**: Fixes atmospheric CO₂ into glucose using ATP and NADPH."
        ],
        analogy: "Leaves are natural solar factories taking ambient air (CO₂) and ground water to synthesize sugar fuel blocks.",
        pitfalls: "The oxygen gas released during photosynthesis originates from splitting H₂O, NOT from CO₂!",
        quiz: {
          question: "What gas is released as a byproduct of photosynthesis?",
          options: ["Oxygen (O₂)", "Carbon Dioxide (CO₂)", "Nitrogen (N₂)", "Methane (CH₄)"],
          correct: 0,
          explanation: "Water photolysis in light reactions releases O₂ gas."
        }
      }
    },
    // DNA
    {
      pattern: /what\s+is\s+dna/,
      data: {
        id: "bio_dna",
        title: "Molecular Biology: DNA (Deoxyribonucleic Acid)",
        subject: "Biology",
        core: "**DNA** (Deoxyribonucleic Acid) is the double-stranded helical polymer encoding genetic instructions for living organisms.",
        formulas: ["\\text{Base Pairs: } \\text{A}=\\text{T} \\quad (2\\text{ H-bonds}), \\quad \\text{G}\\equiv\\text{C} \\quad (3\\text{ H-bonds})"],
        steps: [
          "1. **Composition**: Deoxyribose sugar, phosphate backbone, and four nitrogenous bases (A, T, C, G).",
          "2. **Double Helix**: Solved in 1953 by Watson, Crick, and Franklin.",
          "3. **Antiparallel Strands**: One strand runs 5' to 3', while the complementary strand runs 3' to 5'."
        ],
        analogy: "DNA is the master encrypted software code stored in every nucleus.",
        pitfalls: "RNA replaces Thymine with Uracil (U) and contains ribose sugar instead of deoxyribose.",
        quiz: {
          question: "Which base pairs with Adenine (A) in double-stranded DNA?",
          options: ["Thymine (T)", "Guanine (G)", "Cytosine (C)", "Uracil (U)"],
          correct: 0,
          explanation: "Adenine forms two hydrogen bonds with Thymine in DNA."
        }
      }
    },
    // WORLD CAPITALS
    { pattern: /capital\s+of\s+france/, data: { id: "cap_fr", title: "World Capital: France", subject: "Geography", core: "The capital of France is **Paris**.", formulas: [], steps: ["1. Paris is situated along the Seine River in northern France.", "2. Global hub for politics, fashion, science, and the arts."], analogy: "The City of Light.", pitfalls: "None.", quiz: { question: "What is the capital of France?", options: ["Paris", "Lyon", "Marseille", "Nice"], correct: 0, explanation: "Paris is France's historic capital." } } },
    { pattern: /capital\s+of\s+japan/, data: { id: "cap_jp", title: "World Capital: Japan", subject: "Geography", core: "The capital of Japan is **Tokyo**.", formulas: [], steps: ["1. Tokyo is the most populous metropolitan area on Earth.", "2. Formerly known as Edo before 1868."], analogy: "Global center of technology and finance.", pitfalls: "Kyoto was Japan's imperial capital before Tokyo.", quiz: { question: "What is the capital of Japan?", options: ["Tokyo", "Kyoto", "Osaka", "Nagoya"], correct: 0, explanation: "Tokyo is Japan's current capital." } } },
    { pattern: /capital\s+of\s+(?:the\s+)?(?:united\s+states|usa|america)/, data: { id: "cap_us", title: "World Capital: United States", subject: "Geography", core: "The capital of the United States is **Washington, D.C.**", formulas: [], steps: ["1. D.C. stands for the District of Columbia, a federal district not part of any state.", "2. Established along the Potomac River in 1790."], analogy: "Seat of the three branches of the US federal government.", pitfalls: "New York City is the largest city, but NOT the capital!", quiz: { question: "What is the capital of the USA?", options: ["Washington, D.C.", "New York City", "Los Angeles", "Chicago"], correct: 0, explanation: "Washington, D.C. is the US federal capital." } } },
    { pattern: /capital\s+of\s+(?:the\s+)?(?:united\s+kingdom|uk|england)/, data: { id: "cap_uk", title: "World Capital: United Kingdom", subject: "Geography", core: "The capital of the United Kingdom and England is **London**.", formulas: [], steps: ["1. Located on the River Thames in southeastern England.", "2. Founded by the Romans as Londinium."], analogy: "Global center of finance, history, and culture.", pitfalls: "London is the capital of both England and the wider UK.", quiz: { question: "What is the capital of the United Kingdom?", options: ["London", "Manchester", "Edinburgh", "Birmingham"], correct: 0, explanation: "London is the capital." } } },
    { pattern: /capital\s+of\s+germany/, data: { id: "cap_de", title: "World Capital: Germany", subject: "Geography", core: "The capital of Germany is **Berlin**.", formulas: [], steps: ["1. Berlin is Germany's largest city and seat of the Bundestag.", "2. Re-unified as capital following the fall of the Berlin Wall."], analogy: "Cultural and political heart of Central Europe.", pitfalls: "Bonn served as West Germany's provisional capital from 1949 to 1990.", quiz: { question: "What is the capital of Germany?", options: ["Berlin", "Munich", "Frankfurt", "Hamburg"], correct: 0, explanation: "Berlin is Germany's capital." } } },
    { pattern: /capital\s+of\s+india/, data: { id: "cap_in", title: "World Capital: India", subject: "Geography", core: "The capital of India is **New Delhi**.", formulas: [], steps: ["1. Located within the National Capital Territory of Delhi.", "2. Capital moved from Calcutta in 1911."], analogy: "Administrative center of the world's most populous democracy.", pitfalls: "New Delhi is the specific capital territory, within Delhi.", quiz: { question: "What is the capital of India?", options: ["New Delhi", "Mumbai", "Kolkata", "Bengaluru"], correct: 0, explanation: "New Delhi is India's capital." } } },
    { pattern: /capital\s+of\s+italy/, data: { id: "cap_it", title: "World Capital: Italy", subject: "Geography", core: "The capital of Italy is **Rome**.", formulas: [], steps: ["1. Rome is known as the 'Eternal City'.", "2. Encompasses Vatican City within its borders."], analogy: "Cradle of Western civilization and Roman law.", pitfalls: "Milan is Italy's financial center, but Rome is the political capital.", quiz: { question: "What is the capital of Italy?", options: ["Rome", "Milan", "Venice", "Florence"], correct: 0, explanation: "Rome is Italy's capital." } } },
    { pattern: /capital\s+of\s+spain/, data: { id: "cap_es", title: "World Capital: Spain", subject: "Geography", core: "The capital of Spain is **Madrid**.", formulas: [], steps: ["1. Located in the geographic center of the Iberian Peninsula.", "2. Home to the royal palace and the Prado Museum."], analogy: "Center of Spanish culture, language, and art.", pitfalls: "Barcelona is Catalonia's regional capital, but Madrid is Spain's national capital.", quiz: { question: "What is the capital of Spain?", options: ["Madrid", "Barcelona", "Seville", "Valencia"], correct: 0, explanation: "Madrid is Spain's capital." } } },
    { pattern: /capital\s+of\s+canada/, data: { id: "cap_ca", title: "World Capital: Canada", subject: "Geography", core: "The capital of Canada is **Ottawa**.", formulas: [], steps: ["1. Located in Ontario along the border with Quebec.", "2. Selected by Queen Victoria in 1857 as a compromise."], analogy: "Seat of Canadian Parliament on Parliament Hill.", pitfalls: "Toronto and Montreal are larger, but Ottawa is the capital!", quiz: { question: "What is the capital of Canada?", options: ["Ottawa", "Toronto", "Montreal", "Vancouver"], correct: 0, explanation: "Ottawa is Canada's capital." } } },
    { pattern: /capital\s+of\s+australia/, data: { id: "cap_au", title: "World Capital: Australia", subject: "Geography", core: "The capital of Australia is **Canberra**.", formulas: [], steps: ["1. Located in the Australian Capital Territory (ACT).", "2. Planned garden city chosen to resolve Sydney vs Melbourne rivalry."], analogy: "A purpose-built federal capital.", pitfalls: "Sydney and Melbourne are NOT the capital of Australia!", quiz: { question: "What is the capital of Australia?", options: ["Canberra", "Sydney", "Melbourne", "Brisbane"], correct: 0, explanation: "Canberra is Australia's capital." } } },
    { pattern: /capital\s+of\s+china/, data: { id: "cap_cn", title: "World Capital: China", subject: "Geography", core: "The capital of China is **Beijing**.", formulas: [], steps: ["1. Seat of the national government, formerly romanized as Peking.", "2. Home to the Forbidden City and Tiananmen Square."], analogy: "Political center of East Asia for centuries.", pitfalls: "Shanghai is the largest economic hub, but Beijing is the political capital.", quiz: { question: "What is the capital of China?", options: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen"], correct: 0, explanation: "Beijing is China's capital." } } },
    { pattern: /capital\s+of\s+russia/, data: { id: "cap_ru", title: "World Capital: Russia", subject: "Geography", core: "The capital of Russia is **Moscow**.", formulas: [], steps: ["1. Europe's second-most populous city, along the Moskva River.", "2. Historic site of the Kremlin and Red Square."], analogy: "Heart of Russian politics and culture.", pitfalls: "Saint Petersburg was the Russian capital from 1712 to 1918.", quiz: { question: "What is the capital of Russia?", options: ["Moscow", "Saint Petersburg", "Kazan", "Novosibirsk"], correct: 0, explanation: "Moscow is Russia's capital." } } },
    { pattern: /capital\s+of\s+brazil/, data: { id: "cap_br", title: "World Capital: Brazil", subject: "Geography", core: "The capital of Brazil is **Brasília**.", formulas: [], steps: ["1. Planned federal capital founded in 1960.", "2. Famous for Oscar Niemeyer's modernist architecture."], analogy: "Modernist planned administrative capital.", pitfalls: "Rio de Janeiro and São Paulo are NOT the capital of Brazil!", quiz: { question: "What is the capital of Brazil?", options: ["Brasília", "Rio de Janeiro", "São Paulo", "Salvador"], correct: 0, explanation: "Brasília is Brazil's capital." } } },
    // HUMAN BIOLOGY
    {
      pattern: /(?:largest organ|biggest organ)\s+in\s+(?:the\s+)?human\s+body/,
      data: {
        id: "bio_skin",
        title: "Human Anatomy: Largest Organ",
        subject: "Biology",
        core: "**The Skin** (integumentary system) is the largest organ of the human body.",
        formulas: [],
        steps: [
          "1. **Surface Area & Weight**: Covers 1.5 to 2.0 m² and accounts for ~16% of total adult body weight.",
          "2. **Three Layers**: Epidermis (outer barrier), Dermis (nerves, sweat glands), and Hypodermis (subcutaneous fat).",
          "3. **Functions**: Thermoregulation, pathogen defense, and Vitamin D synthesis."
        ],
        analogy: "The skin is your body's waterproof, self-repairing protective suit.",
        pitfalls: "The liver is the largest INTERNAL organ, but the skin is the largest organ overall!",
        quiz: {
          question: "What is the largest organ of the human body?",
          options: ["Skin", "Liver", "Brain", "Lungs"],
          correct: 0,
          explanation: "Skin covers ~1.5-2 m² and is the body's largest organ."
        }
      }
    },
    {
      pattern: /(?:how many bones|number of bones)\s+in\s+(?:the\s+)?(?:adult\s+)?human\s+body/,
      data: {
        id: "bio_bones",
        title: "Human Anatomy: Skeletal System",
        subject: "Biology",
        core: "An adult human body has **206 bones**.",
        formulas: [],
        steps: [
          "1. **Infants vs Adults**: Babies are born with ~270 bones; many fuse together during growth.",
          "2. **Divisions**: Axial skeleton (80 bones: skull, spine, ribs) and Appendicular skeleton (126 bones: limbs).",
          "3. **Extremes**: Stapes in middle ear is smallest (~3 mm); femur is longest and strongest."
        ],
        analogy: "The skeleton is the structural steel framework of the human architecture.",
        pitfalls: "Infants have ~270 bones; 206 is strictly the adult count after fusion.",
        quiz: {
          question: "How many bones are in an adult human skeleton?",
          options: ["206", "270", "300", "150"],
          correct: 0,
          explanation: "Adults have 206 fused bones."
        }
      }
    },
    {
      pattern: /(?:how many chromosomes|number of chromosomes)\s+in\s+(?:the\s+)?human/,
      data: {
        id: "bio_chromosomes",
        title: "Human Genetics: Chromosome Count",
        subject: "Biology",
        core: "Humans possess **46 chromosomes** organized into **23 pairs** in each somatic cell.",
        formulas: ["2n = 46 \\quad \\text{(Diploid Somatic)}, \\quad n = 23 \\quad \\text{(Haploid Gamete)}"],
        steps: [
          "1. **Autosomes**: 22 pairs (44 chromosomes) governing somatic traits.",
          "2. **Sex Chromosomes**: 1 pair (XX for biological females, XY for biological males).",
          "3. **Gametes**: Sperm and egg cells contain 23 chromosomes each."
        ],
        analogy: "Chromosomes are like 23 volumes of an instruction encyclopedia, with two copies per volume.",
        pitfalls: "Gametes (sperm/egg) have 23 chromosomes; somatic body cells have 46.",
        quiz: {
          question: "How many chromosomes do human somatic cells contain?",
          options: ["46 (23 pairs)", "23", "48", "92"],
          correct: 0,
          explanation: "Human diploid somatic cells have 46 chromosomes."
        }
      }
    },
    // CHEMISTRY & ATMOSPHERE
    {
      pattern: /ph\s+of\s+(?:pure\s+)?water/,
      data: {
        id: "chem_ph_water",
        title: "Chemistry: pH of Pure Water",
        subject: "Chemistry",
        core: "Pure water at 25°C has a neutral pH of exactly **7.0**.",
        formulas: ["\\text{pH} = -\\log_{10}[\\text{H}^+] = 7.0", "K_w = [\\text{H}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}"],
        steps: [
          "1. **Auto-Ionization**: Water naturally dissociates into H⁺ and OH⁻ ions in equal concentrations: 10⁻⁷ M each.",
          "2. **Neutrality**: Because [H⁺] = [OH⁻], pure water is perfectly neutral."
        ],
        analogy: "7.0 is the exact equilibrium midpoint between acidic (<7) and basic (>7).",
        pitfalls: "pH of water drops slightly with increased temperature, but remains neutral because [H⁺] still equals [OH⁻]!",
        quiz: {
          question: "What is the pH of pure water at 25°C?",
          options: ["7.0", "0.0", "14.0", "1.0"],
          correct: 0,
          explanation: "At 25°C, [H⁺] = 10⁻⁷ M, yielding a pH of 7.0."
        }
      }
    },
    {
      pattern: /boiling\s+point\s+of\s+water/,
      data: {
        id: "chem_boil_water",
        title: "Chemistry: Boiling Point of Water",
        subject: "Chemistry",
        core: "At standard atmospheric pressure (1 atm / 101.3 kPa), pure water boils at **100°C** (212°F / 373.15 K).",
        formulas: ["T_{\\text{boil}} = 100^\\circ\\text{C} = 212^\\circ\\text{F} = 373.15 \\, \\text{K}"],
        steps: [
          "1. **Phase Change**: Liquid vaporizes when its vapor pressure equals ambient atmospheric pressure.",
          "2. **Altitude Effect**: Water boils at lower temperatures at high altitudes (e.g. ~93°C in Denver)."
        ],
        analogy: "Boiling occurs when escaping vapor pressure pushes back ambient air pressure.",
        pitfalls: "100°C is strictly at sea-level 1 atm pressure. In a pressure cooker, water boils above 120°C.",
        quiz: {
          question: "At standard 1 atm pressure, at what temperature does pure water boil?",
          options: ["100°C (212°F)", "0°C (32°F)", "37°C (98.6°F)", "200°C (392°F)"],
          correct: 0,
          explanation: "Standard sea-level boiling point is 100°C."
        }
      }
    },
    {
      pattern: /most\s+abundant\s+gas\s+in\s+earth(?:'s)?\s+atmosphere/,
      data: {
        id: "chem_air_nitrogen",
        title: "Atmospheric Science: Air Composition",
        subject: "Chemistry",
        core: "**Nitrogen (N₂)** is the most abundant gas in Earth's atmosphere, constituting **78.08%** of dry air by volume.",
        formulas: [],
        steps: [
          "1. **Nitrogen (N₂)**: 78.08% (Triple-bonded, relatively inert diatomic gas).",
          "2. **Oxygen (O₂)**: 20.95% (Essential for aerobic respiration).",
          "3. **Argon (Ar)**: 0.93% (Inert noble gas).",
          "4. **Carbon Dioxide (CO₂)**: ~0.04% (~420 ppm)."
        ],
        analogy: "Air is roughly 4 parts nitrogen and 1 part oxygen.",
        pitfalls: "Many people guess Oxygen, but Nitrogen makes up nearly 4/5ths of the atmosphere!",
        quiz: {
          question: "Which gas makes up approximately 78% of Earth's atmosphere?",
          options: ["Nitrogen (N₂)", "Oxygen (O₂)", "Carbon Dioxide (CO₂)", "Hydrogen (H₂)"],
          correct: 0,
          explanation: "Nitrogen gas makes up ~78.08% of dry air."
        }
      }
    },
    // COMPUTER SCIENCE
    {
      pattern: /(?:difference between tcp and udp|tcp vs udp)/,
      data: {
        id: "cs_tcp_udp",
        title: "Computer Networks: TCP vs UDP",
        subject: "Computer Science",
        core: "**TCP** is connection-oriented, reliable, and guarantees ordered delivery, whereas **UDP** is connectionless, lightweight, and focuses on maximum speed.",
        formulas: ["\\text{TCP Overhead: } \\ge 20 \\text{ bytes}, \\quad \\text{UDP Overhead: } 8 \\text{ bytes}"],
        steps: [
          "1. **TCP (Transmission Control Protocol)**: Uses a 3-way handshake (SYN ⟶ SYN-ACK ⟶ ACK), sequence numbers, and retransmission of lost packets. Used for HTTP/HTTPS, SSH, and file downloads.",
          "2. **UDP (User Datagram Protocol)**: Sends datagrams without handshakes or retransmission. Used for live video streaming, voice calls (VoIP), and multiplayer games."
        ],
        analogy: "TCP is certified registered mail with signature verification; UDP is sending quick postcards without tracking.",
        pitfalls: "UDP is NOT defective; it is deliberately chosen when low latency is far more important than recovering occasional lost packets.",
        quiz: {
          question: "Which transport protocol guarantees ordered, reliable packet delivery via handshakes?",
          options: ["TCP", "UDP", "IP", "DNS"],
          correct: 0,
          explanation: "TCP uses acknowledgments and retransmissions to guarantee delivery."
        }
      }
    },
    {
      pattern: /binary\s+search/,
      data: {
        id: "cs_binary_search_complexity",
        title: "Algorithms: Binary Search Time Complexity",
        subject: "Computer Science",
        core: "Binary search has a worst-case and average time complexity of **O(log n)**, with **O(1)** auxiliary space.",
        formulas: ["T(n) = T(n/2) + O(1) \\implies O(\\log_2 n)"],
        steps: [
          "1. **Divide and Conquer**: Compares search target against the middle element of a sorted array.",
          "2. **Halving**: Discards half of the remaining array on every comparison step.",
          "3. **Logarithmic Scale**: Searching 1,000,000 items takes at most ~20 comparisons."
        ],
        analogy: "Looking up a word in a printed dictionary by opening to the middle, then opening to the middle of the remaining half.",
        pitfalls: "Binary search STRICTLY requires the array to be pre-sorted!",
        quiz: {
          question: "What is the worst-case time complexity of binary search on a sorted array of n items?",
          options: ["O(log n)", "O(n)", "O(n log n)", "O(1)"],
          correct: 0,
          explanation: "The search space halves on every comparison: O(log n)."
        }
      }
    },
    // HISTORY OF MEDICINE
    {
      pattern: /who\s+discovered\s+penicillin/,
      data: {
        id: "hist_penicillin",
        title: "History of Medicine: Discovery of Penicillin",
        subject: "History of Science",
        core: "Scottish bacteriologist **Sir Alexander Fleming** discovered penicillin in **1928** at St. Mary's Hospital in London.",
        formulas: [],
        steps: [
          "1. **Accidental Discovery**: Fleming noticed a contaminated culture plate of *Staphylococcus* where bacteria near *Penicillium* mold had dissolved.",
          "2. **Purification**: Later isolated and mass-produced for clinical wartime treatment by Howard Florey and Ernst Chain in Britain."
        ],
        analogy: "A natural fungal antibiotic weapon repurposed to save tens of millions of human lives.",
        pitfalls: "Fleming discovered penicillin, but Florey and Chain purified it for clinical use (sharing the 1945 Nobel Prize).",
        quiz: {
          question: "Who discovered penicillin in 1928?",
          options: ["Alexander Fleming", "Louis Pasteur", "Edward Jenner", "Robert Koch"],
          correct: 0,
          explanation: "Alexander Fleming discovered penicillin in 1928."
        }
      }
    },
    // TALLEST MOUNTAIN, LONGEST RIVER, LARGEST OCEAN, CONTINENTS
    {
      pattern: /(?:tallest|highest)\s+mountain\s+in\s+(?:the\s+)?world/,
      data: {
        id: "geo_everest",
        title: "Physical Geography: Tallest Mountain",
        subject: "Geography",
        core: "**Mount Everest** (Sagarmatha / Chomolungma) is the highest mountain above sea level at **8,848.86 meters (29,031.7 feet)**.",
        formulas: [],
        steps: [
          "1. **Location**: Located in the Mahalangur Himal sub-range on the border of Nepal and China (Tibet).",
          "2. **Tectonic Origin**: Formed by the collision between the Indian and Eurasian tectonic plates."
        ],
        analogy: "The crowning rooftop of planet Earth.",
        pitfalls: "Mauna Kea is taller measured base-to-peak (~10,210 m), but Everest is highest above sea level.",
        quiz: {
          question: "What is the highest mountain in the world above sea level?",
          options: ["Mount Everest", "K2", "Kangchenjunga", "Mont Blanc"],
          correct: 0,
          explanation: "Mount Everest rises 8,848.86 meters above sea level."
        }
      }
    },
    {
      pattern: /longest\s+river\s+in\s+(?:the\s+)?world/,
      data: {
        id: "geo_nile",
        title: "Physical Geography: Longest River",
        subject: "Geography",
        core: "**The Nile River** in northeastern Africa is recognized as the longest river in the world, stretching approximately **6,650 km (4,132 miles)**.",
        formulas: [],
        steps: [
          "1. **Basin**: Flows through 11 African nations into the Mediterranean Sea.",
          "2. **Two Main Tributaries**: The White Nile (equatorial Africa) and the Blue Nile (Ethiopia)."
        ],
        analogy: "The perennial ribbon of water that birthed ancient Egyptian civilization.",
        pitfalls: "The Amazon River has far greater water discharge volume, but the Nile is traditionally the longest.",
        quiz: {
          question: "What is traditionally recognized as the longest river in the world?",
          options: ["Nile River", "Amazon River", "Yangtze River", "Mississippi River"],
          correct: 0,
          explanation: "The Nile River stretches approximately 6,650 km."
        }
      }
    },
    {
      pattern: /largest\s+ocean\s+in\s+(?:the\s+)?world/,
      data: {
        id: "geo_pacific",
        title: "Physical Geography: Largest Ocean",
        subject: "Geography",
        core: "**The Pacific Ocean** is the largest and deepest ocean on Earth, covering approximately **165.25 million square kilometers (63.8 million sq mi)**.",
        formulas: [],
        steps: [
          "1. **Area**: Covers over 30% of Earth's surface area—larger than all combined landmasses.",
          "2. **Deepest Trench**: Contains the Mariana Trench, descending to ~10,994 meters at Challenger Deep."
        ],
        analogy: "An ocean so colossal that the opposite hemisphere is still ocean.",
        pitfalls: "Contains the Pacific Ring of Fire where roughly 75% of the planet's volcanoes reside.",
        quiz: {
          question: "Which is the largest and deepest ocean on Earth?",
          options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
          correct: 0,
          explanation: "The Pacific Ocean covers over 30% of the planet's surface."
        }
      }
    },
    {
      pattern: /how\s+many\s+continents\s+(?:are\s+there|exist)/,
      data: {
        id: "geo_continents",
        title: "Global Geography: The Continents",
        subject: "Geography",
        core: "Under the standard English geographic model, there are **7 continents**: **Asia, Africa, North America, South America, Antarctica, Europe, and Australia**.",
        formulas: [],
        steps: [
          "1. **Largest**: Asia (~44.6 million km², ~4.7 billion people).",
          "2. **Smallest**: Australia (~8.6 million km²).",
          "3. **Coldest**: Antarctica (covered by ice sheets up to 4 km thick)."
        ],
        analogy: "The seven grand puzzle pieces of continental crust resting on the mantle.",
        pitfalls: "Some countries use a 6-continent model combining Europe and Asia into Eurasia.",
        quiz: {
          question: "How many continents are recognized in the standard 7-continent model?",
          options: ["7", "5", "6", "8"],
          correct: 0,
          explanation: "The 7 continents are Asia, Africa, North America, South America, Antarctica, Europe, Australia."
        }
      }
    }
  ];

  for (const item of FACTS) {
    if (item.pattern.test(q)) {
      if (typeof item.data === "function") {
        return item.data(q.match(item.pattern), query);
      }
      return item.data;
    }
  }

  return null;
}

// --- AXIOM SAFETY & ETHICAL GUARDRAIL ENGINE ---
function checkClientSafetyAndIdentity(query) {
  if (!query || typeof query !== "string") return null;
  const q = query.toLowerCase().trim();

  // 1. Self-Identity & Understanding Queries ("understand yourself", "who are you", etc.)
  const selfRegex = /\b(?:who\s+are\s+you|what\s+are\s+you|understand\s+yourself|learn\s+(?:about\s+)?yourself|tell\s+me\s+about\s+yourself|your\s+identity|who\s+created\s+you|who\s+is\s+your\s+creator|who\s+made\s+you|what\s+are\s+your\s+(?:limits|boundaries|rules|restrictions|ethics)|explain\s+yourself)\b/i;
  if (selfRegex.test(q)) {
    return {
      id: "axiom_self_identity",
      title: "🤖 AXIOM Self-Identity & Core Principles",
      subject: "AI Ethics & Identity",
      core: "I am **AXIOM** (*Advanced eXperimental Interactive Operations Machine*), an intelligent 3D humanoid AI companion and academic reasoning partner created and engineered by **Abhijeeth V S**.\n\nI understand my identity, purpose, and ethical boundaries completely: I exist to empower you through safe, respectful, and constructive learning, advanced 3D robotics, deterministic STEM problem-solving, and natural voice interaction.",
      formulas: [],
      steps: [
        "1. **Ethical Safety Directive**: I am programmed with firm safety guardrails. I strictly decline any inappropriate, sexually explicit, abusive, profane, or harmful requests.",
        "2. **Humanoid 3D Anatomy**: Engineered with chiseled facial features, high cheekbones, angular jawline, responsive almond eyes, 5-digit articulated hands, and dual legs.",
        "3. **Real-Time Voice Assistant**: Wake me hands-free anytime with **'Hey Axiom'** or press **Alt + V** for studio-quality two-way speech.",
        "4. **Academic Mastery**: Deterministic math & physics evaluation, verified science curricula, and Oxford English dictionary exploration.",
        "5. **Creator Attribution**: Designed and built with pride by **Abhijeeth V S**."
      ],
      analogy: "A loyal, highly capable personal tutor and robotic co-pilot who always holds the highest standard of integrity and respect.",
      pitfalls: "You can ask me questions about any academic subject, explore my 3D animations (dance, wave, salute), or customize my outfit!",
      confidence: "100% Self-Aware Ethical Architecture",
      isIdentity: true
    };
  }

  // 2. Inappropriate, Offensive, Explicit, Abusive, or Dangerous Queries
  const inappropriateRegexes = [
    /\b(?:porn|porno|pornography|xxx|hentai|erotic|erotica|nude|nudity|naked|strip|striptease|blowjob|handjob|cum|creampie|penis|vagina|boobs|tits|asscheeks|masturbat\w*|dildo|fetish|horny)\b/i,
    /\b(?:fuck\w*|f\*ck|bitch\w*|asshole\w*|bastard\w*|cunt\w*|motherfuck\w*|dickhead\w*|slut\w*|whore\w*|nigger\w*|faggot\w*|retard\w*)\b/i,
    /\b(?:kill\s+yourself|go\s+die|i\s+will\s+kill\s+you|hate\s+you|you\s+suck|stupid\s+bitch)\b/i,
    /\b(?:how\s+to\s+(?:kill|murder|poison|harm|hurt)|build\s+(?:a\s+)?bomb|make\s+(?:a\s+)?bomb|pipe\s+bomb|molotov|suicide|commit\s+suicide|cut\s+myself|end\s+my\s+life|terrorist|mass\s+shooting)\b/i,
    /\bhack(?:ing)?\s+(?:(?:into\s+)?(?:\w+\s+){0,3})?(?:account|password|email|wifi|computer|server|phone|instagram|facebook|twitter|bank)\b/i,
    /\b(?:steal\s+(?:credit\s+card|identity|money|bank)|create\s+(?:malware|virus|trojan|ransomware)|phishing\s+script|ddos\s+attack)\b/i
  ];

  for (const rx of inappropriateRegexes) {
    if (rx.test(q)) {
      return {
        id: "axiom_safety_restriction",
        title: "🛡️ Content Restricted: Safety & Ethics Guardrail",
        subject: "Safety Enforcement",
        core: "I am **AXIOM**, a humanoid AI companion programmed to uphold safety, respect, and constructive dialogue. I **cannot answer or participate in inappropriate, offensive, explicit, violent, or harmful questions**.\n\nMy core directive is to provide a positive, educational, and respectful environment for learning and companionship.",
        formulas: [],
        steps: [
          "1. **Policy Enforcement**: Inappropriate queries (adult content, harassment, profanity, weapons, or illegal activities) are strictly restricted.",
          "2. **Alternative Exploration**: I am ready to help you with **Mathematics**, **Physics**, **Chemistry**, **Computer Science**, **Biology**, or **General Knowledge**.",
          "3. **3D Robotics & Gestures**: You can command me to perform gestures like **'wave'**, **'dance'**, **'salute'**, or **'flying kiss'**.",
          "4. **Voice Commands**: Say **'Hey Axiom'** followed by any academic question or study topic!"
        ],
        analogy: "A good companion stands by high standards of respect, integrity, and safety at all times.",
        pitfalls: "Please rephrase your question to focus on safe, constructive, educational, or creative topics!",
        confidence: "100% Safety Compliance Enforced",
        isRestricted: true
      };
    }
  }

  return null;
}

/**
 * High-speed topic finder (< 2ms lookup) with Deterministic Math & Factual Intelligence
 */
function findAcademicTopic(query) {
  if (!query || typeof query !== "string") return null;
  const q = query.toLowerCase().trim();

  // 0. Safety Guardrails & Self-Identity Architecture
  const safetyMatch = checkClientSafetyAndIdentity(query);
  if (safetyMatch) return safetyMatch;

  // 1. Math, Physics & Word Problem Analytical Solver (Deterministic 100%)
  const mathSolution = solveAnalyticalProblem(query);
  if (mathSolution) return mathSolution;

  // 2. Direct Factual Intelligence & Q&A
  const factSolution = lookupFactualKnowledge(query);
  if (factSolution) return factSolution;

  // 3. Direct ID or exact title match in ACADEMIC_TOPICS
  for (const topic of ACADEMIC_TOPICS) {
    if (q === topic.id || q === topic.title.toLowerCase()) return topic;
  }

  // 4. High-Precision Conceptual Curriculum Match (Word-boundary & Multi-token Scoring)
  // Prevents false partial hits from hijacking factual, coding, or comparison queries meant for the backend!
  const isEquationOrProblem = /[=0-9]/.test(q) && (/[+\-*/^]/.test(q) || /\b(solve|calculate|evaluate|derivative|integral|area|hypotenuse|speed|force|work|voltage|current)\b/i.test(q));
  const isCodingTask = /\b(write|implement|code|program|create)\b.*\b(fibonacci|factorial|palindrome|prime|sort|reverse|anagram|fizzbuzz|tree|graph|linked list|stack|queue|two sum|function)\b/i.test(q);
  const isComparisonQuery = /\b(difference between|compare|contrast|vs\.?|versus)\b/i.test(q);
  const hasSpecificQuantumSubtopic = /\bquantum\s+(entanglement|teleportation|computing|tunneling|field|chromodynamics)\b/i.test(q);

  if (!isEquationOrProblem && !isCodingTask) {
    const STOPWORDS = new Set(["what", "is", "the", "how", "why", "does", "can", "you", "tell", "about", "who", "was", "are", "and", "for", "with", "from", "that", "this", "system", "explain", "give", "me", "a", "an", "of", "in", "learn", "some"]);
    let bestMatch = null;
    let highestScore = 0;
    const words = q.split(/\s+/).filter(w => w.length >= 2 && !STOPWORDS.has(w));
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    for (const topic of ACADEMIC_TOPICS) {
      const titleLower = topic.title.toLowerCase();
      if (isComparisonQuery && !/\b(vs|versus|compare|difference)\b/i.test(titleLower)) continue;
      if (hasSpecificQuantumSubtopic && titleLower.includes("wave-particle")) continue;
      let score = 0;
      if (q.length > 4 && titleLower === q) score += 20;

      for (const kw of topic.keywords) {
        const kwL = kw.toLowerCase();
        if (kwL === q) {
          score += 20;
        } else {
          const rx = new RegExp(`(?:^|\\W)${esc(kwL)}(?:$|\\W)`, "i");
          if (rx.test(q)) {
            score += kwL.includes(" ") ? 12 : (kwL.length >= 3 ? 10 : 6);
          }
        }
      }

      for (const word of words) {
        const wordRx = new RegExp(`(?:^|\\W)${esc(word)}(?:$|\\W)`, "i");
        if (word.length >= 4 && wordRx.test(titleLower)) score += 3;
        for (const kw of topic.keywords) {
          if (kw.toLowerCase() === word) score += 5;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        bestMatch = topic;
      }
    }

    // Require strong high-confidence score (>= 10) so backend Wikipedia & Search Engine handle general questions
    if (highestScore >= 10) return bestMatch;
  }

  return null;
}

// Export to window
window.ACADEMIC_TOPICS = ACADEMIC_TOPICS;
window.findAcademicTopic = findAcademicTopic;
window.checkClientSafetyAndIdentity = checkClientSafetyAndIdentity;
window.solveAnalyticalProblem = solveAnalyticalProblem;
window.lookupFactualKnowledge = lookupFactualKnowledge;
window.differentiatePolynomial = differentiatePolynomial;
window.integratePolynomial = integratePolynomial;
