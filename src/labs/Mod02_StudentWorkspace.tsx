import React, { useState } from "react";

type BranchFilter = "All" | "CSE" | "ISE";

interface Student {
  rollNo: string;
  name: string;
  branch: "CSE" | "ISE";
  cgpa: number;
  semester: number;
  email: string;
  credits: number;
}

const STUDENTS: Student[] = [
  {
    rollNo: "1SJ24CS001",
    name: "Aarav",
    branch: "CSE",
    cgpa: 8.9,
    semester: 4,
    email: "aarav.cs001@college.edu",
    credits: 84,
  },
  {
    rollNo: "1SJ24CS014",
    name: "Diya",
    branch: "CSE",
    cgpa: 9.3,
    semester: 4,
    email: "diya.cs014@college.edu",
    credits: 86,
  },
  {
    rollNo: "1SJ24IS007",
    name: "Rohan",
    branch: "ISE",
    cgpa: 8.5,
    semester: 4,
    email: "rohan.is007@college.edu",
    credits: 82,
  },
  {
    rollNo: "1SJ24IS019",
    name: "Meera",
    branch: "ISE",
    cgpa: 9.1,
    semester: 4,
    email: "meera.is019@college.edu",
    credits: 84,
  },
];

const BRANCH_OPTIONS: BranchFilter[] = ["All", "CSE", "ISE"];

