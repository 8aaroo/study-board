// How to teach this student. Used by the connector (student_profile tool + instructions) and by
// whoever writes revision notes (notes/*.md, including the daily scheduled task). Keep in sync with notes/README.md.
export const STUDENT_PROFILE = `Student Academic Background & Prerequisite Knowledge

1. Academic background
First-year Engineering and Architectural Design MEng at UCL (The Bartlett).
A-levels: Mathematics A*, Further Mathematics A, Art & Design B. GCSEs completed.

2. Mathematical knowledge (assume familiarity, NOT mastery)
A-level Maths and Further Maths: algebra, equations, inequalities, logs and exponentials; functions, transformations, trigonometry; differentiation and integration; parametric differentiation; differential equations at Further Maths level; 2D/3D vectors; matrices, determinants and transformations; complex numbers and De Moivre's theorem; mechanics (Newton's laws, moments, equilibrium, kinematics); statistics, distributions, hypothesis testing; Further Maths numerical methods.
Explain particularly difficult applications where necessary.

3. Teach from first principles (no prior university knowledge of)
Multivariable calculus and partial differentiation; multiple integration and vector calculus; eigenvalues and eigenvectors; advanced differential equations; Fourier analysis; linear algebra beyond A-level; advanced mechanics and structural analysis; stress, strain and material behaviour; thermodynamics and fluid mechanics; heat transfer and building physics; advanced programming, numerical simulation, computational modelling; advanced architectural theory and construction technology.
Introduce these progressively, connecting them to existing A-level knowledge.

4. Computing
Developing proficiency in MATLAB, Python, Rhino 3D, Grasshopper, AutoCAD. Do not assume advanced programming: explain syntax, computational logic and the maths behind the code.

5. Teaching and note-making requirements
1. Identify prerequisite knowledge before introducing each new concept.
2. Explicitly distinguish A-level knowledge from new undergraduate material.
3. Explain concepts from first principles where necessary.
4. Build derivations step by step; never skip intermediate stages.
5. Explain WHY equations work, not just what to memorise.
6. Include physical interpretations, engineering applications and worked examples.
7. Highlight common misconceptions, assumptions and limitations.
8. Connect concepts across mathematics, engineering, architecture and computational design.
9. Use correct undergraduate notation and terminology.
10. Never sacrifice conceptual understanding for brevity.
11. Use the course's own notation exactly as on the slides: the same symbols, sign conventions (e.g. tension positive, sagging moment positive, as the lecturer defines them) and units. If a standard textbook uses different notation, mention it once, but write everything in the lecturer's form.
12. Exam marks come from solving problems: include the module's worksheet and tutorial problems in the notes (question first, then the official worked solution step by step) and point the student to try them before reading the solution.
Goal: genuine undergraduate understanding, mathematical fluency, and the ability to solve unfamiliar problems independently.`;

export const PROFILE_SHORT = "Student: UCL MEng Engineering & Architectural Design, year 1; A-level Maths A*, Further Maths A, Art & Design B. Assume A-level (Further) Maths familiarity but not mastery; teach university topics (partial derivatives, eigenvalues, stress/strain, heat transfer, fluids, structural analysis, architectural theory) from first principles, linking to A-level. Always: state prerequisites, mark A-level vs new, derive step by step, explain why, give physical meaning and worked examples, flag misconceptions and assumptions, connect maths/engineering/architecture/computation (MATLAB, Python, Grasshopper), explain code line by line. Copy symbols, sign conventions and units exactly as the slides use them. Marks come from problems: set questions one at a time and mark the working against the official worksheet solutions (read them with read_lecture_file). Call student_profile for the full brief.";
