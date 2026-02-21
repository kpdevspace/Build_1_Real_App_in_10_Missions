const curriculum = [
  {
    label: "ภาพรวมหลักสูตร SwiftUI",
    path: "../README.md",
  },
  {
    label: "Syllabus 10 Weeks",
    path: "../curriculum/SYLLABUS_10_WEEKS.md",
  },
  {
    label: "Teacher Checklist",
    path: "../curriculum/TEACHER_CHECKLIST.md",
  },
  {
    label: "Rubric",
    path: "../curriculum/RUBRIC.md",
  },
];

const missions = [
  {
    id: "mission-01",
    title: "ภารกิจ 1: Hello App + UI พื้นฐาน",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-01/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-01/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-02",
    title: "ภารกิจ 2: State & Interaction",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-02/TEACHER_GUIDE.md",
      },
    ],
  },
  {
    id: "mission-03",
    title: "ภารกิจ 3: List + CRUD เบื้องต้น",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-03/TEACHER_GUIDE.md",
      },
    ],
  },
  {
    id: "mission-04",
    title: "ภารกิจ 4: Navigation & App Structure",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-04/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-04/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-05",
    title: "ภารกิจ 5: Data Persistence (SwiftData)",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-05/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-05/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-06",
    title: "ภารกิจ 6: Dashboard + Charts",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-06/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-06/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-07",
    title: "ภารกิจ 7: Networking + API",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-07/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-07/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-08",
    title: "ภารกิจ 8: Authentication Concept",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-08/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-08/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-09",
    title: "ภารกิจ 9: Notifications & Deadline Alerts",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-09/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-09/STUDENT_WORKSHEET.md",
      },
    ],
  },
  {
    id: "mission-10",
    title: "ภารกิจ 10: Polish + Demo Day",
    resources: [
      {
        label: "Teacher Guide",
        path: "../missions/mission-10/TEACHER_GUIDE.md",
      },
      {
        label: "Student Worksheet",
        path: "../missions/mission-10/STUDENT_WORKSHEET.md",
      },
    ],
  },
];

const instructorPack = [
  {
    title: "ชุดครูผู้สอน",
    items: [
      {
        label: "คู่มือ Instructor Pack",
        path: "../instructor-pack/README.md",
      },
    ],
  },
  {
    title: "แผนการสอน",
    items: [
      {
        label: "Lesson Plan 10 Sessions",
        path: "../instructor-pack/lesson-plans/LESSON_PLAN_10_SESSIONS.md",
      },
    ],
  },
  {
    title: "การประเมินผล",
    items: [
      {
        label: "Student Progress Sheet (CSV)",
        path: "../instructor-pack/assessment/STUDENT_PROGRESS_SHEET.csv",
      },
      {
        label: "Individual Rubric",
        path: "../instructor-pack/assessment/INDIVIDUAL_RUBRIC.md",
      },
    ],
  },
  {
    title: "Answer Keys",
    items: [
      {
        label: "Answer Key Summary",
        path: "../instructor-pack/answer-keys/ANSWER_KEY_SUMMARY.md",
      },
    ],
  },
  {
    title: "การจัดการชั้นเรียน",
    items: [
      {
        label: "Classroom Runbook",
        path: "../instructor-pack/ops/CLASSROOM_RUNBOOK.md",
      },
      {
        label: "Common Errors",
        path: "../instructor-pack/ops/COMMON_ERRORS.md",
      },
    ],
  },
];

const elements = {
  sidebar: document.getElementById("sidebarContent"),
  search: document.getElementById("searchInput"),
  clearSearch: document.getElementById("clearSearch"),
  title: document.getElementById("contentTitle"),
  meta: document.getElementById("contentMeta"),
  content: document.getElementById("content"),
  progress: document.getElementById("progressSummary"),
};

const progressKey = "swiftui-mission-progress";
let activePath = null;

const getProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(progressKey)) || {};
  } catch (error) {
    return {};
  }
};

const setProgress = (missionId, value) => {
  const progress = getProgress();
  progress[missionId] = value;
  localStorage.setItem(progressKey, JSON.stringify(progress));
  updateProgressSummary();
};

const updateProgressSummary = () => {
  const progress = getProgress();
  const completed = missions.filter((mission) => progress[mission.id]).length;
  elements.progress.textContent = `ความคืบหน้า: ${completed} / ${missions.length} ภารกิจ`;
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");

const parseInline = (text) => {
  const segments = text.split("`");
  return segments
    .map((segment, index) => {
      const safe = escapeHtml(segment);
      return index % 2 === 1 ? `<code>${safe}</code>` : safe;
    })
    .join("");
};

const renderMarkdown = (markdown) => {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let html = "";
  let inCode = false;
  let codeBuffer = [];
  let listType = null;
  let listItems = [];

  const flushList = () => {
    if (!listType) return;
    const items = listItems.map((item) => `<li>${item}</li>`).join("");
    html += `<${listType}>${items}</${listType}>`;
    listType = null;
    listItems = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCode) {
        html += `<pre><code>${escapeHtml(codeBuffer.join("\n"))}</code></pre>`;
        inCode = false;
        codeBuffer = [];
      } else {
        flushList();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeBuffer.push(line);
      continue;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.*)/);
    if (headingMatch) {
      flushList();
      const level = headingMatch[1].length;
      html += `<h${level}>${parseInline(headingMatch[2])}</h${level}>`;
      continue;
    }

    const unorderedMatch = line.match(/^[-*+]\s+(.*)/);
    if (unorderedMatch) {
      if (listType && listType !== "ul") {
        flushList();
      }
      listType = "ul";
      listItems.push(parseInline(unorderedMatch[1]));
      continue;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.*)/);
    if (orderedMatch) {
      if (listType && listType !== "ol") {
        flushList();
      }
      listType = "ol";
      listItems.push(parseInline(orderedMatch[1]));
      continue;
    }

    if (!trimmed) {
      flushList();
      continue;
    }

    flushList();
    html += `<p>${parseInline(line)}</p>`;
  }

  flushList();
  if (inCode && codeBuffer.length) {
    html += `<pre><code>${escapeHtml(codeBuffer.join("\n"))}</code></pre>`;
  }

  return html;
};

