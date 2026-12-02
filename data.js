/* Sample inbox data — mirrors the emails visible in the supplied Gmail references.
   Each thread keeps the full conversation so the detail view can show every
   message the way Gmail stacks them on a phone. */

const ME = { name: "SAI ADITYA REDDY SIRIGIRI", email: "aditya.24bce7123@vitapstudent.ac.in" };

const ALL_STUDENTS = { name: "All Students VITAP", email: "allstudents@vitap.ac.in" };

const SEED = [
  /* 1 — PAT VIT-AP webinar (fully funded scholarships) */
  {
    from: "PAT VIT-AP",
    subj: "Fwd: Webinar on Unlocking Fully Funded Scholarships, RA/TA-ships & Fellowships",
    prev: "Dear Students, Planning for higher studies or research abroad? Join the CDC webinar on 3rd December 2026 at 6:30 PM IST.",
    time: "11:16 AM",
    cat: "Primary",
    avatar: "icons/senders/pat_placement.png",
    unread: true,
    important: true,
    threaded: true,
    thread: [
      {
        from: "PAT VIT-AP",
        email: "placement@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "2 Dec 2026 at 11:16 AM",
        time: "11:16 AM",
        avatar: "icons/senders/pat_placement.png",
        toLine: "to All",
        body: `Dear Students, 🎓

Planning for higher studies or research abroad? The Career Development Centre (CDC) at VIT is organizing an exclusive webinar on "Unlocking Fully Funded Scholarships, RA/TA-ships & Fellowships" to help you explore fully funded opportunities! 🌍✨

Key Topics Covered 📋:
1. How to Apply for Scholarships
2. Are 3rd-Order Scholarships Feasible?
3. Scholarships vs. Assistantships
4. RA, TA and GA – Understanding Graduate Assistantships

Resource Persons 🎙️:
Mr. Varun Krishnan (GradSquare)
Mr. Ajay Zener (GradSquare)

Event Details 🗓️:
Date: 3rd December 2026
Time: 6:30 PM (IST) ⏰

Register Now! 🚀
Registration link: https://vtop.vitap.ac.in/cdc/webinar-registration

Please note:
• The session will be conducted online. The joining link will be shared with registered participants one hour before the session.
• Attendance is open to all students of all batches and programmes.
• A recording will be shared with registered participants after the session.
• Seats are limited to 500 participants, so early registration is recommended.

For any queries, write to placement@vitap.ac.in with the subject line "CDC Webinar Query".

Thanks and Regards,
Career Development Centre (CDC)
PAT Team
VIT-AP University, Amaravati`
      }
    ],
    body: `Dear Students,

Planning for higher studies or research abroad? The Career Development Centre (CDC) at VIT is organizing an exclusive webinar on "Unlocking Fully Funded Scholarships, RA/TA-ships & Fellowships".

Date: 3rd December 2026
Time: 6:30 PM (IST)

Regards,
PAT VIT-AP`
  },

  /* 2 — Winter semester commencement thread */
  {
    from: "Dean, AssoDeanAcad",
    count: 3,
    subj: "Commencement of Winter Semester 2026-27 Classes for Seniors and Freshers.",
    prev: "Dear Students and Faculty Members, Only theory classes scheduled in AB1 and AB2 will go online. Labs will be conducted offline only.",
    time: "10:49 AM",
    cat: "Primary",
    avatar: "icons/senders/deanacad.png",
    unread: true,
    important: true,
    threaded: true,
    thread: [
      {
        from: "Dean Academics",
        email: "dean.acad@vitap.ac.in",
        to: [
          { name: "All Students", email: "allstudents@vitap.ac.in" },
          { name: "All Faculty", email: "allfaculty@vitap.ac.in" },
          { name: "All Research Scholars", email: "allresearchscholars@vitap.ac.in" },
          { name: "All Deans", email: "alldean@vitap.ac.in" },
          { name: "Deputy Directors", email: "alldeputydirector@vitap.ac.in" }
        ],
        date: "1 Dec 2026 at 9:12 AM",
        time: "1 Dec",
        avatar: "icons/senders/deanacad.png",
        toLine: "to All, All, All, All, Deputy...",
        body: `Dear Students, Research Scholars, and Faculty Colleagues,

Winter semester 2026-27 classes for all seniors batches (2025,2024,2023 and 2022 ) of all programmes will commence from 2nd December, 2026

Winter semester 2026-27 classes for the Freshers' batch of all programmes will commence from 8th December, 2026.

The schedule of four compensatory instructional days for freshers' batches will be informed soon after the completion of Freshers' FAT examination.

Thanks and Regards,
Dr. Madhusudhana Rao N
Dean, Academics
VIT-AP University`
      },
      {
        from: "AssoDeanAcad",
        email: "assodean.acad@vitap.ac.in",
        to: [
          { name: "All Students", email: "allstudents@vitap.ac.in" },
          { name: "All Faculty", email: "allfaculty@vitap.ac.in" },
          { name: "All Research Scholars", email: "allresearchscholars@vitap.ac.in" },
          { name: "All Deans", email: "alldean@vitap.ac.in" },
          { name: "Deputy Directors", email: "alldeputydirector@vitap.ac.in" }
        ],
        date: "2 Dec 2026 at 7:12 AM",
        time: "7:12 AM",
        avatar: "icons/senders/assodean.png",
        toLine: "to All, All, All, ALL, Deputy...",
        body: `Dear Students and Faculty Members,

Kindly check the updated classroom venues in VTOP and proceed to your respective classes accordingly.

Please note that the classrooms in AB1 and AB2 have been reserved by the Examination Office for conducting the Freshers Special CAT Examination. Therefore, all senior classes scheduled in AB1 and AB2 will be conducted online until December 5th.

Faculty members are requested to share the online class links with the students.

Additionally, all faculty members are instructed to mark attendance manually until the biometric attendance system is enabled.`
      },
      {
        from: "AssoDeanAcad",
        email: "assodean.acad@vitap.ac.in",
        to: [
          { name: "All Students", email: "allstudents@vitap.ac.in" },
          { name: "All Faculty", email: "allfaculty@vitap.ac.in" },
          { name: "Academic Assistants", email: "allassistants@vitap.ac.in" }
        ],
        date: "2 Dec 2026 at 10:49 AM",
        time: "10:49 AM",
        avatar: "icons/senders/assodean.png",
        toLine: "to All, All, All, Assistant",
        body: `Dear Students and Faculty Members,

Only theory classes scheduled in AB1 and AB2 will go online. Labs will be conducted offline only.

Please make a note of it

Thank yo`
      }
    ],
    body: `Dear Students and Faculty Members,

Only theory classes scheduled in AB1 and AB2 will go online. Labs will be conducted offline only.

Please make a note of it`
  },

  /* 3 — Social media / YouTube livestream */
  {
    from: "Coordinator Social Media Committee",
    subj: "YouTube Livestream - Inaugural Session of VIT-AP University",
    prev: "Dear All, Greetings! The inaugural session of VIT-AP University will be livestreamed on our official YouTube channel.",
    time: "10:14 AM",
    cat: "Primary",
    avatar: "icons/senders/coordinator.png",
    unread: true,
    body: `Dear All,

Greetings!

The inaugural session of VIT-AP University will be livestreamed on our official YouTube channel.

The session will cover the university's vision, the academic year ahead, and messages from the leadership team. All students and faculty members are encouraged to watch and share the livestream.

Livestream details:
Date: 2 December 2026
Time: 5:00 PM (IST)
Channel: VIT-AP University on YouTube

Please share the link with your classmates and colleagues.

Regards,
Coordinator Social Media Committee
VIT-AP University`
  },

  /* 4 — VTOP OTP */
  {
    from: "noreply.sdc",
    subj: "VTOP Login OTP Needed",
    prev: "VTOP Login Verification — One-Time Password Request. Use the OTP to complete your login. It expires in 3 minutes.",
    time: "8:24 AM",
    cat: "Updates",
    avatar: "icons/senders/noreply.png",
    unread: true,
    html: true,
    toLine: "to me",
    to: [{ name: "me", email: "aditya.24bce7123@vitapstudent.ac.in" }],
    body: `VTOP Login Verification — One-Time Password Request

Dear VITian,

Use the OTP below to complete your login. This code is valid for a limited time only.

YOUR ONE-TIME PASSWORD: 129698
Expires in 3 minutes

Security Alert: If you did not initiate this login request, please change your VTOP password immediately to secure your account.

Regards,
VTOP Team

This is an automated message. Please do not reply to this email.`
  },

  /* 5 — France master's study opportunities */
  {
    from: "Deputy Director International Re...",
    subj: "Fwd: Webinar on Master's Study Opportunities in France",
    prev: "Forwarded message — information about master's study opportunities and scholarships in France.",
    time: "7:31 AM",
    cat: "Primary",
    avatar: "icons/senders/international.png",
    tag: "Forwarded message",
    unread: false,
    body: `Dear Students,

Please find information about master's study opportunities and scholarships in France.

Forwarded message
From: International Relations Office
Subject: Webinar on Master's Study Opportunities in France

France awards a large number of scholarships to Indian students every year, including the Charpak Scholarship, the Eiffel Excellence Scholarship, and campus France support for tuition and living costs. The session will explain eligibility, documents, timelines and the visa process.

Interested students may register through the International Relations office.

Regards,
Deputy Director, International Relations
VIT-AP University`
  },

  /* 5 — Mentee leave permission (thread with attachments) */
  {
    from: "B S Chandana",
    subj: "Reg: Mentee Leave Permission",
    prev: "Dear Mam, I am writing to kindly request your permission to leave the college premises immediately after the completion of my classes…",
    time: "2:36 PM",
    cat: "Primary",
    avatar: "icons/senders/chandana.png",
    attach: "Timetable 1.jpeg",
    unread: false,
    important: false,
    starred: false,
    threaded: true,
    body: `Dear Mam,

I am writing to kindly request your permission to leave the college premises immediately after the completion of my classes. I travel a long distance from college to my home, and the bus routes available are not very optimal. It becomes difficult for me to reach home on time if I stay back beyond my class hours.

I have also attached the time table for my semester for your info
For the Following Winter Semester 26-27`,
    thread: [
      {
        from: "me",
        fromName: "SAI ADITYA REDDY SIRIGIRI 24BCE7123",
        email: ME.email,
        to: [{ name: "Sai Chandana Bolem", email: "saichandana.bolen@vitap.ac.in" }],
        date: "2 Dec 2026 at 2:36 PM",
        time: "2:36 PM",
        avatar: "icons/me-avatar.png",
        toLine: "to B S Chandana",
        attachments: [
          { name: "Timetable 1.jpeg", src: "icons/timetable.jpeg" }
        ],
        body: `Dear Mam,

I am writing to kindly request your permission to leave the college premises immediately after the completion of my classes. I travel a long distance from college to my home, and the bus routes available are not very optimal. It becomes difficult for me to reach home on time if I stay back beyond my class hours.

I have also attached the time table for my semester for your info
For the Following Winter Semester 26-27`
      },
      {
        from: "B S Chandana",
        fromName: "Sai Chandana Bolem",
        email: "saichandana.bolen@vitap.ac.in",
        to: [{ name: "SAI ADITYA REDDY SIRIGIRI 24BCE7123", email: ME.email }],
        date: "2 Dec 2026 at 2:41 PM",
        time: "2:41 PM",
        avatar: "icons/senders/chandana.png",
        toLine: "to me",
        body: `Your Request is Approved

Dr. B. SAI CHANDANA,
Associate Professor Grade 2,
School of Computer Science and Engineering(SCOPE),
Vellore Institute of Technology, A.P. (VIT-AP) Amaravati.
e-mail : bschandana@gmail.com,
saichandana.bolen@vitap.ac.in`
      }
    ]
  },

  /* 6 — AWS certification */
  {
    from: "AWS Training & Certification - Delivered.",
    subj: "You're AWS Certified! Ready to add AI skills to your profile?",
    prev: "Dear SAI ADITYA REDDY SIRIGIRI, Congratulations on earning your AWS Certification!",
    time: "1 Dec",
    cat: "Updates",
    avatar: "icons/senders/aws.png",
    unread: false,
    body: `Dear SAI ADITYA REDDY SIRIGIRI,

Congratulations on earning your AWS Certification!

Continue building your cloud and AI skills with the next learning path in your account.

Recommended next steps:
• AWS Certified AI Practitioner — foundations of generative AI on AWS
• AWS Certified Machine Learning Engineer – Associate
• Exam preparation courses and practice questions in your AWS Skill Builder account

Your digital badge is available in your certification account and can be added to your resume and LinkedIn profile.

Keep learning,
AWS Training and Certification`
  },

  /* 7 — AI for India 2.0 corrigendum (attachment) */
  {
    from: "Deputy Director IIEC",
    subj: "Corrigendum: Call for Proposal Submission for Funding under AI for India 2.0",
    prev: "Dear All, Please note a correction in the dates mentioned in the trailing email.",
    time: "1 Dec",
    cat: "Primary",
    avatar: "icons/senders/iiec.png",
    attach: "Corrigendum_Call_for_Proposals.pdf",
    unread: false,
    important: true,
    body: `Dear All,

Please note a correction in the dates mentioned in the trailing email. The correct dates are:
• Last date for proposal submission: December 31, 2026
• Pre-approval presentations: on or before January 8, 2027

All other details remain unchanged.

Thanks & Warm Regards
------------------------------------------
Dr. Anoop Kumar Mishra
Professor & Deputy Director, IIEC
Central Block (CB) 206
VIT-AP University, Amaravati,
522 241, Andhra Pradesh, India.

On Tue, Dec 01, 2026 01:50 PM, Deputy Director IIEC <deputydir.iiec@vitap.ac.in> wrote:

> Dear All,
>
> Greetings!
>
> V-LAUNCH® is VIT-AP University's Internal Seed Grant Scheme, established to foster a culture of product development and strengthen the startup ecosystem within the institution. The scheme provides structured financial support to faculty members, as well as undergraduate, postgraduate, and doctoral students, to pursue early-stage idea validation and innovation-led research.`
  },

  /* 8 — VIT-AP campus placements */
  {
    from: "PAT VIT-AP",
    subj: "Campus Placements 2027 — Pre-Placement Talk with Infosys",
    prev: "Dear Students, Infosys will conduct a pre-placement talk on 5 December 2026. Registration on VTOP closes on 4 December.",
    time: "9:52 AM",
    cat: "Primary",
    avatar: "icons/senders/pat_placement.png",
    unread: true,
    threaded: true,
    thread: [
      {
        from: "PAT VIT-AP",
        email: "placement@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "2 Dec 2026 at 9:52 AM",
        time: "9:52 AM",
        avatar: "icons/senders/pat_placement.png",
        toLine: "to All",
        body: `Dear Students,

Infosys will conduct a Pre-Placement Talk (PPT) for the 2027 graduating batch. The talk covers roles, the selection process, compensation, and the training programme for selected candidates.

Event details:
Date: 5 December 2026
Time: 10:00 AM (IST)
Venue: Auditorium, Academic Block 2
Branches: CSE, IT, ECE, EEE, MEC, CIVIL

Eligibility:
• CGPA of 6.5 and above with no active arrears
• 2027 graduating batch
• Updated resume uploaded on VTOP

Registration closes on 4 December 2026 at 5:00 PM. Late registrations will not be accepted.

Please carry your college ID card and a printed resume for the talk.

Regards,
Placement & Training Cell (PAT)
VIT-AP University`
      }
    ],
    body: `Dear Students,

Infosys will conduct a Pre-Placement Talk for the 2027 graduating batch on 5 December 2026 at 10:00 AM in the Auditorium, Academic Block 2.

Registration closes on 4 December 2026 at 5:00 PM.

Regards,
Placement & Training Cell (PAT)`
  },

  /* 9 — Assistant Director IR, VIT-UCI session */
  {
    from: "Assistant Director I Intern...",
    subj: "2027 VIT-UCI Engineering Program — Recruitment and Information Session",
    prev: "Dear Students, Tomorrow evening attend this session if you are interested in the proposed pathway with UCIrvine, USA...",
    time: "1 Dec",
    cat: "Primary",
    avatar: "icons/senders/assistant_ir.png",
    unread: false,
    toLine: "to All, IR, Shalini, IR",
    cc: [
      { name: "IR coordinator2 SCOPE", email: "irc2.scope@vitap.ac.in" },
      { name: "Shalini Subramani", email: "shalini.subramani@vitap.ac.in" },
      { name: "IR coordinator1 SCOPE", email: "irc1.scope@vitap.ac.in" }
    ],
    thread: [
      {
        from: "Assistant Director I International Relations (IR)",
        email: "asstdir1.ir@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        cc: [
          { name: "IR coordinator2 SCOPE", email: "irc2.scope@vitap.ac.in" },
          { name: "Shalini Subramani", email: "shalini.subramani@vitap.ac.in" },
          { name: "IR coordinator1 SCOPE", email: "irc1.scope@vitap.ac.in" }
        ],
        date: "1 Dec 2026 at 11:45 AM",
        time: "1 Dec",
        avatar: "icons/senders/assistant_ir.png",
        toLine: "to All, IR, Shalini, IR",
        body: `Dear Students,

Tomorrow evening attend this session, if you are interested in the proposed pathway with UCIrvine, USA...

  Event: 2027 VIT-UCI Engineering Program Recruitment and Information Session
  Date: December 2, 2026
  Time: 8:30 PM – 9:30 PM IST
  Meeting Link: https://uci.zoom.us/j/97817001053

---
With thanks,
Sudagar J, Ph.D.
Assistant Director I - International Relations (IR),
Office of International Relations,
Room 214, Academic Block - 1,
Professor of Materials Science/Physics, School of Advanced Sciences,
VIT-AP University, Near Vijayawada, 522241
Andhra Pradesh, INDIA
Phone: +91-0863-2370153


---------- Forwarded message ---------
From: Assistant Director I International Relations (IR) <asstdir1.ir@vitap.ac.in>
Date: Thu, Nov 19, 2026 at 5:03 PM
Subject: 2027 VIT-UCI Engineering Program Recruitment and Online Information Session || 2nd Dec 8:30 PM || Zoom - Online

To: Deputy Director International Relations (IR) <deputydir.ir@vitap.ac.in>, Senior Asst Director, International Relations <sr.ad@vitbhopal.ac.in>, Dr JNV Raghuram Asst Director- IR <ir3@vit.ac.in>
Cc: Director International Relations <director.ir@vit.ac.in>, Assistant Director II International Relations (IR) <asstdir2.ir@vitap.ac.in>, IR coordinator1 SCOPE <irc1.scope@vitap.ac.in>, IR coordinator2 SCOPE <irc2.scope@vitap.ac.in>

Dear All,

Greetings from the Office of International Relations!

The University of California, Irvine (UCI) will conduct an online information session for the 2027 VIT-UCI Engineering Program. The session will explain the 3+2 pathway, the credit transfer process, eligibility, tuition and living costs, and the application timeline.

Students from all engineering branches who have completed their third semester are eligible to attend.

For queries, write to asstdir1.ir@vitap.ac.in with the subject line "VIT-UCI 2027 Query".`
      }
    ],
    body: `Dear Students,

Tomorrow evening attend this session, if you are interested in the proposed pathway with UCIrvine, USA...

  Event: 2027 VIT-UCI Engineering Program Recruitment and Information Session
  Date: December 2, 2026
  Time: 8:30 PM – 9:30 PM IST
  Meeting Link: https://uci.zoom.us/j/97817001053

With thanks,
Sudagar J, Ph.D.
Assistant Director I - International Relations (IR),
Office of International Relations,
VIT-AP University`
  },

  /* 10 — Deputy Director IIEC (threaded) */
  {
    from: "Deputy Director IIEC",
    subj: "V-LAUNCH Seed Grant — Proposal Submission Deadline Extended",
    prev: "Dear All, Please note a correction in the dates mentioned in the trailing email. The correct dates are...",
    time: "1 Dec",
    cat: "Primary",
    avatar: "icons/senders/iiec.png",
    unread: false,
    threaded: true,
    thread: [
      {
        from: "Deputy Director IIEC",
        email: "deputydir.iiec@vitap.ac.in",
        to: [
          { name: "allstudents@vitap.ac.in", email: "allstudents@vitap.ac.in" },
          { name: "allfaculty@vitap.ac.in", email: "allfaculty@vitap.ac.in" },
          { name: "allresearchscholars@vitap.ac.in", email: "allresearchscholars@vitap.ac.in" }
        ],
        cc: [
          { name: "vc@vitap.ac.in", email: "vc@vitap.ac.in" },
          { name: "registrar@vitap.ac.in", email: "registrar@vitap.ac.in" },
          { name: "director.iiec@vitap.ac.in", email: "director.iiec@vitap.ac.in" },
          { name: "secretary.iiec@vitap.ac.in", email: "secretary.iiec@vitap.ac.in" }
        ],
        date: "1 Dec 2026 at 10:38 PM",
        time: "1 Dec",
        avatar: "icons/senders/iiec.png",
        toLine: "to allstudents, allfaculty, a...",
        body: `Dear All,

Please note a correction in the dates mentioned in the trailing email. The correct dates are:
• Last date for proposal submission: December 31, 2026
• Pre-approval presentations: on or before January 8, 2027

All other details remain unchanged.

Thanks & Warm Regards
------------------------------------------
Dr. Anoop Kumar Mishra
Professor & Deputy Director, IIEC
Central Block (CB) 206
VIT-AP University, Amaravati,
522 241, Andhra Pradesh, India.

On Tue, Dec 01, 2026 01:50 PM, Deputy Director IIEC <deputydir.iiec@vitap.ac.in> wrote:

> Dear All,
>
> Greetings!
>
> V-LAUNCH® is VIT-AP University's Internal Seed Grant Scheme, established to foster a culture of product development and strengthen the startup ecosystem within the institution. The scheme provides structured financial support to faculty members, as well as undergraduate, postgraduate, and doctoral students, to pursue early-stage idea validation and innovation-led research.`
      }
    ],
    body: `Dear All,

Please note a correction in the dates mentioned in the trailing email. The correct dates are:
• Last date for proposal submission: December 31, 2026
• Pre-approval presentations: on or before January 8, 2027

All other details remain unchanged.

Thanks & Warm Regards
Dr. Anoop Kumar Mishra
Professor & Deputy Director, IIEC
VIT-AP University, Amaravati`
  },

  /* 11 — IIEC original announcement (older) */
  {
    from: "Deputy Director IIEC",
    subj: "V-LAUNCH® Internal Seed Grant Scheme — Call for Proposals",
    prev: "Dear All, V-LAUNCH® is VIT-AP University's Internal Seed Grant Scheme, established to foster a culture of product development.",
    time: "30 Nov",
    cat: "Primary",
    avatar: "icons/senders/iiec.png",
    unread: false,
    body: `Dear All,

Greetings!

V-LAUNCH® is VIT-AP University's Internal Seed Grant Scheme, established to foster a culture of product development and strengthen the startup ecosystem within the institution. The scheme provides structured financial support to faculty members, as well as undergraduate, postgraduate, and doctoral students, to pursue early-stage idea validation and innovation-led research.

Who can apply:
• Faculty members of VIT-AP University
• Undergraduate, postgraduate and doctoral students (with a faculty mentor)

Funding:
• Up to ₹2,00,000 per proposal for student teams
• Up to ₹5,00,000 per proposal for faculty members

Proposal requirements:
• Two-page problem statement and proposed solution
• Market or user validation summary
• Mentor details and a six-month milestone plan

Submission:
• Last date for proposal submission: December 15, 2026
• Pre-approval presentations: on or before December 24, 2026

For queries, write to deputydir.iiec@vitap.ac.in.

Thanks & Warm Regards
Dr. Anoop Kumar Mishra
Professor & Deputy Director, IIEC
VIT-AP University, Amaravati`
  },

  /* 12 — Assistant Director IR (older, non-threaded copy) */
  {
    from: "Assistant Director I Intern...",
    subj: "VIT-UCI 3+2 Pathway — Application Window Open for 2027",
    prev: "Dear Students, The application window for the 2027 VIT-UCI 3+2 Engineering Program is now open on the IR portal.",
    time: "1 Dec",
    cat: "Primary",
    avatar: "icons/senders/assistant_ir.png",
    unread: false,
    body: `Dear Students,

The application window for the 2027 VIT-UCI 3+2 Engineering Program is now open on the IR portal.

Eligibility:
• Completed third semester with no active arrears
• CGPA of 7.0 and above
• Valid passport with at least one year of validity

Documents required:
• Updated resume
• Statement of purpose
• Semester-wise grade sheets
• Proof of English proficiency (IELTS / TOEFL / Duolingo)

Important dates:
• Application closes: 15 January 2027
• Interviews: February 2027
• Final list: March 2027

The online information session on 2nd December 2026 at 8:30 PM IST will answer questions about credits, fees and the visa process.

With thanks,
Sudagar J, Ph.D.
Assistant Director I - International Relations (IR),
Office of International Relations,
VIT-AP University`
  },

  /* 13 — Dean Academics exam circular */
  {
    from: "Dean Academics",
    subj: "Freshers' FAT Examination Schedule and Hall Allotment",
    prev: "Dear Students, The Freshers' FAT examination will be held from 15 December 2026. Hall allotment is available on VTOP.",
    time: "30 Nov",
    cat: "Primary",
    avatar: "icons/senders/deanacad.png",
    unread: false,
    body: `Dear Students,

The Freshers' FAT examination will be held from 15 December 2026.

Examination details:
• Dates: 15 December 2026 to 22 December 2026
• Session 1: 9:30 AM to 11:30 AM
• Session 2: 2:00 PM to 4:00 PM
• Hall allotment: available on VTOP under the Examination module

Instructions for students:
• Carry your college ID card to every examination.
• Reach the examination hall 15 minutes before the session begins.
• Mobile phones, smart watches and any other electronic devices are not permitted.
• Any form of unfair means will lead to disciplinary action under the code of conduct.

A makeup examination will be held only for students with a documented medical emergency approved by the Dean Academics office.

Thanks and Regards,
Dr. Madhusudhana Rao N
Dean, Academics
VIT-AP University`
  },

  /* 14 — VTOP biometric attendance */
  {
    from: "noreply.sdc",
    subj: "Biometric Attendance System — Registration on VTOP",
    prev: "Dear VITian, The biometric attendance system will be enabled from 8 December 2026. Complete your registration on VTOP.",
    time: "30 Nov",
    cat: "Updates",
    avatar: "icons/senders/noreply.png",
    unread: false,
    body: `Dear VITian,

The biometric attendance system will be enabled from 8 December 2026.

Complete your registration on VTOP before 6 December 2026:
• Log in to VTOP with your student credentials.
• Open the Student > Biometric Registration module.
• Verify your fingerprint at the nearest registration counter in Academic Block 1.
• Confirm the registration status on VTOP.

Until the system is enabled, faculty members will mark attendance manually.

If your registration fails, visit the SDC helpdesk in Academic Block 1 with your ID card.

Regards,
Software Development Cell (SDC)
VIT-AP University

This is an automated message. Please do not reply to this email.`
  }
];

/* A few more detailed mails generated in the same style as the references. */
const EXTRA = [];
