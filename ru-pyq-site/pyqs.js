/**
 * Ranchi University PYQ - Single Source of Truth
 * ----------------------------------------------
 * Saara course data sirf isi file me hai.
 *
 * Naya paper: PYQS me ek object add karein:
 * { course: "B.Com", semester: 3, subject: "Cost Accounting", year: 2024, link: "https://drive.google.com/file/d/YOUR_FILE_ID/view" }
 * `course` ka naam COURSES ke `name` se exactly match hona chahiye.
 *
 * Naya course: COURSES me { name, description } add karein.
 */

const COURSES = [
  // { name: "B.Sc Information Technology", description: "Programming, DBMS, OS, Networks & Web Tech." },
  { name: "B.Sc Computer Science", description: "Core Computer Science, Digital Logic, Algorithms, Theory & Networking." },
  // { name: "B.Com", description: "Accounting, Business Law, Income Tax, Auditing & Financial Management." },
  // { name: "B.A", description: "History, Political Science, Economics, Polity & English Literature." },
  // { name: "B.Sc (General)", description: "Physics, Chemistry, Mathematics & Botany general stream papers." }
];

const QUICK_SEARCHES = ["Operating System", "Sem 3", "2024"];

const PYQS = [
  // ==================== B.Sc Computer Science ====================
  // 2024-27
  // Semester 1 - 2024
  // { course: "B.Sc Computer Science", semester: 1, subject: "Digital Logic & Computer Design", year: 2024, link: "https://drive.google.com/file/d/1RU_BSCCS_S1_DL_2024/view" },

  // Semester 2 - 2024
  { course: "B.Sc Computer Science", semester: 2, subject: "MATHS", year: 2024, link: "https://drive.google.com/file/d/1R7g4E6ZW7UP61az-t2Mxvax7lNRyd9Kz/view?usp=drive_link" },

  { course: "B.Sc Computer Science", semester: 2, subject: "DESCRETE MATHEMATICS", year: 2024, link: "https://drive.google.com/file/d/1nQSZxxURVBnLgINUpxWUqn_-DnVIfuSV/view?usp=drive_link" },

  { course: "B.Sc Computer Science", semester: 2, subject: "PHYSICS", year: 2024, link: "https://drive.google.com/file/d/17tbtx6OzqoioasDcM9QID8aEnqw9IUHB/view?usp=drive_link" },

  { course: "B.Sc Computer Science", semester: 2, subject: "JAVA", year: 2024, link: "https://drive.google.com/file/d/1Hxxkfgw7ej780i1AuIowMXhYMRDM5rWm/view?usp=drive_link" },


  // Semester 3 - 2024
  // { course: "B.Sc Computer Science", semester: 3, subject: "Computer Networking", year: 2024, link: "https://drive.google.com/file/d/15sklnVglStf36XbiG1_8p4Pe2kg9OLH3/view?usp=drive_link" },

  // Semester 4 - 2024
  // { course: "B.Sc Computer Science", semester: 4, subject: "Design & Analysis of Algorithms", year: 2024, link: "https://drive.google.com/file/d/1RU_BSCCS_S4_DAA_2024/view" },

  // Semester 5 - 2024
  // { course: "B.Sc Computer Science", semester: 5, subject: "Theory of Computation", year: 2024, link: "https://drive.google.com/file/d/1RU_BSCCS_S5_TOC_2024/view" },

  // Semester 6 - 2024
  // { course: "B.Sc Computer Science", semester: 6, subject: "Artificial Intelligence", year: 2024, link: "https://drive.google.com/file/d/1RU_BSCCS_S6_AI_2024/view" },



  // 2023-26
  // Semester 1 - 2023
  // { course: "B.Sc Computer Science", semester: 1, subject: "Digital Logic & Computer Design", year: 2023, link: "https://drive.google.com/file/d/1RU_BSCCS_S1_DL_2023/view" },

  // Semester 2 - 2023
  { course: "B.Sc Computer Science", semester: 2, subject: "JAVA", year: 2023, link: "https://drive.google.com/file/d/1rEZGHVn8S-kvoDHL4Vr0IFnwwjkqVRRL/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "DESCRETE MATHEMATICS", year: 2023, link: "https://drive.google.com/file/d/1SWAsn12tW5XJ2Pvu65zm2xYQoh1Rk0Rj/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "AECC ENGLISH", year: 2023, link: "https://drive.google.com/file/d/1KgdvtFjC3ReKy0Psvcq5hOEyXKXw1t-u/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "MATHS (GE)", year: 2023, link: "https://drive.google.com/file/d/1Q4UAjPtS-82izK8PP7bWERdmsmaFONly/view?usp=drive_link" },

  // Semester 3 - 2023
  // { course: "B.Sc Computer Science", semester: 3, subject: "Computer Networking", year: 2023, link: "https://drive.google.com/file/d/1DlGjxHhaVn2nigSKAGSxmSsZYXSU_TzR/view?usp=drive_link" },

  // Semester 4 - 2023
  // { course: "B.Sc Computer Science", semester: 4, subject: "Design & Analysis of Algorithms", year: 2023, link: "https://drive.google.com/file/d/1RU_BSCCS_S4_DAA_2023/view" },

  // Semester 5 - 2023
  // { course: "B.Sc Computer Science", semester: 5, subject: "Theory of Computation", year: 2023, link: "https://drive.google.com/file/d/1RU_BSCCS_S5_TOC_2023/view" },

  // Semester 6 - 2023
  // { course: "B.Sc Computer Science", semester: 6, subject: "Artificial Intelligence", year: 2023, link: "https://drive.google.com/file/d/1RU_BSCCS_S6_AI_2023/view" },


  // 2022-25
  // Semester 1 - 2022
  // { course: "B.Sc Computer Science", semester: 1, subject: "Digital Logic & Computer Design", year: 2022, link: "https://drive.google.com/file/d/1RU_BSCCS_S1_DL_2022/view" },

  // Semester 2 - 2022
  { course: "B.Sc Computer Science", semester: 2, subject: "JAVA", year: 2022, link: "https://drive.google.com/file/d/1zmQLxbzXyzsu73y8xiBK5TAQZUb8for4/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "DESCRETE MATHEMATICS", year: 2022, link: "https://drive.google.com/file/d/1ILaDgxwypOHhj5FXOXsAWRrMU6XNKFFl/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "AECC ENGLISH", year: 2022, link: "https://drive.google.com/file/d/1eDlY4oW7vWVJM6En6sLKSn3FwnPuWeTe/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "MATHS (GE)", year: 2022, link: "https://drive.google.com/file/d/1RlmuWbFsdka6wqhySCjW1kXolHhQLX1W/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 2, subject: "PHYSICS (GE)", year: 2022, link: "https://drive.google.com/file/d/1E3by0G8iBelT7g0G2Ljw3RqNyUQ9JT3T/view?usp=drive_link" },

  // Semester 3 - 2022
  { course: "B.Sc Computer Science", semester: 3, subject: "ELEMENTRY", year: 2022, link: "https://drive.google.com/file/d/13P0Hu7Tyatfs92yFhOGCVHgns7ttLVS1/view?usp=drive_link" },
  // { course: "B.Sc Computer Science", semester: 3, subject: "MATHS", year: 2022, link: "https://drive.google.com/file/d/1LMUugwx84wn7xenY1MPVfXRaYHjZKaun/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "Computer Networking", year: 2022, link: "https://drive.google.com/file/d/1DlGjxHhaVn2nigSKAGSxmSsZYXSU_TzR/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "OPERATING SYSTEMS", year: 2022, link: "https://drive.google.com/file/d/1Vf90Fg6FICBPvZelYFJUWZYXbRhGRoAs/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "PHYSICS", year: 2022, link: "https://drive.google.com/file/d/1vZGsPmWOOkTa7yiBRhziMxaFbiOqmEHD/view?usp=drive_link" },

  // Semester 4 - 2022
  // { course: "B.Sc Computer Science", semester: 4, subject: "Design & Analysis of Algorithms", year: 2022, link: "https://drive.google.com/file/d/1RU_BSCCS_S4_DAA_2022/view" },

  // Semester 5 - 2022
  // { course: "B.Sc Computer Science", semester: 5, subject: "Theory of Computation", year: 2022, link: "https://drive.google.com/file/d/1RU_BSCCS_S5_TOC_2022/view" },

  // Semester 6 - 2022
  // { course: "B.Sc Computer Science", semester: 6, subject: "Artificial Intelligence", year: 2022, link: "https://drive.google.com/file/d/1RU_BSCCS_S6_AI_2022/view" },


  // 2021-24
  // Semester 1 - 2021
  // { course: "B.Sc Computer Science", semester: 1, subject: "Digital Logic & Computer Design", year: 2021, link: "https://drive.google.com/file/d/1RU_BSCCS_S1_DL_2021/view" },

  // Semester 2 - 2021
  // { course: "B.Sc Computer Science", semester: 2, subject: "PHYSICS (GE)", year: 2021, link: "https://drive.google.com/file/d/1cHlLxtFBG2oPf1cM2UH-h2JucPck0LcW/view?usp=drive_link" },

  // Semester 3 - 2021
  { course: "B.Sc Computer Science", semester: 3, subject: "DSA", year: 2021, link: "https://drive.google.com/file/d/12zuOXE9zv-v-Cn88gFx80xoGhnOQukBd/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "PHYSICS (GE)", year: 2021, link: "https://drive.google.com/file/d/1cHlLxtFBG2oPf1cM2UH-h2JucPck0LcW/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "MATHS", year: 2021, link: "https://drive.google.com/file/d/1jtkeZ4Bfdt3e9-P8FA_w1eNehGvj83do/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "NETWORKING", year: 2021, link: "https://drive.google.com/file/d/15sklnVglStf36XbiG1_8p4Pe2kg9OLH3/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "OPERATING SYSTEMS", year: 2021, link: "https://drive.google.com/file/d/122LmoO1hjLEpXfU5XUdl8CuzCeMiHVV5/view?usp=drive_link" },
  { course: "B.Sc Computer Science", semester: 3, subject: "PHYSICS (GE)", year: 2021, link: "https://drive.google.com/file/d/1OFKpI1ZbooLe2NfTAN84iAhM-JK9WJMg/view?usp=drive_link" },

  // Semester 5 - 2021
  // { course: "B.Sc Computer Science", semester: 5, subject: "Theory of Computation", year: 2021, link: "https://drive.google.com/file/d/1RU_BSCCS_S5_TOC_2021/view" },



  // { course: "B.Sc Computer Science", semester: 2, subject: "PHYSICS (GE)", year: 2023, link: "https://drive.google.com/file/d/1RU_BSCCS_S2_CPP_2023/view" },
  // { course: "B.Sc Computer Science", semester: 2, subject: "PHYSICS (GE)", year: 2022, link: "https://drive.google.com/file/d/1RU_BSCCS_S2_CPP_2022/view" },
  // ==================== B.Com ====================

  // ==================== B.A ====================

  // ==================== B.Sc (General) ====================
];