export const Mod02_StudentWorkspace: React.FC = () => {
  // Step 2: Required state
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);
  const [branch, setBranch] = useState<BranchFilter>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Step 3: Dynamic address bar string
  const addressBarPath =
    selectedRollNo !== null
      ? `/students/${selectedRollNo}`
      : `/students?branch=${branch}`;

  const filteredStudents = STUDENTS.filter((student) => {
    const matchesBranch = branch === "All" || student.branch === branch;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q === "" ||
      student.name.toLowerCase().includes(q) ||
      student.rollNo.toLowerCase().includes(q);
    return matchesBranch && matchesQuery;
  });

  const activeStudent =
    selectedRollNo !== null
      ? STUDENTS.find((s) => s.rollNo === selectedRollNo) ?? null
      : null;

  const avgCgpa =
    filteredStudents.length > 0
      ? (
        filteredStudents.reduce((sum, s) => sum + s.cgpa, 0) / filteredStudents.length
      ).toFixed(2)
      : "0.00";

  const openList = (nextBranch?: BranchFilter) => {
    if (nextBranch) setBranch(nextBranch);
    setSelectedRollNo(null);
  };

  return (
    <div
      style={{
        border: "2px solid #0f172a",
        borderRadius: "12px",
        overflow: "hidden",
        backgroundColor: "#ffffff",
      }}
    >
      {/* Top Dark Bar with Address Bar */}
      <div
        style={{
          backgroundColor: "#0f172a",
          color: "#ffffff",
          padding: "10px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: "14px" }}>
          🎓 Student Directory App
        </div>

        <div
          style={{
            fontFamily: "Consolas, monospace",
            fontSize: "12.5px",
            color: "#38bdf8",
            backgroundColor: "#1e293b",
            border: "1px solid #334155",
            padding: "5px 12px",
            borderRadius: "8px",
          }}
        >
          portal.app<strong style={{ color: "#fde047" }}>{addressBarPath}</strong>
        </div>
      </div>

      {/* Control Bar: Branch Filter + Test Wrong Roll No (999) */}
      <div
        style={{
          backgroundColor: "#f8fafc",
          borderBottom: "1px solid #e2e8f0",
          padding: "10px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 800,
              color: "#64748b",
              textTransform: "uppercase",
              marginRight: "4px",
            }}
          >
            Branch:
          </span>

          {BRANCH_OPTIONS.map((option) => {
            const isActive = selectedRollNo === null && branch === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => openList(option)}
                style={{
                  padding: "6px 13px",
                  borderRadius: "8px",
                  border: isActive ? "2px solid #2563eb" : "1px solid #cbd5e1",
                  backgroundColor: isActive ? "#2563eb" : "#ffffff",
                  color: isActive ? "#ffffff" : "#334155",
                  fontWeight: 700,
                  fontSize: "12.5px",
                  cursor: "pointer",
                }}
              >
                {option}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSelectedRollNo("999")}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: selectedRollNo === "999" ? "2px solid #dc2626" : "1px solid #fca5a5",
            backgroundColor: selectedRollNo === "999" ? "#dc2626" : "#fef2f2",
            color: selectedRollNo === "999" ? "#ffffff" : "#b91c1c",
            fontWeight: 700,
            fontSize: "12px",
            cursor: "pointer",
          }}
        >
          ⚠️ Test Wrong Roll No (999)
        </button>
      </div>

      {/* Main Content Area */}
      <div style={{ padding: "18px", backgroundColor: "#ffffff" }}>
        {selectedRollNo === null ? (
          /* 1. LIST PAGE (/students?branch=All|CSE|ISE) */
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: "16px", color: "#0f172a" }}>
                  📋 Students Directory ({filteredStudents.length})
                </h3>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
                  Average CGPA: <strong style={{ color: "#2563eb" }}>{avgCgpa}</strong> • Click any card for details
                </div>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or roll no..."
                style={{
                  padding: "7px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "12.5px",
                  minWidth: "200px",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "12px",
              }}
            >
              {filteredStudents.map((student) => {
                const isCse = student.branch === "CSE";
                return (
                  <button
                    key={student.rollNo}
                    type="button"
                    onClick={() => setSelectedRollNo(student.rollNo)}
                    style={{
                      textAlign: "left",
                      padding: "14px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: isCse ? "#f8faff" : "#faf5ff",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Consolas, monospace",
                          fontSize: "11.5px",
                          fontWeight: 700,
                          color: "#2563eb",
                          backgroundColor: "#eff6ff",
                          padding: "2px 8px",
                          borderRadius: "999px",
                          border: "1px solid #bfdbfe",
                        }}
                      >
                        {student.rollNo}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          color: isCse ? "#1d4ed8" : "#6d28d9",
                          backgroundColor: isCse ? "#dbeafe" : "#ede9fe",
                          padding: "2px 8px",
                          borderRadius: "6px",
                        }}
                      >
                        {student.branch}
                      </span>
                    </div>

                    <div style={{ fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>
                      {student.name}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "12.5px",
                        color: "#334155",
                        borderTop: "1px dashed #cbd5e1",
                        paddingTop: "8px",
                      }}
                    >
                      <span>
                        CGPA: <strong style={{ color: "#0f172a" }}>{student.cgpa}</strong>
                      </span>
                      <span style={{ fontWeight: 700, color: "#2563eb" }}>
                        View Details →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : activeStudent ? (
          /* 2. DETAIL PAGE (/students/:rollNo) */
          <div
            style={{
              backgroundColor: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: "10px",
              padding: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "14px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "Consolas, monospace",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#2563eb",
                  }}
                >
                  /students/{activeStudent.rollNo}
                </div>
                <h3 style={{ margin: "4px 0 0 0", fontSize: "20px", color: "#0f172a" }}>
                  👤 {activeStudent.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => openList()}
                style={{
                  padding: "7px 14px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  backgroundColor: "#ffffff",
                  color: "#0f172a",
                  fontWeight: 700,
                  fontSize: "12.5px",
                  cursor: "pointer",
                }}
              >
                ← Back to Students
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                gap: "10px",
                marginBottom: "14px",
              }}
            >
              <div style={{ backgroundColor: "#ffffff", borderRadius: "8px", padding: "10px 12px", border: "1px solid #dbeafe" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b" }}>ROLL NUMBER</div>
                <div style={{ fontFamily: "Consolas, monospace", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>
                  {activeStudent.rollNo}
                </div>
              </div>

              <div style={{ backgroundColor: "#ffffff", borderRadius: "8px", padding: "10px 12px", border: "1px solid #dbeafe" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b" }}>BRANCH</div>
                <div style={{ fontWeight: 800, color: "#2563eb", marginTop: "2px" }}>
                  {activeStudent.branch}
                </div>
              </div>

              <div style={{ backgroundColor: "#ffffff", borderRadius: "8px", padding: "10px 12px", border: "1px solid #dbeafe" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b" }}>CGPA</div>
                <div style={{ fontWeight: 800, color: "#15803d", marginTop: "2px" }}>
                  {activeStudent.cgpa} / 10.0
                </div>
              </div>

              <div style={{ backgroundColor: "#ffffff", borderRadius: "8px", padding: "10px 12px", border: "1px solid #dbeafe" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b" }}>SEMESTER &amp; CREDITS</div>
                <div style={{ fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>
                  Sem {activeStudent.semester} • {activeStudent.credits} Cr
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                padding: "10px 12px",
                border: "1px solid #dbeafe",
                fontSize: "13px",
                color: "#334155",
              }}
            >
              <strong>Academic Email:</strong> {activeStudent.email}
            </div>
          </div>
        ) : (
          /* 3. NOT FOUND / WRONG ROLL NO SCREEN */
          <div
            style={{
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: "10px",
              padding: "18px",
            }}
          >
            <h3 style={{ margin: "0 0 6px 0", color: "#991b1b" }}>
              ❌ Student Not Found
            </h3>
            <p style={{ margin: "0 0 14px 0", fontSize: "13.5px", color: "#7f1d1d" }}>
              No student record exists for roll number{" "}
              <code style={{ fontWeight: 700 }}>{selectedRollNo}</code>.
            </p>
            <button
              type="button"
              onClick={() => openList()}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#dc2626",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              ← Back to Students
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Mod02_StudentWorkspace;