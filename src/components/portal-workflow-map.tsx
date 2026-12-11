import { GraduationCap, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/components/motion";

const portalRoles = [
  { key: "administrator", label: "Administrator", icon: ShieldCheck },
  { key: "teacher", label: "Teacher", icon: Users },
  { key: "student", label: "Student", icon: GraduationCap },
] as const;

const workflow = [
  { title: "Set up the institute", administrator: ["Complete institute profile and settings", "Add teachers and create modules and batches"], teacher: ["Receive teacher account", "Review assigned modules in My Batches"], student: [] },
  { title: "Enrol students", administrator: ["Register a student", "Generate a student QR card", "Assign the student to the right batch"], teacher: ["See enrolment in the student roster"], student: ["Access the student account and QR card", "Find the enrolled subject in My Modules"] },
  { title: "Schedule and run classes", administrator: ["Create the class and set its date and time", "Add online meeting or physical classroom details"], teacher: ["Check the teaching schedule", "Review the meeting or classroom details"], student: ["Check the timetable", "Join the online class or find the classroom"] },
  { title: "Record attendance", administrator: ["Scan the student’s QR card or find the student manually", "Confirm the class and save the attendance record"], teacher: [], student: ["Review recorded attendance"] },
  { title: "Share class materials and notices", administrator: ["Select an audience and publish a notice"], teacher: ["Upload notes and share class resources", "Read institute notices and publish batch announcements"], student: ["Download notes and open shared resources", "Read institute and batch announcements"] },
  { title: "Record tuition fees", administrator: ["Record payments and generate receipts", "Review the remaining balance"], teacher: [], student: ["See payment history and outstanding fees", "Open available receipts"] },
  { title: "Review salaries and institute finances", administrator: ["Calculate and record teacher payments", "Review income, expenses and outstanding fees"], teacher: ["Review teacher payment records"], student: [] },
  { title: "Review activity", administrator: ["Review enrolment and attendance reports", "Compare revenue and expenses to assess institute performance"], teacher: [], student: ["Review and update My Profile"] },
];

export function PortalWorkflowMap() {
  return <section id="workspace-flow" className="section inner-flow-section" aria-labelledby="workspace-flow-title">
    <div className="shell">
      <Reveal className="inner-section-heading">
        <h2 id="workspace-flow-title">How the three portals work together</h2>
        <p>Follow the handoffs from setting up the institute to running classes and reviewing results.</p>
      </Reveal>
      <div className="inner-onboarding" aria-label="Workspace setup sequence">
        <ol><li>Register the institute</li><li>Select a package</li><li>Create the admin account</li><li>Open the Tudy workspace</li></ol>
      </div>
      <div className="inner-flow-legend" aria-hidden="true">
        {portalRoles.map(({key,label,icon:Icon}) => <span key={key}><Icon size={19} />{label}</span>)}
      </div>
      <ol className="inner-flow-map">
        {workflow.map((stage) => <li key={stage.title}>
          <h3>{stage.title}</h3>
          <div className="inner-flow-lanes">
            {portalRoles.map(({key,label,icon:Icon}) => stage[key].length > 0 && <div className="inner-flow-lane" data-role={key} key={key}>
              <h4><Icon size={16} aria-hidden />{label}</h4>
              <ul>{stage[key].map((activity) => <li key={activity}>{activity}</li>)}</ul>
            </div>)}
          </div>
        </li>)}
      </ol>
    </div>
  </section>;
}
