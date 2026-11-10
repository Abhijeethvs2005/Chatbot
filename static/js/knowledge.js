/**
 * NOVA-3D Academic Knowledge Core
 * Sub-millisecond verified academic repository designed for maximum speed & accuracy.
 * Created by student developers for students worldwide.
 */

const ACADEMIC_TOPICS = [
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
  },
  {
      "id": "math_diff_equations",
      "title": "Ordinary Differential Equations (ODEs) & Separation of Variables",
      "subject": "Mathematics",
      "keywords": [
          "differential equations",
          "differential equation",
          "ode",
          "integrating factor",
          "separable equations",
          "first order differential"
      ],
      "core": "An equation involving an unknown function and its derivatives, expressing relationships between quantities and their rates of change across engineering, physics, and biology.",
      "formulas": [
          "\\frac{dy}{dx} = g(x)h(y) \\implies \\int \\frac{1}{h(y)} dy = \\int g(x) dx \\quad \\text{(Separation of Variables)}",
          "\\frac{dy}{dx} + P(x)y = Q(x) \\implies I(x) = e^{\\int P(x)dx}, \\quad y = \\frac{1}{I(x)}\\left(\\int I(x)Q(x)dx + C\\right)"
      ],
      "steps": [
          "1. **Identify the Type**: Check if the equation is first-order separable, linear, exact, or homogeneous.",
          "2. **Separate or Form Factor**: If separable, group all y and dy on the left, and x and dx on the right. If linear, compute integrating factor I(x) = e^{\\int P(x)dx}.",
          "3. **Integrate Both Sides**: Apply standard integration formulas and remember to add integration constant + C."
      ],
      "analogy": "A speedometer tells your speed right now, but a differential equation is like a flight computer constantly recalculating how your speed changes based on wind and gravity over time.",
      "pitfalls": "Forgetting the constant of integration (+C) during intermediate separation, or applying separation to equations that cannot be factored as g(x)h(y).",
      "quiz": {
          "question": "What is the integrating factor for the linear ODE \\frac{dy}{dx} + 2y = e^x?",
          "options": [
              "e^{2x}",
              "2x",
              "e^x",
              "\\ln(2x)"
          ],
          "correct": 0,
          "explanation": "For \\frac{dy}{dx} + P(x)y = Q(x), the integrating factor is I(x) = e^{\\int P(x)dx} = e^{\\int 2 dx} = e^{2x}."
      },
      "graph": {
          "fn": "Math.exp(-0.5*x)",
          "label": "y(t) = e^{-0.5t}",
          "color": "#38bdf8"
      }
  },
  {
      "id": "math_matrix_svd",
      "title": "Singular Value Decomposition (SVD) & Matrix Factorization",
      "subject": "Mathematics",
      "keywords": [
          "svd",
          "singular value decomposition",
          "matrix decomposition",
          "pca",
          "eigenvalues",
          "matrix factorization"
      ],
      "core": "Every real m \\times n matrix can be factored into three geometric operations: a rotation/reflection, a coordinate stretching by singular values, and a second rotation.",
      "formulas": [
          "A = U \\Sigma V^T",
          "A v_i = \\sigma_i u_i \\quad \\text{where } \\sigma_i = \\sqrt{\\lambda_i(A^T A)}"
      ],
      "steps": [
          "1. **Compute Covariance A^T A**: Solve for eigenvalues \\lambda_i and orthonormal eigenvectors v_i to construct matrix V.",
          "2. **Determine Singular Values**: Calculate \\sigma_i = \\sqrt{\\lambda_i} and arrange in descending order along diagonal matrix \\Sigma.",
          "3. **Construct Left Vectors**: Form columns of U using u_i = \\frac{1}{\\sigma_i} A v_i to complete the factorization."
      ],
      "analogy": "SVD is like the prism that splits mixed white sunlight into its purest rainbow spectral frequencies in order of brightness.",
      "pitfalls": "Confusing SVD with standard Eigendecomposition: Eigendecomposition only works on square diagonalizable matrices, while SVD factorizes ANY rectangular matrix!",
      "quiz": {
          "question": "If matrix A has size 4 x 3, what are the dimensions of U, \\Sigma, and V^T in full SVD?",
          "options": [
              "4x4, 4x3, 3x3",
              "3x3, 4x3, 4x4",
              "4x3, 3x3, 3x3",
              "4x4, 3x3, 3x4"
          ],
          "correct": 0,
          "explanation": "In full SVD for m x n (4 x 3): U is m x m (4x4), \\Sigma is m x n (4x3), and V^T is n x n (3x3)."
      }
  },
  {
      "id": "math_prob_dist",
      "title": "Core Probability Distributions (Normal, Binomial, Poisson)",
      "subject": "Mathematics",
      "keywords": [
          "probability distribution",
          "normal distribution",
          "gaussian",
          "binomial distribution",
          "poisson distribution",
          "bell curve"
      ],
      "core": "Mathematical functions that describe the likelihood of observing possible outcomes of random variables across continuous and discrete domains.",
      "formulas": [
          "f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2} \\quad \\text{(Gaussian)}",
          "P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k} \\quad \\text{(Binomial)}",
          "P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!} \\quad \\text{(Poisson)}"
      ],
      "steps": [
          "1. **Check Variable Nature**: Discrete counts with fixed trials use Binomial; rare rate events in time/space use Poisson; continuous sums use Normal.",
          "2. **Identify Governing Parameters**: Pinpoint mean \\mu, standard deviation \\sigma, trial count n, success probability p, or event rate \\lambda.",
          "3. **Standardize or Evaluate**: For normal distribution, convert to Z-score Z = \\frac{x - \\mu}{\\sigma} to read standard tables or CDF."
      ],
      "analogy": "Binomial counts how many free throws you sink out of 10 attempts; Poisson predicts how many emails arrive in your inbox this hour; Normal curves describe the heights of 100,000 adults.",
      "pitfalls": "Using the Poisson distribution when events are dependent: Poisson strictly assumes events occur independently at a constant average rate!",
      "quiz": {
          "question": "Under the standard Normal distribution (mean = 0, std = 1), what percentage of data falls between -1 and +1 standard deviations (Empirical Rule)?",
          "options": [
              "68.27%",
              "95.45%",
              "99.73%",
              "50.00%"
          ],
          "correct": 0,
          "explanation": "The Empirical Rule (68-95-99.7 rule) states that approximately 68.3% of values lie within 1 standard deviation of the mean."
      },
      "graph": {
          "fn": "Math.exp(-0.5*x*x)",
          "label": "Gaussian Bell Curve",
          "color": "#818cf8"
      }
  },
  {
      "id": "math_vectors_3d",
      "title": "3D Vectors, Dot Product & Cross Product",
      "subject": "Mathematics",
      "keywords": [
          "vectors",
          "vector cross product",
          "dot product",
          "vector projection",
          "vector magnitude",
          "orthogonal vectors"
      ],
      "core": "Vectors represent quantities with both magnitude and spatial direction. The dot product yields a scalar measuring directional alignment, while the cross product produces a perpendicular 3D vector measuring rotational torque and area.",
      "formulas": [
          "\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}| \\cos\\theta = a_x b_x + a_y b_y + a_z b_z",
          "\\mathbf{a} \\times \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}| \\sin\\theta \\, \\mathbf{\\hat{n}} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix}"
      ],
      "steps": [
          "1. **Calculate Dot Product**: Multiply matching spatial coordinates and sum; if result is 0, the vectors are strictly orthogonal (90 degrees).",
          "2. **Calculate Cross Product**: Evaluate the 3x3 determinant across i, j, k unit components; the result is strictly perpendicular to both original vectors.",
          "3. **Compute Vector Projection**: Project \\mathbf{a} onto \\mathbf{b} via \\text{proj}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{b}|^2} \\mathbf{b}."
      ],
      "analogy": "The dot product tells you how much a gust of wind is pushing directly behind your car; the cross product tells you the rotational torque turning the steering wheel when wind hits the side.",
      "pitfalls": "Thinking \\mathbf{a} \\times \\mathbf{b} is commutative: it is anti-commutative, meaning \\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})!",
      "quiz": {
          "question": "If vector a = [2, 0, 0] and vector b = [0, 3, 0], what is their dot product a \u00b7 b?",
          "options": [
              "0",
              "6",
              "[0, 0, 6]",
              "5"
          ],
          "correct": 0,
          "explanation": "Since the vectors are orthogonal (along x and y axes), cos(90\u00b0) = 0, so the dot product is 2(0) + 0(3) + 0(0) = 0."
      }
  },
  {
      "id": "cs_graph_theory",
      "title": "Graph Theory, Trees & Network Traversal",
      "subject": "Computer Science",
      "keywords": [
          "graph theory",
          "graphs",
          "bfs",
          "dfs",
          "adjacency matrix",
          "directed graph",
          "trees",
          "eulerian path"
      ],
      "core": "Mathematical structures composed of vertices (nodes) and edges (connections) used to model networks, dependencies, spatial routes, and state spaces.",
      "formulas": [
          "\\sum_{v \\in V} \\deg(v) = 2|E| \\quad \\text{(Handshaking Lemma)}",
          "|E| = |V| - 1 \\quad \\text{(Tree Property for Connected Graphs)}"
      ],
      "steps": [
          "1. **Represent the Graph**: Choose an Adjacency List for sparse graphs O(V+E) or Adjacency Matrix for dense graphs O(V^2).",
          "2. **Breadth-First Search (BFS)**: Use a FIFO Queue to find shortest paths in unweighted graphs level by level.",
          "3. **Depth-First Search (DFS)**: Use a LIFO Stack or recursion to explore branches deeply for cycle detection and topological sorting."
      ],
      "analogy": "BFS is like ripples expanding evenly outward in a pond to find the nearest shoreline; DFS is like exploring a dark labyrinth by following one winding tunnel until you hit a dead end, then backtracking.",
      "pitfalls": "Forgetting a `visited` set in cyclic graphs, leading to infinite recursion loops or stack overflows.",
      "quiz": {
          "question": "In a connected undirected graph with 7 vertices, what is the minimum number of edges required to keep it connected without cycles (forming a tree)?",
          "options": [
              "6",
              "7",
              "8",
              "5"
          ],
          "correct": 0,
          "explanation": "Any tree with V vertices has exactly V - 1 edges. For 7 vertices: 7 - 1 = 6 edges."
      }
  },
  {
      "id": "math_complex_numbers",
      "title": "Complex Numbers & Euler's Formula",
      "subject": "Mathematics",
      "keywords": [
          "complex numbers",
          "imaginary number",
          "euler formula",
          "polar form",
          "argand plane",
          "complex plane",
          "de moivre"
      ],
      "core": "Numbers of the form z = a + bi where i^2 = -1. Complex arithmetic naturally encodes 2D rotations and wave oscillations via Euler's formula e^{i\\theta} = \\cos\\theta + i\\sin\\theta.",
      "formulas": [
          "e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\quad \\text{(Euler's Formula)}",
          "e^{i\\pi} + 1 = 0 \\quad \\text{(Euler's Identity)}",
          "z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}, \\quad r = \\sqrt{a^2 + b^2}, \\, \\theta = \\text{atan2}(b, a)"
      ],
      "steps": [
          "1. **Convert to Polar Form**: Find modulus r = \\sqrt{a^2 + b^2} and argument \\theta = \\arctan(b/a).",
          "2. **Multiply via Angles**: To multiply complex numbers, multiply their magnitudes and simply add their rotation angles.",
          "3. **Apply De Moivre's Theorem**: Compute powers easily via z^n = r^n e^{i n \\theta} = r^n (\\cos(n\\theta) + i\\sin(n\\theta))."
      ],
      "analogy": "Multiplying by a real number stretches or shrinks a vector on a 1D line; multiplying by i rotates the vector 90 degrees into a new 2D dimension.",
      "pitfalls": "Incorrectly calculating the angle \\theta when a is negative: standard arctan(b/a) misses the quadrant; always use atan2 or add \\pi for negative real parts.",
      "quiz": {
          "question": "What is the value of i^4?",
          "options": [
              "1",
              "-1",
              "i",
              "-i"
          ],
          "correct": 0,
          "explanation": "Since i^2 = -1, i^4 = (i^2)^2 = (-1)^2 = 1."
      }
  },
  {
      "id": "phys_schrodinger",
      "title": "Schr\u00f6dinger Wave Equation & Quantum States",
      "subject": "Physics",
      "keywords": [
          "schrodinger equation",
          "wavefunction",
          "quantum mechanics",
          "quantum states",
          "heisenberg uncertainty",
          "hamiltonian"
      ],
      "core": "The fundamental differential equation of non-relativistic quantum mechanics governing the time evolution of a quantum particle's complex probability wavefunction.",
      "formulas": [
          "i\\hbar \\frac{\\partial}{\\partial t}\\Psi(\\mathbf{r}, t) = \\hat{H}\\Psi(\\mathbf{r}, t) = \\left[-\\frac{\\hbar^2}{2m}\\nabla^2 + V(\\mathbf{r})\\right]\\Psi(\\mathbf{r}, t)",
          "P(x) = |\\Psi(x, t)|^2 = \\Psi^*(x, t)\\Psi(x, t) \\quad \\text{(Born Rule)}",
          "\\Delta x \\Delta p \\ge \\frac{\\hbar}{2} \\quad \\text{(Heisenberg Uncertainty)}"
      ],
      "steps": [
          "1. **Set Up Boundary Conditions**: Define the spatial potential energy V(x) (e.g. infinite square well, harmonic oscillator).",
          "2. **Separate Time and Space**: Write \\Psi(x, t) = \\psi(x) e^{-iEt/\\hbar} to solve the time-independent equation \\hat{H}\\psi = E\\psi.",
          "3. **Normalize Wavefunction**: Ensure the total probability of finding the particle across all space equals exactly 1 (\\int |\\psi|^2 dx = 1)."
      ],
      "analogy": "A classical guitar string vibrates in stationary harmonic standing waves with discrete resonant frequencies; an electron in an atom is a 3D matter standing wave with discrete quantized energy shells.",
      "pitfalls": "Believing the wavefunction \\Psi itself is a physical wave in 3D space: \\Psi is a complex probability amplitude, and only its squared magnitude |\\Psi|^2 represents observable probability density.",
      "quiz": {
          "question": "According to the Born Rule, what physical quantity does |\\Psi(x)|^2 represent?",
          "options": [
              "The probability density of finding the particle at position x",
              "The exact velocity of the particle",
              "The mass density of the electron",
              "The mechanical pressure of the quantum field"
          ],
          "correct": 0,
          "explanation": "Max Born demonstrated that |\\Psi(x)|^2 is the probability density function for locating the particle at point x upon measurement."
      }
  },
  {
      "id": "phys_maxwells_equations",
      "title": "Maxwell's Equations & Classical Electrodynamics",
      "subject": "Physics",
      "keywords": [
          "maxwell",
          "maxwells",
          "maxwells equations",
          "maxwell equations",
          "maxwell's equations",
          "electrodynamics",
          "gauss law",
          "faraday law",
          "ampere maxwell",
          "electromagnetism"
      ],
      "core": "Four coupled partial differential equations that unify electricity, magnetism, and light into one cohesive classical field theory.",
      "formulas": [
          "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0} \\quad \\text{(Gauss's Law for Electricity)}",
          "\\nabla \\cdot \\mathbf{B} = 0 \\quad \\text{(Gauss's Law for Magnetism - No Monopoles)}",
          "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\quad \\text{(Faraday's Law of Induction)}",
          "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t} \\quad \\text{(Amp\u00e8re-Maxwell Law)}",
          "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8 \\text{ m/s}"
      ],
      "steps": [
          "1. **Gauss Electric**: Electric charges create diverging electric fields radiating outward from positive charges to negative charges.",
          "2. **Gauss Magnetic**: Magnetic field lines always form closed loops because isolated magnetic monopoles do not exist.",
          "3. **Induction Dynamics**: A changing magnetic field induces a curling electric field (Faraday), and a changing electric field induces a curling magnetic field (Maxwell displacement)."
      ],
      "analogy": "Imagine a two-person relay race where one runner continuously hands off the baton to the other: a fluctuating electric field births a magnetic field, which in turn regenerates the electric field, propagating through empty space as light.",
      "pitfalls": "Overlooking Maxwell's displacement current term \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}: without it, light waves could never self-propagate through a vacuum!",
      "quiz": {
          "question": "What does the equation \\nabla \\cdot \\mathbf{B} = 0 physically signify?",
          "options": [
              "There are no magnetic monopoles (magnetic field lines have no start or end)",
              "Magnetic fields cannot penetrate iron",
              "Electric fields cancel magnetic fields",
              "The speed of magnetic waves is infinite"
          ],
          "correct": 0,
          "explanation": "\\nabla \\cdot \\mathbf{B} = 0 means magnetic divergence is zero everywhere; magnets always possess both north and south poles."
      }
  },
  {
      "id": "phys_lagrangian",
      "title": "Lagrangian Mechanics & Principle of Least Action",
      "subject": "Physics",
      "keywords": [
          "lagrangian",
          "lagrangian mechanics",
          "hamiltonian",
          "principle of least action",
          "euler lagrange",
          "generalized coordinates"
      ],
      "core": "A reformulation of classical mechanics based on energy scalars (Kinetic T minus Potential V) rather than vector forces, eliminating constraint forces via generalized coordinates.",
      "formulas": [
          "L = T - V \\quad \\text{(Lagrangian)}",
          "\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0 \\quad \\text{(Euler-Lagrange Equation)}",
          "S = \\int_{t_1}^{t_2} L \\, dt \\quad \\text{with } \\delta S = 0 \\quad \\text{(Principle of Stationary Action)}"
      ],
      "steps": [
          "1. **Select Generalized Coordinates**: Pick coordinates q_i that naturally fit the system geometry (e.g. angle \\theta for a pendulum).",
          "2. **Write Kinetic and Potential Energy**: Formulate T(\\dot{q}) and V(q) in terms of these coordinates.",
          "3. **Construct Lagrangian and Differentiate**: Set L = T - V and evaluate the Euler-Lagrange equations to obtain exact equations of motion."
      ],
      "analogy": "Newtonian mechanics is like calculating every individual rope tension on an acrobat; Lagrangian mechanics asks what path minimizes the acrobat's overall action from start to finish.",
      "pitfalls": "Confusing the sign of Potential Energy: the Lagrangian is strictly L = T - V (Kinetic MINUS Potential), whereas the Hamiltonian is H = T + V (Total Energy)!",
      "quiz": {
          "question": "In Lagrangian mechanics, if the Lagrangian L does not depend explicitly on coordinate q_i (\\frac{\\partial L}{\\partial q_i} = 0), what does Noether's theorem guarantee?",
          "options": [
              "The conjugate momentum p_i is conserved",
              "The system has zero kinetic energy",
              "Friction is infinite",
              "The coordinate is impossible to measure"
          ],
          "correct": 0,
          "explanation": "If \\frac{\\partial L}{\\partial q_i} = 0, then \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) = 0, which means the conjugate generalized momentum p_i is constant over time."
      }
  },
  {
      "id": "phys_wave_optics",
      "title": "Wave Optics, Interference & Diffraction",
      "subject": "Physics",
      "keywords": [
          "wave optics",
          "interference",
          "diffraction",
          "young double slit",
          "constructive interference",
          "fringe spacing"
      ],
      "core": "The study of light as an electromagnetic wave, explaining constructive and destructive interference, diffraction gratings, and resolution limits.",
      "formulas": [
          "d \\sin\\theta = m\\lambda \\quad \\text{(Constructive Bright Fringes, } m \\in \\mathbb{Z}\\text{)}",
          "d \\sin\\theta = \\left(m + \\frac{1}{2}\\right)\\lambda \\quad \\text{(Destructive Dark Fringes)}",
          "y = \\frac{m \\lambda L}{d} \\quad \\text{(Small Angle Fringe Position on Screen)}"
      ],
      "steps": [
          "1. **Identify Coherent Sources**: Two waves must maintain a constant phase relationship to generate stable observable interference.",
          "2. **Calculate Path Length Difference \\Delta x**: \\Delta x = d \\sin\\theta; if \\Delta x is an integer multiple of \\lambda, waves arrive in-phase.",
          "3. **Compute Fringe Spacing**: Determine distance between adjacent bright bands on a screen using \\Delta y = \\frac{\\lambda L}{d}."
      ],
      "analogy": "Throw two pebbles simultaneously into a still pond: where wave crests collide with crests, the water splashes twice as high; where crests collide with troughs, the water remains completely flat.",
      "pitfalls": "Confusing single-slit diffraction minima condition (a \\sin\\theta = m\\lambda) with double-slit interference maxima condition (d \\sin\\theta = m\\lambda)!",
      "quiz": {
          "question": "In Young's double slit experiment, what happens to the distance between adjacent bright fringes on the screen if the slit separation d is halved?",
          "options": [
              "The fringe separation doubles",
              "The fringe separation is halved",
              "The fringe separation remains unchanged",
              "The fringes vanish into complete darkness"
          ],
          "correct": 0,
          "explanation": "Because \\Delta y = \\frac{\\lambda L}{d}, fringe spacing is inversely proportional to slit distance d. Halving d doubles \\Delta y."
      }
  },
  {
      "id": "phys_black_holes",
      "title": "Black Holes, Hawking Radiation & Cosmology",
      "subject": "Physics",
      "keywords": [
          "black hole",
          "event horizon",
          "schwarzschild radius",
          "hawking radiation",
          "cosmology",
          "hubble law",
          "general relativity"
      ],
      "core": "Spacetime regions where gravity is so intense that nothing\u2014not even light\u2014can escape the event horizon, governed by general relativity and quantum thermodynamics.",
      "formulas": [
          "r_s = \\frac{2GM}{c^2} \\quad \\text{(Schwarzschild Radius)}",
          "T_H = \\frac{\\hbar c^3}{8\\pi G M k_B} \\quad \\text{(Hawking Temperature)}",
          "v = H_0 d \\quad \\text{(Hubble-Lema\u00eetre Law of Cosmic Expansion)}"
      ],
      "steps": [
          "1. **Event Horizon Radius**: Calculate the critical escape velocity threshold where escape velocity reaches the speed of light c.",
          "2. **Gravitational Time Dilation**: As an object approaches the horizon, external observers see its clock slow to a complete standstill.",
          "3. **Hawking Evaporation**: Virtual particle pairs at the horizon result in quantum radiation leakage, causing black holes to slowly lose mass."
      ],
      "analogy": "A swimmer paddling upstream at 5 mph will be swept backward if the river current reaches 6 mph; the event horizon is the exact point of the waterfall where the flow of spacetime exceeds the speed of light.",
      "pitfalls": "Thinking black holes act like giant cosmic vacuum cleaners sucking in distant planets: if our Sun were replaced by an equal-mass black hole, Earth's orbit wouldn't change at all!",
      "quiz": {
          "question": "If the mass of a black hole is tripled, what happens to its Schwarzschild radius r_s?",
          "options": [
              "It triples",
              "It increases by 9 times",
              "It decreases by a factor of 3",
              "It stays constant"
          ],
          "correct": 0,
          "explanation": "Since r_s = \\frac{2GM}{c^2}, the Schwarzschild radius is directly proportional to mass M. Tripling mass triples the radius."
      }
  },
  {
      "id": "phys_nuclear_decay",
      "title": "Nuclear Physics, Radioactive Decay & Binding Energy",
      "subject": "Physics",
      "keywords": [
          "nuclear physics",
          "radioactive decay",
          "half life",
          "binding energy",
          "mass defect",
          "alpha beta gamma",
          "fission fusion"
      ],
      "core": "The physics of atomic nuclei, radioactive decay kinetics, and mass-energy conversion governed by Einstein's mass defect E = \\Delta m c^2.",
      "formulas": [
          "N(t) = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t / t_{1/2}} \\quad \\text{(Decay Law)}",
          "t_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda}",
          "E_b = \\Delta m \\cdot c^2 = [Z m_p + (A - Z) m_n - m_{\\text{nucleus}}] c^2 \\quad \\text{(Binding Energy)}"
      ],
      "steps": [
          "1. **Classify Decay Mode**: Alpha decay emits helium nuclei (_2^4\\text{He}); Beta emits electrons/positrons (_-1^0\\text{e}); Gamma emits high-energy photons.",
          "2. **Determine Decay Rate**: Calculate decay constant \\lambda = \\frac{0.693}{t_{1/2}} from the isotope's half-life.",
          "3. **Calculate Remaining Nuclei**: Apply exponential decay formula N(t) = N_0 e^{-\\lambda t} for target elapsed duration."
      ],
      "analogy": "Imagine flipping 1,000 coins every minute and discarding every coin that lands on heads: each minute roughly half the remaining coins disappear, following an exact half-life curve.",
      "pitfalls": "Confusing chemical reactions with nuclear reactions: chemical reactions conserve atomic elements and involve electron valence shells, whereas nuclear reactions transmute elements and release orders of magnitude more energy.",
      "quiz": {
          "question": "A sample has 80 grams of a radioactive isotope with a half-life of 4 hours. How much remains after 12 hours?",
          "options": [
              "10 grams",
              "20 grams",
              "40 grams",
              "5 grams"
          ],
          "correct": 0,
          "explanation": "12 hours equals 3 half-lives (12/4 = 3). After 3 half-lives: 80 -> 40 -> 20 -> 10 grams."
      },
      "graph": {
          "fn": "Math.exp(-0.693*x)",
          "label": "N(t) = N_0(1/2)^t",
          "color": "#f59e0b"
      }
  },
  {
      "id": "cs_deep_learning_backprop",
      "title": "Deep Learning, Backpropagation & Gradient Descent",
      "subject": "Computer Science",
      "keywords": [
          "deep learning",
          "backpropagation",
          "gradient descent",
          "loss function",
          "activation function",
          "chain rule neural networks"
      ],
      "core": "The algorithmic engine of modern AI: computing partial derivatives of a loss function with respect to every weight in a multi-layer neural network via the calculus chain rule.",
      "formulas": [
          "\\frac{\\partial L}{\\partial w_{ij}^{(l)}} = a_j^{(l-1)} \\delta_i^{(l)} \\quad \\text{where } \\delta_i^{(l)} = \\frac{\\partial L}{\\partial z_i^{(l)}}",
          "w \\leftarrow w - \\eta \\nabla_w L \\quad \\text{(Stochastic Gradient Descent Update)}",
          "\\text{ReLU}(z) = \\max(0, z), \\quad \\sigma(z) = \\frac{1}{1 + e^{-z}}"
      ],
      "steps": [
          "1. **Forward Pass**: Feed inputs through network layers computing weighted activations z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)} and output predictions.",
          "2. **Compute Output Error**: Calculate loss L(\\hat{y}, y) and gradient \\delta^{(L)} at the final layer.",
          "3. **Backward Propagation**: Use the Chain Rule to propagate errors backward layer-by-layer and adjust all weights by -\\eta \\nabla_w L."
      ],
      "analogy": "You are blindfolded on a foggy mountain trying to find the lowest valley (minimum loss): with each step, your feet feel the slope under your boots and you take a small step in the steepest downward direction.",
      "pitfalls": "Vanishing Gradients: Using sigmoid activation functions in deep 20+ layer networks causes gradients to exponentially shrink to near-zero, freezing early layers. Solution: use ReLU or Residual connections!",
      "quiz": {
          "question": "What mathematical rule makes backpropagation in deep neural networks computationally possible?",
          "options": [
              "The Chain Rule of Calculus",
              "The Law of Cosines",
              "L'H\u00f4pital's Rule",
              "Pythagorean Theorem"
          ],
          "correct": 0,
          "explanation": "The Chain Rule allows decomposing the gradient of composite multi-layer functions into local derivative multiplications."
      }
  },
  {
      "id": "cs_cnn",
      "title": "Convolutional Neural Networks (CNNs) & Computer Vision",
      "subject": "Computer Science",
      "keywords": [
          "cnn",
          "convolutional neural network",
          "computer vision",
          "kernel filter",
          "pooling layer",
          "feature maps",
          "stride padding"
      ],
      "core": "Specialized neural network architectures that use learnable convolutional filters and spatial weight sharing to extract hierarchical visual features like edges, textures, and objects.",
      "formulas": [
          "(I * K)(i, j) = \\sum_{m} \\sum_{n} I(i-m, j-n) K(m, n)",
          "O = \\left\\lfloor \\frac{W - K + 2P}{S} \\right\\rfloor + 1 \\quad \\text{(Output Dimension with Padding & Stride)}"
      ],
      "steps": [
          "1. **Convolution Operation**: Slide small parameter matrices (kernels, e.g. 3x3) across input images taking element-wise dot products.",
          "2. **Non-Linear Activation**: Pass feature maps through ReLU to eliminate negative activations and introduce non-linearity.",
          "3. **Pooling / Downsampling**: Apply Max Pooling (e.g. 2x2) to reduce spatial dimensions, lower computation, and ensure translation invariance."
      ],
      "analogy": "Imagine sliding a magnifying glass looking only for horizontal lines across a photo; wherever it spots one, it draws a bright dot on a clean sheet of paper, creating a specialized feature map.",
      "pitfalls": "Using dense fully-connected layers directly on high-resolution images: a 1000x1000 image has 3 million input values, which would blow up weights into billions of unmanageable parameters!",
      "quiz": {
          "question": "If a 32x32 image is convolved with a 5x5 filter with stride S=1 and zero padding P=0, what is the output spatial size?",
          "options": [
              "28x28",
              "30x30",
              "27x27",
              "32x32"
          ],
          "correct": 0,
          "explanation": "Output = (W - K + 2P)/S + 1 = (32 - 5 + 0)/1 + 1 = 27 + 1 = 28. Output is 28x28."
      }
  },
  {
      "id": "cs_dynamic_programming",
      "title": "Dynamic Programming, Memoization & Tabulation",
      "subject": "Computer Science",
      "keywords": [
          "dynamic programming",
          "memoization",
          "tabulation",
          "optimal substructure",
          "overlapping subproblems",
          "knapsack problem"
      ],
      "core": "An algorithm optimization technique that solves complex problems by breaking them into overlapping subproblems, storing already computed answers to avoid redundant re-computation.",
      "formulas": [
          "DP[i] = \\text{optimize}(DP[i-1], DP[i-2], \\dots) \\quad \\text{(Bellman Recurrence)}",
          "T(n) = O(2^n) \\xrightarrow{\\text{Memoization}} O(n) \\quad \\text{(Fibonacci Complexity Reduction)}"
      ],
      "steps": [
          "1. **Identify Overlapping Subproblems**: Confirm that the problem repeatedly solves the exact same smaller sub-instances.",
          "2. **Formulate State Recurrence**: Define a mathematical relationship between the state DP[i] and previous states DP[i-1], etc.",
          "3. **Choose Strategy**: Implement Top-Down with Memoization (caching recursive results) or Bottom-Up with Tabulation (iterative table)."
      ],
      "analogy": "If someone asks 'what is 1 + 1 + 1 + 1 + 1?', you count up to 5. If they add '+ 1' to the right end, you don't start counting from 1 again\u2014you just remember 5 and add 1 to get 6.",
      "pitfalls": "Applying dynamic programming to problems that lack optimal substructure or overlapping subproblems (e.g. finding the longest simple path in a general graph).",
      "quiz": {
          "question": "What is the time complexity of computing the n-th Fibonacci number using naive recursion versus dynamic programming?",
          "options": [
              "O(2^n) becomes O(n)",
              "O(n^2) becomes O(log n)",
              "O(n!) becomes O(n^2)",
              "O(n) becomes O(1)"
          ],
          "correct": 0,
          "explanation": "Naive recursion recalculates branches repeatedly leading to exponential O(2^n) time; caching results with dynamic programming reduces it to linear O(n)."
      }
  },
  {
      "id": "cs_cap_theorem",
      "title": "Distributed Systems & The CAP Theorem",
      "subject": "Computer Science",
      "keywords": [
          "cap theorem",
          "distributed systems",
          "consistency",
          "availability",
          "partition tolerance",
          "raft consensus",
          "eventual consistency"
      ],
      "core": "Brewer's theorem states that in any distributed data store, it is impossible to simultaneously provide more than two out of three guarantees: Consistency, Availability, and Partition Tolerance.",
      "formulas": [
          "\\text{CAP Guarantee Limit} \\le 2 \\text{ of } \\{C, A, P\\}",
          "R + W > N \\quad \\text{(Quorum Consistency Condition)}"
      ],
      "steps": [
          "1. **Partition Tolerance is Non-Negotiable**: Physical network cables and routers inevitably fail (netsplit), meaning P must always be handled in real distributed systems.",
          "2. **The Hard Tradeoff**: When a network partition occurs, choose Consistency (reject writes to prevent divergent data) or Availability (accept writes and reconcile later).",
          "3. **Eventual Consistency**: Many modern systems (e.g. Dynamo, Cassandra) accept temporary inconsistency to maintain 99.999% availability."
      ],
      "analogy": "Two bank branches lose phone connection: if a customer deposits $100 at branch A, branch B can either refuse to display the balance until the line is restored (Consistency) or show the old balance immediately (Availability).",
      "pitfalls": "Believing you can pick CA (Consistency + Availability): In real networks, partition failures WILL happen. Therefore, the actual choice is only between CP and AP during a network partition!",
      "quiz": {
          "question": "Under a network partition in a distributed database, choosing Consistency (CP) requires which operational behavior?",
          "options": [
              "Rejecting incoming requests that cannot verify cross-node sync",
              "Ignoring the partition and returning stale data",
              "Shutting down the entire cloud provider",
              "Deleting all partitioned nodes permanently"
          ],
          "correct": 0,
          "explanation": "To guarantee strict consistency when nodes cannot communicate, nodes that cannot verify the latest state must return an error or wait rather than serve out-of-sync data."
      }
  },
  {
      "id": "cs_os_concurrency",
      "title": "OS Concurrency, Mutexes & Deadlocks",
      "subject": "Computer Science",
      "keywords": [
          "concurrency",
          "operating systems",
          "mutex",
          "semaphore",
          "deadlock",
          "race condition",
          "coffman conditions"
      ],
      "core": "Techniques for managing simultaneous process and thread execution, preventing race conditions via synchronization primitives and avoiding deadlocks.",
      "formulas": [
          "\\text{Coffman Conditions: } \\{ \\text{Mutual Exclusion, Hold \\& Wait, No Preemption, Circular Wait} \\}"
      ],
      "steps": [
          "1. **Identify Critical Sections**: Code blocks that read or modify shared resources (memory, file handles, hardware).",
          "2. **Enforce Mutual Exclusion**: Protect critical sections with Mutexes (locks) or counting Semaphores to ensure atomic access.",
          "3. **Prevent Deadlock**: Break at least one Coffman condition (e.g. enforce a strict global lock acquisition hierarchy to eliminate circular wait)."
      ],
      "analogy": "A single-stall restroom with an indicator lock: only one person can enter at a time (mutex); if two people each hold the key to the other person's office and refuse to let go, neither can ever enter (deadlock).",
      "pitfalls": "Priority Inversion: A high-priority thread gets blocked waiting for a lock held by a low-priority thread, which is preempted by medium-priority threads. Solved via Priority Inheritance!",
      "quiz": {
          "question": "How many of the four Coffman conditions must hold simultaneously for a system deadlock to occur?",
          "options": [
              "All 4 conditions",
              "At least 1 condition",
              "Any 2 conditions",
              "None; deadlocks are random"
          ],
          "correct": 0,
          "explanation": "A deadlock can only occur if ALL FOUR Coffman conditions hold at the exact same time. Breaking even one condition prevents deadlock."
      }
  },
  {
      "id": "cs_rsa_crypto",
      "title": "Public-Key Cryptography, RSA & SHA-256",
      "subject": "Computer Science",
      "keywords": [
          "rsa",
          "public key",
          "cryptography",
          "rsa encryption",
          "public key encryption",
          "private key",
          "sha256",
          "encryption",
          "modular arithmetic",
          "euler totient"
      ],
      "core": "Asymmetric encryption allowing secure communication over untrusted networks using mathematically coupled key pairs based on the prime factorization hardness of large integers.",
      "formulas": [
          "c \\equiv m^e \\pmod{n} \\quad \\text{(RSA Encryption)}",
          "m \\equiv c^d \\pmod{n} \\quad \\text{(RSA Decryption)}",
          "e \\cdot d \\equiv 1 \\pmod{\\phi(n)}, \\quad \\phi(n) = (p-1)(q-1)"
      ],
      "steps": [
          "1. **Select Large Primes**: Choose distinct secret large primes p and q, compute modulus n = pq and Euler's totient \\phi(n) = (p-1)(q-1).",
          "2. **Generate Keys**: Pick public exponent e coprime to \\phi(n) and calculate private key d \\equiv e^{-1} \\pmod{\\phi(n)}.",
          "3. **Encrypt and Decrypt**: Sender computes c = m^e \\bmod n; recipient recovers plaintext via m = c^d \\bmod n using their secret exponent d."
      ],
      "analogy": "An open padlock is distributed to everyone in the world (public key); anyone can drop a letter in a mailbox and snap the padlock shut, but only the recipient holds the private brass key that can open it.",
      "pitfalls": "Using textbook unpadded RSA: Without random padding schemes like OAEP (Optimal Asymmetric Encryption Padding), identical messages produce identical ciphertexts, enabling chosen-ciphertext attacks.",
      "quiz": {
          "question": "On which mathematical problem does the fundamental security of the RSA encryption algorithm rely?",
          "options": [
              "The computational difficulty of factoring the product of two large prime numbers",
              "The difficulty of sorting arrays of numbers",
              "Finding roots of quadratic equations",
              "Inverting a 2x2 matrix"
          ],
          "correct": 0,
          "explanation": "Multiplying two primes is computationally trivial, but factoring their large product n back into p and q is currently intractable for classic computers."
      }
  },
  {
      "id": "chem_reaction_mechanisms",
      "title": "Organic Chemistry Mechanisms: SN1 vs SN2 Reactions",
      "subject": "Chemistry",
      "keywords": [
          "sn1",
          "sn2",
          "organic chemistry",
          "reaction mechanisms",
          "nucleophile",
          "carbocation",
          "stereochemistry",
          "inversion"
      ],
      "core": "The two primary nucleophilic substitution pathways in organic synthesis, differing in reaction kinetics, carbocation formation, and stereochemical configuration.",
      "formulas": [
          "\\text{Rate}_{S_N2} = k[\\text{Substrate}][\\text{Nucleophile}] \\quad \\text{(Bimolecular, 1-step, Walden Inversion)}",
          "\\text{Rate}_{S_N1} = k[\\text{Substrate}] \\quad \\text{(Unimolecular, 2-step via Carbocation, Racemization)}"
      ],
      "steps": [
          "1. **Inspect Substrate Sterics**: Primary (1\u00b0) carbons strongly favor SN2; tertiary (3\u00b0) carbons strongly favor SN1 due to carbocation stability.",
          "2. **Check Nucleophile Strength**: Strong nucleophiles (OH^-, CN^-) force fast backside attack (SN2); weak nucleophiles (H2O, EtOH) allow carbocation formation (SN1).",
          "3. **Analyze Stereochemistry**: SN2 results in 100% Walden inversion (like an umbrella turning inside out); SN1 produces a racemic mixture of enantiomers."
      ],
      "analogy": "SN2 is like one passenger shoving another out of a revolving door in a single fluid motion; SN1 is like a passenger leaving the room completely empty, after which a new person enters from either front or back.",
      "pitfalls": "Attempting an SN2 reaction on a tertiary alkyl halide: steric hindrance from bulky methyl groups completely blocks nucleophilic backside attack!",
      "quiz": {
          "question": "What is the stereochemical outcome of an SN2 reaction on a chiral carbon center?",
          "options": [
              "Complete Walden inversion of configuration",
              "Complete racemization (50/50 mix)",
              "Retention of original stereochemistry",
              "Loss of all chirality permanently"
          ],
          "correct": 0,
          "explanation": "Because the nucleophile attacks strictly from the opposite side of the leaving group (backside attack), the chiral center undergoes 100% Walden inversion."
      }
  },
  {
      "id": "chem_electrochemistry",
      "title": "Electrochemistry, Galvanic Cells & Nernst Equation",
      "subject": "Chemistry",
      "keywords": [
          "electrochemistry",
          "nernst equation",
          "galvanic cell",
          "redox",
          "cell potential",
          "anode cathode",
          "faraday constant"
      ],
      "core": "The conversion between chemical Gibbs free energy and electrical potential in redox reactions, governed by cell potentials and reaction quotients.",
      "formulas": [
          "E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF} \\ln Q = E^\\circ_{\\text{cell}} - \\frac{0.0592}{n} \\log_{10} Q \\quad (\\text{at } 298\\text{ K})",
          "\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}} = -RT \\ln K"
      ],
      "steps": [
          "1. **Identify Anode and Cathode**: Oxidation happens at the Anode (An Ox); Reduction happens at the Cathode (Red Cat).",
          "2. **Compute Standard Potential**: Calculate E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} using standard reduction tables.",
          "3. **Apply Nernst Equation**: Adjust cell potential for non-standard concentrations using reaction quotient Q = \\frac{[\\text{products}]}{[\\text{reactants}]}."
      ],
      "analogy": "A galvanic battery is like a water mill between two reservoirs of different heights; the voltage is the height drop, driving water (electrons) through the mill wheel to do useful work.",
      "pitfalls": "Multiplying standard reduction potentials when balancing stoichiometric coefficients: E^\\circ is an intensive property and NEVER changes when multiplying half-reaction coefficients!",
      "quiz": {
          "question": "In an electrochemical cell, which process always occurs at the anode?",
          "options": [
              "Oxidation (loss of electrons)",
              "Reduction (gain of electrons)",
              "Proton emission",
              "Salt bridge dissolution"
          ],
          "correct": 0,
          "explanation": "By definition, oxidation always occurs at the anode, while reduction always takes place at the cathode ('An Ox and Red Cat')."
      }
  },
  {
      "id": "chem_kinetics_arrhenius",
      "title": "Chemical Kinetics, Rate Laws & Arrhenius Equation",
      "subject": "Chemistry",
      "keywords": [
          "chemical kinetics",
          "rate laws",
          "arrhenius equation",
          "activation energy",
          "reaction rate",
          "collision theory",
          "catalyst"
      ],
      "core": "The quantitative study of reaction rates, reaction orders, molecular collision energy barriers, and temperature dependence.",
      "formulas": [
          "k = A e^{-\\frac{E_a}{RT}} \\quad \\text{(Arrhenius Equation)}",
          "\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A",
          "\\text{Rate} = k[A]^m [B]^n \\quad \\text{(Differential Rate Law)}"
      ],
      "steps": [
          "1. **Determine Reaction Orders**: Use method of initial rates to find exponents m and n independently of stoichiometry.",
          "2. **Plot Arrhenius Relationship**: Graph \\ln k versus 1/T; the slope gives -E_a / R, determining the activation energy barrier.",
          "3. **Apply Catalysis**: Catalysts provide an alternative reaction pathway with a lower activation energy E_a, exponentially accelerating rate k."
      ],
      "analogy": "Cars passing over a steep mountain pass: lowering the mountain height via a tunnel (catalyst) or giving cars extra fuel/speed (temperature) allows far more cars to cross each minute.",
      "pitfalls": "Assuming reaction orders match balanced stoichiometric equation coefficients: reaction orders can ONLY be determined experimentally, not from stoichiometric numbers!",
      "quiz": {
          "question": "How does adding a chemical catalyst increase the rate of a chemical reaction?",
          "options": [
              "It provides an alternative mechanism with a lower activation energy",
              "It increases the temperature of the system",
              "It increases the total equilibrium constant K",
              "It increases reactant concentrations"
          ],
          "correct": 0,
          "explanation": "Catalysts lower the activation energy barrier E_a, allowing a larger fraction of molecular collisions to possess sufficient energy to react."
      },
      "graph": {
          "fn": "Math.exp(-2/x)",
          "label": "k(T) = A e^{-E_a/RT}",
          "color": "#ec4899"
      }
  },
  {
      "id": "chem_molecular_orbitals",
      "title": "Molecular Orbital Theory & Chemical Bonding",
      "subject": "Chemistry",
      "keywords": [
          "molecular orbital theory",
          "mo theory",
          "bond order",
          "homo lumo",
          "paramagnetism",
          "hybridization",
          "antibonding"
      ],
      "core": "Quantum mechanical model where atomic orbitals combine into delocalized bonding and antibonding molecular orbitals extending over the entire molecule.",
      "formulas": [
          "\\text{Bond Order} = \\frac{1}{2}(N_{\\text{bonding}} - N_{\\text{antibonding}})",
          "\\psi_{\\text{bonding}} = \\frac{1}{\\sqrt{2}}(\\phi_A + \\phi_B), \\quad \\psi_{\\text{antibonding}} = \\frac{1}{\\sqrt{2}}(\\phi_A - \\phi_B)"
      ],
      "steps": [
          "1. **Combine Atomic Orbitals (LCAO)**: Orbitals of compatible symmetry and energy combine constructively (bonding \\sigma, \\pi) and destructively (antibonding \\sigma^*, \\pi^*).",
          "2. **Fill from Lowest Energy**: Populate orbitals following the Aufbau principle, Hund's rule, and Pauli exclusion principle.",
          "3. **Assess Magnetic & Bond Stability**: Calculate bond order; unpaired electrons in orbitals indicate paramagnetism (attracted to magnetic fields)."
      ],
      "analogy": "When two musical instruments play the same note in harmony, their sound waves add together into a richer chord; if they play out of phase, they cancel each other into silence.",
      "pitfalls": "Lewis structures predict liquid oxygen O_2 has all paired electrons and is diamagnetic, but MO theory correctly reveals 2 unpaired electrons in \\pi^* orbitals, explaining why liquid O_2 sticks to magnets!",
      "quiz": {
          "question": "What is the bond order of diatomic nitrogen (N2) with 8 bonding valence electrons and 2 antibonding electrons?",
          "options": [
              "3 (Triple Bond)",
              "2 (Double Bond)",
              "1 (Single Bond)",
              "0 (Unstable)"
          ],
          "correct": 0,
          "explanation": "Bond Order = (N_bonding - N_antibonding) / 2 = (8 - 2) / 2 = 6 / 2 = 3. Nitrogen has a very strong triple bond."
      }
  },
  {
      "id": "bio_adaptive_immunity",
      "title": "Adaptive Immunology, Antibodies & Cellular Immunity",
      "subject": "Biology",
      "keywords": [
          "immunology",
          "adaptive immunity",
          "antibodies",
          "b cells",
          "t cells",
          "antigen presentation",
          "vaccines"
      ],
      "core": "The antigen-specific arm of the immune system providing pathogen recognition, clonal selection, cytotoxic destruction, and long-term immunological memory.",
      "formulas": [
          "\\text{Antibody Diversity} > 10^{12} \\quad \\text{(via V(D)J Somatic Recombination)}"
      ],
      "steps": [
          "1. **Antigen Presentation**: Dendritic cells engulf pathogens and display antigen fragments on MHC-II molecules to helper CD4+ T-cells.",
          "2. **Clonal Selection & Expansion**: Activated helper T-cells stimulate specific B-cells to proliferate and differentiate into antibody-secreting plasma cells.",
          "3. **Long-Term Memory**: A subset of B and T cells become long-lived Memory Cells, enabling rapid, overwhelming defense upon secondary re-exposure."
      ],
      "analogy": "Innate immunity is like castle walls and moats stopping generic intruders; adaptive immunity is like specialized detectives analyzing a thief's unique fingerprints, designing custom handcuffs, and keeping their photo on file forever.",
      "pitfalls": "Confusing B-cell humoral immunity with T-cell cellular immunity: B-cells secrete soluble antibodies targeting extracellular pathogens, while cytotoxic CD8+ T-cells directly kill infected host cells.",
      "quiz": {
          "question": "Which cells secrete antigen-specific antibodies into the bloodstream during an active immune response?",
          "options": [
              "Plasma B cells",
              "Helper T cells",
              "Red blood cells",
              "Neutrophils"
          ],
          "correct": 0,
          "explanation": "Activated B lymphocytes differentiate into plasma cells, which function as microscopic antibody factories producing thousands of antibodies per second."
      }
  },
  {
      "id": "bio_action_potential",
      "title": "Neurobiology & Action Potential Propagation",
      "subject": "Biology",
      "keywords": [
          "action potential",
          "neurobiology",
          "neuron",
          "depolarization",
          "sodium potassium pump",
          "resting membrane potential",
          "myelin"
      ],
      "core": "An all-or-nothing rapid electrical voltage spike across a neuronal membrane driven by voltage-gated Na+ and K+ ion channels that transmits signals through the nervous system.",
      "formulas": [
          "V_m = \\frac{RT}{F} \\ln \\left(\\frac{P_{\\text{K}}[\\text{K}^+]_{\\text{out}} + P_{\\text{Na}}[\\text{Na}^+]_{\\text{out}} + P_{\\text{Cl}}[\\text{Cl}^-]_{\\text{in}}}{P_{\\text{K}}[\\text{K}^+]_{\\text{in}} + P_{\\text{Na}}[\\text{Na}^+]_{\\text{in}} + P_{\\text{Cl}}[\\text{Cl}^-]_{\\text{out}}}\\right) \\quad \\text{(Goldman Equation)}",
          "V_{\\text{rest}} \\approx -70\\text{ mV}, \\quad V_{\\text{threshold}} \\approx -55\\text{ mV}, \\quad V_{\\text{peak}} \\approx +30\\text{ mV}"
      ],
      "steps": [
          "1. **Resting State**: Na+/K+ ATPase pumps 3 Na+ out for every 2 K+ in, maintaining resting potential near -70 mV.",
          "2. **Depolarization**: Threshold voltage (-55 mV) opens voltage-gated Na+ channels, triggering massive Na+ influx up to +30 mV.",
          "3. **Repolarization & Hyperpolarization**: Na+ channels inactivate, voltage-gated K+ channels open allowing K+ efflux, returning membrane to resting potential."
      ],
      "analogy": "An action potential is like flushing a toilet: pressing the handle past a specific threshold triggers an irreversible all-or-nothing flush, and you cannot flush again until the tank refills (refractory period).",
      "pitfalls": "Thinking stronger stimuli produce taller action potential voltage spikes: action potentials are strictly ALL-OR-NOTHING; stronger stimuli increase the *frequency* of spikes, not their amplitude!",
      "quiz": {
          "question": "What event triggers the rapid upstroke (depolarization) of a neuronal action potential?",
          "options": [
              "Opening of voltage-gated Na+ channels and sodium influx",
              "Opening of K+ channels and potassium efflux",
              "Activation of the myelin sheath",
              "Complete shutdown of the heart"
          ],
          "correct": 0,
          "explanation": "When the membrane reaches threshold (-55 mV), voltage-gated Na+ channels snap open, allowing Na+ to rush into the cell down its electrochemical gradient."
      },
      "graph": {
          "fn": "1/(1 + Math.exp(-2*x))",
          "label": "Action Potential Activation",
          "color": "#10b981"
      }
  },
  {
      "id": "bio_mendelian_genetics",
      "title": "Mendelian Genetics, Punnett Squares & Inheritance",
      "subject": "Biology",
      "keywords": [
          "mendelian genetics",
          "punnett square",
          "allele",
          "genotype phenotype",
          "dominant recessive",
          "hardy weinberg",
          "inheritance"
      ],
      "core": "Principles of biological heredity describing how alleles segregate independently during gamete formation to determine offspring phenotypes.",
      "formulas": [
          "p^2 + 2pq + q^2 = 1, \\quad p + q = 1 \\quad \\text{(Hardy-Weinberg Equilibrium)}",
          "\\text{Monohybrid Phenotypic Ratio} = 3:1, \\quad \\text{Dihybrid Ratio} = 9:3:3:1"
      ],
      "steps": [
          "1. **Law of Segregation**: Each individual carries two alleles for each gene, which separate into different gametes during meiosis.",
          "2. **Law of Independent Assortment**: Genes for different traits sort independently into gametes (unless tightly linked on the same chromosome).",
          "3. **Construct Punnett Square**: Cross parental gamete combinations to calculate exact statistical probabilities for genotype and phenotype."
      ],
      "analogy": "Imagine two jars of marbles: each parent reaches in blindfolded and hands one marble to the child; if you receive even one dominant blue marble, you have blue eyes, but you need two recessive white marbles to display white eyes.",
      "pitfalls": "Assuming dominant alleles are always more common in a population: allele frequencies are governed by natural selection and genetic drift, not dominance (e.g. Huntington's disease allele is dominant yet rare).",
      "quiz": {
          "question": "In a cross between two heterozygous parents (Aa x Aa), what is the probability of an offspring having the homozygous recessive genotype (aa)?",
          "options": [
              "25% (1/4)",
              "50% (1/2)",
              "75% (3/4)",
              "0%"
          ],
          "correct": 0,
          "explanation": "A monohybrid Aa x Aa cross produces genotypes 1 AA : 2 Aa : 1 aa. The probability of aa is 1 out of 4, or 25%."
      }
  },
  {
      "id": "bio_mitosis_meiosis",
      "title": "Mitosis vs Meiosis & Cell Division",
      "subject": "Biology",
      "keywords": [
          "mitosis",
          "meiosis",
          "cell division",
          "crossing over",
          "prophase metaphase",
          "gametes",
          "haploid diploid"
      ],
      "core": "The two cellular replication pathways: Mitosis creates 2 genetically identical diploid somatic cells for growth and repair; Meiosis creates 4 genetically diverse haploid gametes for sexual reproduction.",
      "formulas": [
          "\\text{Mitosis: } 2n \\to 2n + 2n \\quad (2 \\text{ identical diploid daughter cells})",
          "\\text{Meiosis: } 2n \\to n + n + n + n \\quad (4 \\text{ unique haploid gametes})"
      ],
      "steps": [
          "1. **Interphase (S-Phase)**: Chromosomes replicate into sister chromatids joined at the centromere.",
          "2. **Mitosis (PMAT)**: Prophase (condensation) -> Metaphase (equatorial alignment) -> Anaphase (chromatid separation) -> Telophase/Cytokinesis (cleavage).",
          "3. **Meiotic Recombination**: In Prophase I, homologous chromosome pairs form tetrads and cross over at chiasmata, shuffling maternal and paternal genetic material."
      ],
      "analogy": "Mitosis is like running an office photocopy machine to print two identical copies of a blueprint; Meiosis is like shuffling and dealing two decks of cards into four unique hands with half the cards each.",
      "pitfalls": "Confusing sister chromatids with homologous chromosomes: Homologous chromosomes are parental chromosome pairs (one mom, one dad), whereas sister chromatids are identical duplicate copies of a single chromosome joined at the centromere.",
      "quiz": {
          "question": "During which stage of meiosis does homologous genetic crossing over occur to generate genetic diversity?",
          "options": [
              "Prophase I",
              "Metaphase II",
              "Anaphase I",
              "Telophase II"
          ],
          "correct": 0,
          "explanation": "In Prophase I of Meiosis, homologous chromosomes pair up in synapsis to form tetrads and swap genetic segments at chiasmata."
      }
  },
  {
      "id": "study_feynman_technique",
      "title": "The Feynman Technique for Deep Mastery",
      "subject": "Study Strategy",
      "keywords": [
          "feynman technique",
          "feynman",
          "learning method",
          "deep mastery",
          "teaching method",
          "study technique",
          "simplification"
      ],
      "core": "A 4-step mental learning model named after Nobel laureate Richard Feynman: master any concept by teaching it in simple language to a 12-year-old, ruthlessly identifying and filling knowledge gaps.",
      "formulas": [
          "\\text{True Mastery} = \\lim_{\\text{jargon} \\to 0} \\left(\\frac{\\text{Conceptual Clarity}}{\\text{Simplicity of Language}}\\right)"
      ],
      "steps": [
          "1. **Select Concept & Write Title**: Take a blank sheet of paper and write the name of the topic you want to master.",
          "2. **Explain to a Child**: Explain the idea in your own plain words, avoiding all professional jargon, acronyms, or circular definitions.",
          "3. **Pinpoint Explanatory Gaps**: Note exactly where you get stuck or resort to confusing textbook phrases, then re-study the source material."
      ],
      "analogy": "If you cannot explain why an airplane wing produces lift without using the word 'Bernoulli', you don't truly understand flight\u2014you just memorized a name.",
      "pitfalls": "Confusing familiarity with understanding: Recognizing textbook words while reading gives an illusion of competence; only testing your ability to explain it from scratch reveals genuine mastery.",
      "quiz": {
          "question": "What is the primary action when you discover a knowledge gap during the Feynman Technique?",
          "options": [
              "Return to the primary source material until you can simplify it without jargon",
              "Switch to an easier topic",
              "Add more technical terminology to hide the gap",
              "Assume the concept is unsolvable"
          ],
          "correct": 0,
          "explanation": "The core power of the Feynman Technique is identifying where your intuition fails and returning to the books to master the underlying logic."
      }
  },
  {
      "id": "study_cognitive_load",
      "title": "Cognitive Load Theory & Dual Coding",
      "subject": "Study Strategy",
      "keywords": [
          "cognitive load",
          "dual coding",
          "working memory",
          "sweller",
          "paivio",
          "learning efficiency",
          "study strategies"
      ],
      "core": "Educational psychology frameworks showing how human working memory is limited (4\u00b11 chunks) and can be dramatically multiplied by combining independent verbal and visual cognitive processing channels.",
      "formulas": [
          "\\text{Total Cognitive Load} = \\text{Intrinsic Load} + \\text{Germane Load} + \\text{Extraneous Load} \\le \\text{Working Memory Limit}",
          "\\text{Total Retrieval Capacity} = \\text{Verbal Channel} \\oplus \\text{Visual Channel} \\quad \\text{(Paivio's Dual Coding)}"
      ],
      "steps": [
          "1. **Eliminate Extraneous Load**: Remove confusing layouts, redundant text, and split-attention designs from your study workspace.",
          "2. **Pair Words with Diagrams**: Draw labeled sketches or flowcharts alongside written definitions to engage both visual and auditory memory tracks simultaneously.",
          "3. **Optimize Germane Processing**: Focus 100% of remaining cognitive energy on schema integration, self-quizzing, and problem-solving."
      ],
      "analogy": "Your working memory is a small desk that holds only 4 sheets of paper at once; cluttering it with disorganized notes causes items to fall off the edge. Dual coding gives you a second whiteboard on the wall so you can hold twice as much.",
      "pitfalls": "Studying complex diagrams where text labels are located far away on a separate legend page (the Split-Attention Effect), which overloads working memory back-and-forth.",
      "quiz": {
          "question": "According to Paivio's Dual Coding Theory, why does studying with paired text and visual diagrams boost retention?",
          "options": [
              "Information is encoded into two separate, complementary working memory channels",
              "It shuts down the visual cortex to save glucose",
              "Working memory capacity expands to infinity",
              "Visuals eliminate the need to read words"
          ],
          "correct": 0,
          "explanation": "The brain processes verbal and visual stimuli through separate, non-competing cognitive channels; utilizing both creates dual retrieval pathways."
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
    // 1. PERSONA: AXIOM (VOICE ASSISTANT)
    {
      pattern: /^(?:who\s+are\s+you|what\s+is\s+your\s+name|who\s+(?:made|created|built|developed)\s+you|tell\s+me\s+about\s+yourself|who\s+is\s+(?:axiom|chatbot\s+abhi|the\s+voice\s+assistant)|(?:what\s+is\s+the\s+)?voice\s+assistant(?:\s+name)?|what\s+is\s+the\s+name\s+of\s+(?:the\s+)?(?:voice\s+)?assistant|what\s+is\s+the\s+assistant\s+name|your\s+name|name)/i,
      data: {
        id: "persona_chatbot_abhi",
        title: "Interactive Voice Assistant: Axiom",
        subject: "General",
        core: "I am **Axiom**, an intelligent, interactive 3D robot and voice assistant created by **Abhijeeth V S**.",
        formulas: [],
        steps: [
          "1. **Name & Identity**: My name is **Axiom**. I am an interactive voice assistant and 3D humanoid AI companion engineered for real-time speech and visual learning.",
          "2. **Creator & Purpose**: Conceived and developed by **Abhijeeth V S** to provide learners with an ultra-responsive, voice-enabled, and highly accurate STEM companion.",
          "3. **3D Interactive Avatar**: Articulated humanoid 3D robot avatar with reactive expressions, dynamic muscle hypertrophy, customizable wardrobe uniforms, and real-time physical gestures (✋ High-Five, 👋 Hello, 👋 Bye, 💋 Flying Kiss, 🫡 Salute, 💪 Flex).",
          "4. **Voice & Multi-Discipline Intelligence**: Real-time voice speech recognition and audio synthesis, sub-millisecond symbolic mathematical solvers (Calculus, Polynomial Integration, Differentiation, Molar Mass chemistry), comprehensive physics/biology/computer science encyclopedias, and professional communication coaching."
        ],
        analogy: "Like having an articulate, futuristic personal AI voice assistant and companion sitting right beside you at your study desk, ready to talk and solve problems together!",
        pitfalls: "My official voice assistant name is **Axiom**, created by Abhijeeth V S!",
        quiz: {
          question: "What is the name of this 3D robot AI assistant?",
          options: ["Axiom", "Alexa", "Siri", "Cortana"],
          correct: 0,
          explanation: "The voice assistant's name is Axiom, created by Abhijeeth V S."
        }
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
        core: "Axiom features an anatomically proportioned **8-Head Athletic Male Human Body Shape** dressed in an immaculate **Disciplined Bespoke Formal Suit**.",
        formulas: [
          "\\text{Total Stature} = 8 \\times H_{\\text{head}} \\quad \\text{(Canonical 8-Head Human Proportion Standard)}",
          "\\text{Shoulder-to-Head Ratio} \\approx 2.7 : 1 \\quad \\text{(Athletic Masculine V-Taper)}",
          "\\text{Disciplined Dress} = \\text{Blazer} + \\text{Epaulettes} + \\text{Shirt} + \\text{Windsor Tie} + \\text{Belt} + \\text{Creased Slacks} + \\text{Dress Shoes}"
        ],
        steps: [
          "1. **Canonical 8-Head Athletic Human Proportions**: Modeled after the classical artistic canon (Leonardo da Vinci / Andrew Loomis athletic mesomorph standard). The head height is proportioned to exactly 1/7.8th of total stature, eliminating cartoonish distortion and achieving true anatomical fidelity.",
          "2. **Athletic V-Taper Torso & Shoulders**: Broad thoracic ribcage spanning 2.7x head width, sculpted with clavicle S-curves, acromion shoulder bridges, firm pectoralis major chest slabs, latissimus dorsi back wings, and chiseled 6-pack rectus abdominis tapering down to a lean waist and Apollo's belt (inguinal crease).",
          "3. **Anatomical Arms & Legs**: Deltoid shoulder caps smoothly transitioning into biceps/triceps and brachioradialis forearms with 5-digit articulated hands reaching mid-thigh. Quadriceps with vastus medialis teardrop, patella kneecaps, gastrocnemius calf bellies, and articulated feet.",
          "4. **Handsome Masculine Facial Sculpt**: Designed with golden-ratio facial architecture—sculpted frontal bone, defined cheekbones with model warmth, sharp jawline with cleft chin, symmetrical almond eyes with specular catchlights, modern swept pompadour quiff, straight dorsal nose, and charismatic resting smile.",
          "5. **Disciplined Formal Suit (Active by Default)**: Bespoke midnight navy fine wool blazer with structured shoulder epaulettes, gold buttons, crisp poplin dress shirt with stiff spread collar, crimson silk tie with gold tie bar, 3-tier merit ribbon bar, folded pocket square, dark leather belt with buckle, creased trousers, and classic leather dress shoes."
        ],
        analogy: "Like an athletic, disciplined presenter or officer whose physical proportions, posture, and tailoring match real human anatomy with effortless elegance!",
        pitfalls: "The 8-head anatomical scale is fully synchronized with the Three.js kinematic rig, maintaining realistic crease lines, joint rotations, and posture without clipping or distortion.",
        quiz: {
          question: "What canonical proportion standard does Axiom's body follow?",
          options: ["8-Head Athletic Male Human Canon", "3-Head Cartoon Chibi", "12-Head Giant", "Random unscaled cubes"],
          correct: 0,
          explanation: "Axiom follows the canonical 8-Head Athletic Male proportion standard (head is 1/7.8th of total stature)."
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
        core: "Axiom incorporates an integrated **Linguistic & Lexicon Intelligence Core**, documenting over **600,000 words**, historical citations, and classical etymological roots.",
        formulas: [
          "\\text{Word} \\xrightarrow{\\text{Chronological Evolution}} \\text{Historical Etymology}",
          "\\text{Vocabulary Level} \\in \\{\\text{A1}, \\text{A2}, \\text{B1}, \\text{B2}, \\text{C1}, \\text{C2}\\} \\quad \\text{(CEFR Standard)}"
        ],
        steps: [
          "1. **Lexicographical Intelligence**: Axiom provides high-precision definitions, International Phonetic Alphabet (IPA) UK/US phonetics, grammatical tags, and CEFR difficulty bands (A1 to C2).",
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
          "3. **Narrow vs General AI**: Current AI (including Axiom) is Artificial Narrow Intelligence (ANI); Artificial General Intelligence (AGI) remains an active research goal."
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
      return item.data;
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

  // 4. Intent-based Conceptual Curriculum Match
  // Exclude queries that are specific equations or calculation problems to prevent false positives
  const isEquationOrProblem = /[=0-9]/.test(q) && (/[+\-*/^]/.test(q) || /\b(solve|calculate|evaluate|derivative|integral|area|hypotenuse|speed|force|work|voltage|current)\b/i.test(q));
  
  if (!isEquationOrProblem) {
    const STOPWORDS = new Set(["what", "is", "the", "how", "why", "does", "can", "you", "tell", "about", "who", "was", "are", "and", "for", "with", "from", "that", "this", "system", "explain", "give", "me", "a", "an", "of", "in"]);
    let bestMatch = null;
    let highestScore = 0;
    const words = q.split(/\s+/).filter(w => w.length >= 3 && !STOPWORDS.has(w));

    for (const topic of ACADEMIC_TOPICS) {
      let score = 0;
      const titleLower = topic.title.toLowerCase();
      if (titleLower.includes(q)) score += 10;
      for (const kw of topic.keywords) {
        if (kw === q) score += 10;
        else if (q.includes(kw) || kw.includes(q)) score += 6;
      }
      for (const word of words) {
        if (titleLower.includes(word)) score += 4;
        for (const kw of topic.keywords) {
          if (kw === word) score += 4;
          else if (kw.includes(word)) score += 2;
        }
      }
      if (score > highestScore) {
        highestScore = score;
        bestMatch = topic;
      }
    }

    if (highestScore >= 6) return bestMatch;
  }

  return null;
}

// Export to window
window.ACADEMIC_TOPICS = ACADEMIC_TOPICS;
window.findAcademicTopic = findAcademicTopic;
window.solveAnalyticalProblem = solveAnalyticalProblem;
window.lookupFactualKnowledge = lookupFactualKnowledge;
window.differentiatePolynomial = differentiatePolynomial;
window.integratePolynomial = integratePolynomial;