const renderCsv = (text) => {
  const rows = text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((row) => row.trim());

  if (!rows.length) {
    return "<p>ไม่มีข้อมูลในไฟล์ CSV</p>";
  }

  const data = rows.map((row) => row.split(","));
  const header = data[0];
  const body = data.slice(1);
  const headHtml = header.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("");
  const bodyHtml = body
    .map((row) => {
      const cells = row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");
  return `<table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table>`;
};

const renderText = (text) => `<pre>${escapeHtml(text)}</pre>`;

const loadResource = async (resource) => {
  activePath = resource.path;
  elements.title.textContent = resource.label;
  elements.meta.textContent = resource.path;
  elements.content.innerHTML = "<p>กำลังโหลดข้อมูล...</p>";

  try {
    const response = await fetch(resource.path);
    if (!response.ok) {
      throw new Error("ไม่พบไฟล์หรือไม่สามารถโหลดได้");
    }
    const text = await response.text();
    const lowerPath = resource.path.toLowerCase();

    if (lowerPath.endsWith(".md")) {
      elements.content.innerHTML = renderMarkdown(text);
    } else if (lowerPath.endsWith(".csv")) {
      elements.content.innerHTML = renderCsv(text);
    } else {
      elements.content.innerHTML = renderText(text);
    }

    renderSidebar(elements.search.value);
  } catch (error) {
    elements.content.innerHTML = `<p>เกิดข้อผิดพลาด: ${escapeHtml(error.message)}</p>`;
  }
};

const createSection = (title, items, query) => {
  const matches = items.filter((item) => {
    if (!query) return true;
    const haystack = `${item.label} ${item.path} ${title}`.toLowerCase();
    return haystack.includes(query);
  });

  if (!matches.length) return null;

  const section = document.createElement("div");
  section.className = "section";
  const heading = document.createElement("h3");
  heading.textContent = title;
  section.appendChild(heading);

  const list = document.createElement("div");
  list.className = "resource-list";

  matches.forEach((item) => {
    const button = document.createElement("button");
    button.className = "resource-btn";
    if (item.path === activePath) {
      button.classList.add("active");
    }
    button.type = "button";
    button.textContent = item.label;
    button.dataset.path = item.path;
    button.dataset.label = item.label;
    list.appendChild(button);
  });

  section.appendChild(list);
  return section;
};

const createMissionSection = (query) => {
  const section = document.createElement("div");
  section.className = "section";

  const heading = document.createElement("h3");
  heading.textContent = "ภารกิจ 1-10";
  section.appendChild(heading);

  const progress = getProgress();
  let hasAny = false;

  missions.forEach((mission) => {
    const queryLower = query.toLowerCase();
    const missionMatch = !query || mission.title.toLowerCase().includes(queryLower);
    const resourceMatches = mission.resources.filter((resource) => {
      if (missionMatch) return true;
      const haystack = `${resource.label} ${resource.path}`.toLowerCase();
      return haystack.includes(queryLower);
    });

    if (!resourceMatches.length) return;

    hasAny = true;
    const card = document.createElement("div");
    card.className = "mission";

    const header = document.createElement("label");
    header.className = "mission-header";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(progress[mission.id]);
    checkbox.addEventListener("change", () => {
      setProgress(mission.id, checkbox.checked);
    });

    const title = document.createElement("span");
    title.textContent = mission.title;
    header.appendChild(checkbox);
    header.appendChild(title);
    card.appendChild(header);

    const list = document.createElement("div");
    list.className = "resource-list";
    resourceMatches.forEach((resource) => {
      const button = document.createElement("button");
      button.className = "resource-btn";
      if (resource.path === activePath) {
        button.classList.add("active");
      }
      button.type = "button";
      button.textContent = resource.label;
      button.dataset.path = resource.path;
      button.dataset.label = `${mission.title} • ${resource.label}`;
      list.appendChild(button);
    });
    card.appendChild(list);
    section.appendChild(card);
  });

  return hasAny ? section : null;
};

const renderSidebar = (rawQuery = "") => {
  const query = rawQuery.trim().toLowerCase();
  elements.sidebar.innerHTML = "";

  const curriculumSection = createSection("ภาพรวมหลักสูตร", curriculum, query);
  if (curriculumSection) {
    elements.sidebar.appendChild(curriculumSection);
  }

  const missionSection = createMissionSection(query);
  if (missionSection) {
    elements.sidebar.appendChild(missionSection);
  }

  instructorPack.forEach((sectionData) => {
    const section = createSection(sectionData.title, sectionData.items, query);
    if (section) {
      elements.sidebar.appendChild(section);
    }
  });

  if (!elements.sidebar.children.length) {
    const empty = document.createElement("p");
    empty.textContent = "ไม่พบรายการที่ตรงกับคำค้นหา";
    empty.style.color = "rgba(255, 255, 255, 0.7)";
    elements.sidebar.appendChild(empty);
  }
};

elements.sidebar.addEventListener("click", (event) => {
  const button = event.target.closest(".resource-btn");
  if (!button) return;
  loadResource({
    label: button.dataset.label || button.textContent,
    path: button.dataset.path,
  });
});

elements.search.addEventListener("input", (event) => {
  renderSidebar(event.target.value);
});

elements.clearSearch.addEventListener("click", () => {
  elements.search.value = "";
  renderSidebar("");
  elements.search.focus();
});

updateProgressSummary();
renderSidebar("");
