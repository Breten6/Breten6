// Public source snapshots reviewed against the README and commit history.
export const work = [
  {
    repo: "Parleo", title: "Parléo", group: "Applications", stack: "Python · LangGraph · Swift",
    summary: "A local French study app for macOS. Read text from a photo, save vocabulary and practice listening with stories built around those words.",
    note: "The story agent checks each draft against the learner’s vocabulary. Repeated words count toward coverage every time, but each unfamiliar form counts only once against the new-word limit. LangGraph sends failed checks back to the writer for up to three attempts in total. This simulator uses hand-written substitutions instead of a model. It checks for 95% coverage and at most one new word.",
    revision: "79a7e8f0386f57c424c1d9b14cd9d9b6cb3aac53", file: "story.py"
  },
  {
    repo: "DesktopScreen", title: "DesktopScreen", group: "Embedded", stack: "ESP32 · C",
    image: "desktopscreen.jpg",
    summary: "A touch-controlled e-paper clock with weather, a focus timer and French flashcards.",
    note: "Refreshing all 200 × 200 pixels every second is unnecessary. The timer redraws changed regions, then refreshes the full panel after five partial updates. Slow refreshes skip missed seconds so the countdown stays current.",
    revision: "2a392bc5ad40289c731e18b664177b03b5880cd5", file: "main/app_main.c"
  },
  {
    repo: "industrial-b2b-ai-copilot", title: "Industrial B2B Copilot", group: "Applications", stack: "Python · FastAPI",
    image: "b2b-copilot.jpg",
    summary: "A workspace for comparing sonar specifications against the original supplier datasheets.",
    note: "A reviewer can check an extracted value against the exact page and quotation before approving it. The comparison keeps conflicting citations visible and flags gaps in reviewed evidence.",
    revision: "78be53a04ab8edf899e90ea38b07d01caea10c4c", file: "apps/api/app/main.py"
  },
  {
    repo: "WAVE", title: "WAVE", group: "Embedded", stack: "Raspberry Pi · Python",
    image: "hand_gesture.jpeg",
    summary: "A gesture interface for lights and audio that follows you as you move.",
    note: "The camera rides on a two-axis mount. Two PID controllers use the distance from the image center to adjust pan and tilt, with limits on servo travel.",
    revision: "57ae3361ae4800937911ba18d1d04d831dfe56d0", file: "wave_function.py"
  },
  {
    repo: "3DViewer", title: "Point cloud & GIS viewer", group: "Applications", stack: "React · GeoJSON",
    image: "3dpc.png",
    summary: "A browser workspace for inspecting 3D point clouds and 2D map features.",
    note: "Separate import paths handle XYZ and PCD point data and GeoJSON features. The point loader checks for invalid lines and reports an empty data set before rendering.",
    revision: "501c5d23810fe6cedb4c8d4fc05bbd4f44965b6e", file: "src/App.js"
  },
  {
    repo: "MyReactor", title: "MyReactor", group: "Systems", stack: "C++ · Linux",
    image: "mmorpg.png",
    summary: "A TCP server framework that separates accepting connections from processing socket events.",
    note: "The main event loop owns the acceptor. A thread pool runs additional event loops that watch sockets with epoll, so each new client can share an existing worker.",
    revision: "3524c807f30ec9e80e8a2e86c368e2ab9325f03f", file: "TcpServer.cpp"
  },
  {
    repo: "myRTOS", title: "myRTOS", group: "Systems", stack: "C · Arm Cortex-M3",
    image: "rtos.jpg",
    summary: "A real-time executive for the LPC1768 board, built for Waterloo’s ECE 350 lab.",
    note: "The kernel keeps task state in control blocks. The scheduler chooses the next task in C and hands the context switch to Arm assembly.",
    revision: "1d3d39e4ddd0c175783c2ccbb4e8ba114cc3e459", file: "RTX-App/src/kernel/k_task.c"
  },
  {
    repo: "CPU", title: "Pipelined CPU", group: "Embedded", stack: "Verilog · ECE 320",
    image: "cpu.jpeg",
    summary: "A processor design that handles dependencies between overlapping instructions.",
    note: "Forwarding logic selects values from later pipeline stages. When an instruction needs to wait, the stall signal holds the program counter.",
    revision: "ccd96a6aabb37422b3b733d7aa916776f30d9192", file: "project/pd6/design/code/pd.v"
  },
  {
    repo: "MIT6.824", title: "MapReduce coordinator", group: "Systems", stack: "Go · MIT 6.824 labs",
    image: "mit.jpg",
    summary: "A distributed computing lab exploring how a job can continue when a worker stops responding.",
    note: "The coordinator gives a worker ten seconds to complete a task. A timeout loop puts expired assignments back on a Go channel for another worker to pick up.",
    revision: "4d4151722e8817512e59f514dfff9f900f247329", file: "src/mr/coordinator.go"
  }
];
