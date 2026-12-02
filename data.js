/* Sample inbox data — edit or replace freely. */
const SEED = [
  {from:"Dean SENSE", subj:"Reminder – Expert Talk on Embedded Systems", prev:"Dear all, Greetings. As part of Energy Conservation Week, an expert talk on Embedded Systems is scheduled…", time:"1:59 PM", cat:"Updates", attach:null, body:`Dear all,

Greetings. As part of Energy Conservation Week, an expert talk on Embedded Systems is scheduled for tomorrow at 10:00 AM in the AB-1 Seminar Hall.

All students are encouraged to attend.

Regards,
Dean SENSE`},
  {from:"Dean SMEC", subj:"4th INTERNATIONAL CONFERENCE ON ADVANCED MANUFACTURING", prev:"Dear VITians, Greetings from SMEC! We are pleased to announce ICAMEMS-2026…", time:"1:25 PM", cat:"Updates", attach:"PDF · ICAMEMS-2026.pdf", body:`Dear VITians,

Greetings from SMEC! We are pleased to announce the 4th International Conference on Advanced Manufacturing (ICAMEMS-2026).

Please find the brochure attached.

Regards,
Dean SMEC`},
  {from:"Assistant Director – Clubs and Chapters", subj:"Mahabharata – Registrations Now Open | Epical Dramatics", prev:"Dear All, Greetings from Dhruva Club and Nritya Club! Registrations are now open for our flagship event…", time:"12:58 PM", cat:"Social", attach:"IMG · IMG-20260308-W…", body:`Dear All,

Greetings from Dhruva Club and Nritya Club! Registrations are now open for our flagship cultural event — Mahabharata.

Register before the deadline. Limited slots!

Regards,
Assistant Director – Clubs and Chapters`},
  {from:"Dean, SCOPE", subj:"Guest Lecture on AI & Machine Learning – 19 Feb 2026", prev:"Dear Students, We are pleased to announce a guest lecture on AI & ML by an industry expert…", time:"14 Feb", cat:"Primary", attach:null, body:`Dear Students,

We are pleased to announce a guest lecture on AI & Machine Learning on 19 Feb 2026 at 2:00 PM in the TT Auditorium.

Attendance is mandatory for all SCOPE students.

Regards,
Dean, SCOPE`},
  {from:"B S Chandana", subj:"Reg: Mentee Leave Permission", prev:"Dear Mam, I am requesting you to give permission to leave early due to health reasons…", time:"12 Feb", cat:"Primary", attach:null, body:`Dear Mam,

I am requesting you to give permission to leave early today due to health reasons. I have attached my medical note.

Thank you,
B S Chandana`},
  {from:"VIT-AP University", subj:"Semester Registration Confirmation", prev:"Your registration for Winter Semester 2025-26 has been confirmed. Please find the details below…", time:"12 Dec", cat:"Primary", attach:null, body:`Dear Student,

Your registration for Winter Semester 2025-26 has been confirmed. Please find the course list in the student portal.

Regards,
VIT-AP University`},
  {from:"Deputy Director International Relations", subj:"Fwd: Orientation sessions from University of Strathclyde", prev:"Kind attention: Students interested in 2+2 ITP programmes, orientation sessions are scheduled…", time:"13 Feb", cat:"Updates", attach:null, body:`Kind attention:

Students interested in 2+2 ITP programmes, orientation sessions from the University of Strathclyde are scheduled this week.

Details on the portal.

Regards,
Deputy Director, International Relations`},
  {from:"Coordinator Social Media Committee", subj:"VITOPIA 2026 Sports – Football YouTube Live Stream", prev:"Dear All, Welcome to VITOPIA 2026 football live coverage. Watch the finals live on our channel…", time:"13 Feb", cat:"Social", attach:null, body:`Dear All,

Welcome to VITOPIA 2026 football live coverage! Watch the finals live on our official YouTube channel.

Link in the portal.

Regards,
Coordinator, Social Media Committee`},
  {from:"Transport Manager", subj:"Delay in Arrivals of Route Buses on 13 Feb 2026", prev:"Dear Sir/Madam, It is intimated that all Route Buses will be delayed by 30 minutes…", time:"13 Feb", cat:"Updates", attach:null, body:`Dear Sir/Madam,

It is intimated that all Route Buses will be delayed by 30 minutes on 13 Feb 2026 due to road maintenance.

Plan your commute accordingly.

Regards,
Transport Manager`},
  {from:"Deputy Director, Student Welfare", subj:"VITopia 2026 – Pro Cultural Event Registration", prev:"Dear Students, Greetings from Student Welfare! Registrations for Pro Cultural events are now open…", time:"12 Feb", cat:"Primary", attach:null, body:`Dear Students,

Greetings from Student Welfare! Registrations for Pro Cultural events at VITopia 2026 are now open.

Register on the portal.

Regards,
Deputy Director, Student Welfare`},
  {from:"VITopia Convenor", subj:"VITopia 2026: Suspension of all sports activities", prev:"Dear all, This is to clarify that all SAC Gym activities will remain suspended during VITopia…", time:"12 Feb", cat:"Updates", attach:null, body:`Dear all,

This is to clarify that all SAC Gym activities will remain suspended during VITopia 2026 (12–15 Feb).

Regards,
VITopia Convenor`},
  {from:"Noreply-Finance VITAP", subj:"Collection of Passbook and ATM Debit Card", prev:"Dear All, As informed by the Branch Manager, passbooks and ATM cards are ready for collection…", time:"12 Feb", cat:"Updates", attach:null, body:`Dear All,

As informed by the Branch Manager, passbooks and ATM debit cards are ready for collection at the campus branch.

Carry your ID card.

Regards,
Finance Office`},
  {from:"Dean, VSB", subj:"Why VIT-AP School of Business MBA? – Next Gen Leaders", prev:"Respected All, Greetings from Team MBA! Discover our next-gen leadership program…", time:"12 Feb", cat:"Promotions", attach:null, body:`Respected All,

Greetings from Team MBA! Discover our next-gen leadership program at VIT-AP School of Business.

Applications open now.

Regards,
Dean, VSB`},
  {from:"GitHub", subj:"[GitHub] Please verify your email address", prev:"Hey there! Please verify your email address by clicking the link below…", time:"10 Feb", cat:"Updates", attach:null, body:`Hey there!

Please verify your email address by clicking the link in the original message.

Thanks,
The GitHub Team`},
  {from:"Prof. Ramesh Kumar", subj:"Assignment Submission Reminder", prev:"This is a reminder that your Data Structures assignment is due tomorrow at 11:59 PM…", time:"7 Feb", cat:"Primary", attach:null, body:`Dear Students,

This is a reminder that your Data Structures assignment is due tomorrow at 11:59 PM on the portal.

Late submissions will not be accepted.

Regards,
Prof. Ramesh Kumar`},
  {from:"Placement Cell VIT-AP", subj:"Infosys Campus Drive – Registration Open", prev:"Dear Students, Infosys will be visiting our campus for recruitment. Register before 8 Feb…", time:"5 Feb", cat:"Promotions", attach:null, body:`Dear Students,

Infosys will be visiting our campus for recruitment. Eligible branches: CSE, ECE, EEE.

Register before 8 Feb on the placement portal.

Regards,
Placement Cell`},
  {from:"Library VIT-AP", subj:"Overdue Book Return Notice", prev:"Dear Student, This is a reminder that the following book(s) are overdue. Please return them…", time:"3 Feb", cat:"Updates", attach:null, body:`Dear Student,

This is a reminder that the following book(s) are overdue. Please return them to avoid a fine.

Regards,
Library VIT-AP`},
  {from:"Exam Cell VIT-AP", subj:"CAT-1 Examination Schedule Released", prev:"Dear Students, The CAT-1 examination schedule for Winter Semester has been released…", time:"1 Feb", cat:"Primary", attach:null, body:`Dear Students,

The CAT-1 examination schedule for Winter Semester has been released on the portal.

Regards,
Exam Cell VIT-AP`}
];
