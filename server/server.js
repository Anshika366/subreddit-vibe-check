const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;

// --------------------------------------------------
// Middleware
// --------------------------------------------------

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());

// --------------------------------------------------
// Demo Reddit Posts
// --------------------------------------------------
// Temporary fallback because Reddit Data API access
// is currently pending.
// These are clearly labelled as DEMO DATA in the UI.
// --------------------------------------------------

const demoPosts = [
  {
    id: "demo01",
    title: "JavaScript is getting better every year",
    author: "frontend_dev",
    score: 245,
    comments: 42,
  },
  {
    id: "demo02",
    title: "I finally built my first React application!",
    author: "react_beginner",
    score: 189,
    comments: 31,
  },
  {
    id: "demo03",
    title: "This new JavaScript feature is amazing",
    author: "code_lover",
    score: 156,
    comments: 28,
  },
  {
    id: "demo04",
    title: "Why is my JavaScript code so frustrating?",
    author: "beginner_dev",
    score: 98,
    comments: 19,
  },
  {
    id: "demo05",
    title: "I hate debugging this JavaScript error",
    author: "bug_hunter",
    score: 87,
    comments: 15,
  },
  {
    id: "demo06",
    title: "Great tips for writing cleaner JavaScript",
    author: "clean_code",
    score: 221,
    comments: 37,
  },
  {
    id: "demo07",
    title: "JavaScript performance optimization guide",
    author: "performance_dev",
    score: 176,
    comments: 24,
  },
  {
    id: "demo08",
    title: "My first open source project is finally live",
    author: "opensource_dev",
    score: 312,
    comments: 53,
  },
  {
    id: "demo09",
    title: "The worst bug I have ever encountered",
    author: "bug_hunter",
    score: 74,
    comments: 22,
  },
  {
    id: "demo10",
    title: "React and JavaScript make frontend development fun",
    author: "frontend_dev",
    score: 201,
    comments: 34,
  },
  {
    id: "demo11",
    title: "I love building projects with React",
    author: "react_fan",
    score: 288,
    comments: 45,
  },
  {
    id: "demo12",
    title: "This error completely ruined my day",
    author: "tired_dev",
    score: 91,
    comments: 17,
  },
  {
    id: "demo13",
    title: "Amazing tutorial for beginners",
    author: "teacher_dev",
    score: 342,
    comments: 61,
  },
  {
    id: "demo14",
    title: "CSS layouts are surprisingly frustrating",
    author: "css_user",
    score: 112,
    comments: 26,
  },
  {
    id: "demo15",
    title: "I finally fixed my production bug!",
    author: "happy_dev",
    score: 267,
    comments: 39,
  },
  {
    id: "demo16",
    title: "What is the best way to learn JavaScript?",
    author: "learning_dev",
    score: 154,
    comments: 48,
  },
  {
    id: "demo17",
    title: "My website looks terrible on mobile",
    author: "web_beginner",
    score: 83,
    comments: 21,
  },
  {
    id: "demo18",
    title: "Fantastic new developer tools",
    author: "tool_explorer",
    score: 231,
    comments: 33,
  },
  {
    id: "demo19",
    title: "I am tired of fixing the same bug",
    author: "developer_one",
    score: 73,
    comments: 14,
  },
  {
    id: "demo20",
    title: "Building websites is so much fun",
    author: "web_creator",
    score: 203,
    comments: 29,
  },
  {
    id: "demo21",
    title: "This framework is incredible",
    author: "framework_fan",
    score: 198,
    comments: 32,
  },
  {
    id: "demo22",
    title: "Why does this code keep breaking?",
    author: "frustrated_dev",
    score: 67,
    comments: 18,
  },
  {
    id: "demo23",
    title: "Useful JavaScript tricks everyone should know",
    author: "tips_dev",
    score: 274,
    comments: 41,
  },
  {
    id: "demo24",
    title: "I made my first portfolio website!",
    author: "new_developer",
    score: 316,
    comments: 55,
  },
  {
    id: "demo25",
    title: "Debugging can be extremely annoying",
    author: "debug_dev",
    score: 95,
    comments: 20,
  },
  {
    id: "demo26",
    title: "This React component works perfectly",
    author: "component_dev",
    score: 187,
    comments: 27,
  },
  {
    id: "demo27",
    title: "I dislike unnecessary JavaScript complexity",
    author: "simple_code",
    score: 128,
    comments: 30,
  },
  {
    id: "demo28",
    title: "Amazing open source contribution",
    author: "oss_contributor",
    score: 355,
    comments: 63,
  },
  {
    id: "demo29",
    title: "My deployment failed again",
    author: "deployment_dev",
    score: 81,
    comments: 22,
  },
  {
    id: "demo30",
    title: "Frontend development is awesome",
    author: "frontend_fan",
    score: 247,
    comments: 36,
  },
  {
    id: "demo31",
    title: "Best coding resources for beginners",
    author: "resource_dev",
    score: 301,
    comments: 49,
  },
  {
    id: "demo32",
    title: "I hate when npm packages stop working",
    author: "npm_user",
    score: 116,
    comments: 25,
  },
  {
    id: "demo33",
    title: "React makes UI development much easier",
    author: "ui_developer",
    score: 219,
    comments: 38,
  },
  {
    id: "demo34",
    title: "This bug took me five hours to solve",
    author: "debugger",
    score: 88,
    comments: 19,
  },
  {
    id: "demo35",
    title: "Wonderful project idea for developers",
    author: "idea_creator",
    score: 278,
    comments: 44,
  },
  {
    id: "demo36",
    title: "Why is CSS sometimes so difficult?",
    author: "style_dev",
    score: 109,
    comments: 23,
  },
  {
    id: "demo37",
    title: "I built something I am really proud of",
    author: "proud_dev",
    score: 334,
    comments: 57,
  },
  {
    id: "demo38",
    title: "JavaScript errors are driving me crazy",
    author: "error_dev",
    score: 77,
    comments: 18,
  },
  {
    id: "demo39",
    title: "A brilliant way to organize React components",
    author: "architecture_dev",
    score: 225,
    comments: 35,
  },
  {
    id: "demo40",
    title: "My code is a complete mess right now",
    author: "messy_dev",
    score: 64,
    comments: 16,
  },
  {
    id: "demo41",
    title: "Learning to code has been an amazing journey",
    author: "learner",
    score: 241,
    comments: 40,
  },
  {
    id: "demo42",
    title: "I cannot understand this JavaScript error",
    author: "confused_dev",
    score: 71,
    comments: 29,
  },
  {
    id: "demo43",
    title: "The developer community is incredibly helpful",
    author: "community_member",
    score: 326,
    comments: 52,
  },
  {
    id: "demo44",
    title: "My app crashed right before the demo",
    author: "demo_dev",
    score: 69,
    comments: 24,
  },
  {
    id: "demo45",
    title: "Fantastic React project architecture",
    author: "react_architect",
    score: 291,
    comments: 47,
  },
  {
    id: "demo46",
    title: "I am frustrated with dependency conflicts",
    author: "package_dev",
    score: 93,
    comments: 21,
  },
  {
    id: "demo47",
    title: "This coding challenge was really enjoyable",
    author: "challenge_dev",
    score: 184,
    comments: 26,
  },
  {
    id: "demo48",
    title: "The documentation for this library is confusing",
    author: "docs_reader",
    score: 102,
    comments: 31,
  },
  {
    id: "demo49",
    title: "I successfully deployed my first application!",
    author: "deployment_success",
    score: 367,
    comments: 68,
  },
  {
    id: "demo50",
    title: "Building this project has been a great experience",
    author: "project_builder",
    score: 255,
    comments: 43,
  },
];

// --------------------------------------------------
// Health check
// --------------------------------------------------

app.get("/", (req, res) => {
  res.json({
    message: "Subreddit Vibe Check backend is running",
    mode: "demo",
  });
});

// --------------------------------------------------
// Hot posts endpoint
// --------------------------------------------------

app.get("/api/reddit/hot", async (req, res) => {
  try {
    const subreddit = req.query.subreddit?.trim();

    if (!subreddit) {
      return res.status(400).json({
        error: "Subreddit name is required.",
      });
    }

    // ------------------------------------------------
    // DEMO MODE
    // ------------------------------------------------

    const posts = demoPosts.map((post) => ({
      ...post,
      url: `https://www.reddit.com/r/${encodeURIComponent(subreddit)}/`,
    }));

    return res.json({
      subreddit,
      count: posts.length,
      demo: true,
      posts,
    });
  } catch (error) {
    console.error("Server error:", error);

    return res.status(500).json({
      error: "Something went wrong.",
    });
  }
});

// --------------------------------------------------
// Start server
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);

  console.log("Mode: DEMO");
});
