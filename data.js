/* Sample inbox data — mirrors the emails visible in the supplied Gmail references.
   Each thread keeps the full conversation so the detail view can show every
   message the way Gmail stacks them on a phone. */

const ME = { name: "SAI ADITYA REDDY SIRIGIRI", email: "aditya.24bce7123@vitapstudent.ac.in" };

const ALL_STUDENTS = { name: "All Students VITAP", email: "allstudents@vitap.ac.in" };

const SEED = [
  /* ---- today ---- */
  {
    from: "PAT VIT-AP",
    subj: "Freshworks Campus Drive 2027 - Pre-Placement Talk today",
    prev: "Dear Students, Freshworks will conduct its pre-placement talk today at 4:00 PM in the Kalam Auditorium. Eligible branches: CSE, IT, ECE.",
    time: "9:05 AM",
    day: 0,
    base: "2026-12-03",
    h: "9:05 AM",
    cat: "Primary",
    avatar: "icons/senders/pat_placement.png",
    unread: true,
    important: true,
    threaded: false,
    thread: [
      {
        from: "PAT VIT-AP",
        fromName: "PAT VIT-AP",
        email: "placement@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "",
        day: 0,
        base: "2026-12-03",
        h: "9:05 AM",
        time: "9:05 AM",
        avatar: "icons/senders/pat_placement.png",
        toLine: "to All",
        body: `Dear Students,

Freshworks will conduct its Pre-Placement Talk (PPT) for the 2027 graduating batch today.

Company: Freshworks Inc.
Role: Software Engineer Trainee / Product Analyst
Package: Rs 8.5 LPA (SE) and Rs 11 LPA (Product Analyst)
Eligible branches: CSE, IT, ECE and allied CSE programmes
Eligibility: 60% and above aggregate, no active arrears as on date

Schedule
• Pre-placement talk: today, 4:00 PM to 5:15 PM
• Venue: Dr. A. P. J. Abdul Kalam Auditorium
• Online test: tomorrow, 10:00 AM onwards (shortlisted candidates will get the link by email)

Important
• Attendance in the pre-placement talk is mandatory to be considered for the online test.
• Carry your updated resume (two hard copies) and your university ID card.
• Students who are already placed are not eligible.

The registration link closes today at 2:00 PM:
https://vtop.vitap.ac.in/pat/freshworks-ppt

Regards,
Career Development Centre
VIT-AP University`
      }
    ]
  },
  {
    from: "noreply.sdc",
    subj: "VTOP Login OTP Needed",
    prev: "VTOP Login Verification — One-Time Password. Your VTOP OTP is 4 8 2 1 9 3. It is valid for the next 10 minutes.",
    time: "8:42 AM",
    day: 0,
    base: "2026-12-03",
    h: "8:42 AM",
    cat: "Primary",
    avatar: "icons/senders/noreply.png",
    unread: true,
    important: false,
    html: true,
    thread: [
      {
        from: "noreply.sdc",
        fromName: "Software Development Cell",
        email: "noreply.sdc@vitap.ac.in",
        to: [{ name: "SAI ADITYA REDDY SIRIGIRI 24BCE7123", email: ME.email }],
        date: "",
        day: 0,
        base: "2026-12-03",
        h: "8:42 AM",
        time: "8:42 AM",
        avatar: "icons/senders/noreply.png",
        toLine: "to me",
        body: `VTOP Login Verification — One-Time Password

We received a request to sign in to your VTOP account (aditya.24bce7123@vitapstudent.ac.in).

Your one-time password is: 482193

This code is valid for the next 10 minutes. Do not share it with anyone. The Software Development Cell will never ask you for this code over phone, email or chat.

If you did not request this code, ignore this email and reset your VTOP password immediately from the profile menu.

This is an automated message. Please do not reply to this email.

Software Development Cell (SDC)
VIT-AP University`
      }
    ]
  },
  {
    from: "B S Chandana",
    subj: "Mentor-Mentee Meeting-4 : Slot booking",
    prev: "Dear mentees, the fourth mentor-mentee meeting will be held this Friday. Book your slot before tomorrow 5 PM.",
    time: "8:10 AM",
    day: 0,
    base: "2026-12-03",
    h: "8:10 AM",
    cat: "Primary",
    avatar: "icons/senders/chandana.png",
    unread: true,
    important: true,
    threaded: false,
    thread: [
      {
        from: "B S Chandana",
        fromName: "Sai Chandana Bolem",
        email: "saichandana.bolen@vitap.ac.in",
        to: [{ name: "SAI ADITYA REDDY SIRIGIRI 24BCE7123", email: ME.email }],
        date: "",
        day: 0,
        base: "2026-12-03",
        h: "8:10 AM",
        time: "8:10 AM",
        avatar: "icons/senders/chandana.png",
        toLine: "to me",
        body: `Dear mentees,

The fourth mentor-mentee meeting for this semester will be held this Friday.

Date: 4 December 2026
Time: 2:00 PM to 5:00 PM
Venue: AB-2, Room 214 (SCOPE faculty cabin)
Duration per student: 15 minutes

Agenda
1. Review of your CAT-1 and CAT-2 performance
2. Course registration plan for the Winter Semester 2026-27
3. NPTEL / upskilling track selection
4. Any personal or academic concerns you want to discuss

Please book your slot on the shared sheet before tomorrow 5:00 PM. Slots are allocated on a first-come, first-served basis and the last slot ends at 5:00 PM sharp.

Bring your academic history printout from VTOP.

Regards,
Dr. B. Sai Chandana
Associate Professor Grade 2, SCOPE
VIT-AP University, Amaravati`
      }
    ]
  },

  /* 1 — PAT VIT-AP webinar (fully funded scholarships) */
  {
    from: "PAT VIT-AP",
    subj: "Fwd: Webinar on Unlocking Fully Funded Scholarships, RA/TA-ships & Fellowships",
    prev: "Dear Students, Planning for higher studies or research abroad? Join the CDC webinar on 3rd December 2026 at 6:30 PM IST.",

    day: 0,
    base: "2026-12-02",
    h: "11:16 AM",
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

    day: 0,
    base: "2026-12-02",
    h: "10:49 AM",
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

    day: 0,
    base: "2026-12-02",
    h: "10:14 AM",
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

    day: 0,
    base: "2026-12-02",
    h: "8:24 AM",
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

    day: 0,
    base: "2026-12-02",
    h: "7:31 AM",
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

    day: 0,
    base: "2026-12-02",
    h: "2:41 PM",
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

    day: 0,
    base: "2026-12-01",
    h: "11:05 AM",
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

    day: 0,
    base: "2026-12-01",
    h: "10:20 AM",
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

    day: 0,
    base: "2026-12-01",
    h: "9:40 AM",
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

    day: 0,
    base: "2026-12-01",
    h: "9:12 AM",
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

    day: 0,
    base: "2026-11-30",
    h: "4:30 PM",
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

    day: 0,
    base: "2026-11-30",
    h: "3:15 PM",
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

    day: 0,
    base: "2026-11-30",
    h: "11:50 AM",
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

    day: 0,
    base: "2026-11-29",
    h: "5:10 PM",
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

    day: 0,
    base: "2026-11-29",
    h: "10:05 AM",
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

/* Additional detailed mails (12) appended at the bottom of the inbox. */
const EXTRA = [
  {
    from: "Rafael Gonzalez Macho (Classroom)",
    subj: "Notification settings FRL1004 - BASIC SPANISH - 2026-27",
    prev: "You are receiving this email because you turned on notifications for FRL1004 - Basic Spanish.",

    day: 0,
    base: "2026-12-02",
    h: "6:02 PM",
    cat: "Updates",
    avatar: "icons/senders/rafael.png",
    unread: false,
    starred: true,
    thread: [
      {
        from: "Rafael Gonzalez Macho (Classroom)",
        fromName: "Rafael Gonzalez Macho",
        email: "classroom-noreply@google.com",
        to: [{ name: "SAI ADITYA REDDY SIRIGIRI 24BCE7123", email: "aditya.24bce7123@vitapstudent.ac.in" }],
        date: "25 Nov 2026 at 6:02 PM",
        time: "25 Nov",
        avatar: "icons/senders/rafael.png",
        toLine: "to me",
        body: `Hola,

Your notification settings for the class "FRL1004 - BASIC SPANISH - 2026-27" have been updated.

You will now receive notifications for:
• New assignments posted in the class
• New materials uploaded by the teacher
• Announcements published by the teacher
• Scores released for evaluated work

Section: FRL1004 - BASIC SPANISH - 2026-27
Teacher: Rafael Gonzalez Macho
Class code: wv7f2q6

To change your notification settings, open the Classroom app > Settings > Notifications, or reply to this email with "MUTE" and it will be disabled for seven days.

This is a Google Classroom notification. If you no longer want these notifications, you can turn them off in Classroom.

Thanks,
Google Classroom`
      }
    ]
  },  {
    from: "Deputy Director International Relations.",
    subj: "Fwd: Wake Forest University School of Business - MSBA International Program",
    prev: "Kind Attention: Final Year Students -------- Forwarded message -------- Program: Master of Science in Business Analytics.",

    day: 0,
    base: "2026-12-02",
    h: "11:48 AM",
    cat: "Primary",
    avatar: "icons/senders/person_blue.png",
    unread: false,
    starred: false,
    attach: "WFUSB MSBA India.pdf",
    count: 5,
    thread: [
      {
        from: "Deputy Director International Relations.",
        fromName: "International Relations Office",
        email: "ir@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        cc: [{ name: "IR coordinator1 SCOPE", email: "irc1.scope@vitap.ac.in" }, { name: "IR coordinator2 SCOPE", email: "irc2.scope@vitap.ac.in" }],
        date: "25 Nov 2026 at 11:48 AM",
        time: "25 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All, IR, Shalini, IR, IR coordinator1, IR coordinator2",
        attachments: [{ name: "WFUSB MSBA India.pdf", src: "icons/wfusb-page1.png" }],
        attachExtra: ["Program flyer page 2.jpg", "Scholarship grid.xlsx", "MSBA curriculum.pdf", "Application checklist.docx"],
        body: `Dear Students,

Kind Attention: Final Year Students

We are pleased to share the admissions information for the Master of Science in Business Analytics (MSBA) programme at the Wake Forest University School of Business, Winston-Salem, North Carolina, USA, for the Fall 2027 intake.

Programme highlights
• 10-month, 30-credit STEM-designated programme
• Avearge placement of the last three cohorts: 96% within three months of graduation
• Median starting package: USD 105,000
• Merit scholarships up to USD 25,000 for deserving applicants
• Capstone project with corporate partners

Eligibility
• Students currently in the final year of any B.Tech / BBA / B.Sc. programme
• Minimum 60% aggregate, no active arrears at the time of application
• Valid GMAT / GRE / NEET-style scores are optional — the programme is test-optional for VIT-AP applicants
• TOEFL iBT 90 / IELTS 6.5 or an English-medium certificate from the university

Important dates
• Round 1 application deadline: 15 January 2027
• Round 2 application deadline: 1 March 2027
• Online information session for VIT-AP students: 5 December 2026 at 7:00 PM IST

How to proceed
1. Download the attached programme flyer (five attachments in total).
2. Register for the information session through the IR portal.
3. If you plan to apply, fill the intent form shared by the SCOPE IR coordinator before 10 December 2026.

For queries, write to ir@vitap.ac.in with the subject line "WFUSB MSBA Query" and mention your registration number.

Thanks & Warm Regards
International Relations Office
VIT-AP University, Amaravati`
      }
    ]
  },  {
    from: "Transport Service VIT-AP",
    subj: "Transport Registration and Fee Payment - Winter Semester 2026-27",
    prev: "Dear Freshers, Greetings from Transport Services. The registration window for bus routes is now open.",

    day: 0,
    base: "2026-12-02",
    h: "4:40 PM",
    cat: "Primary",
    avatar: "icons/senders/person_blue.png",
    unread: false,
    starred: false,
    remind: "Remind me tomorrow",
    count: 2,
    thread: [
      {
        from: "Transport Service VIT-AP",
        fromName: "Transport Service VIT-AP",
        email: "transport@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "25 Nov 2026 at 9:15 AM",
        time: "25 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All",
        body: `Dear Freshers,

Greetings from Transport Services!

The registration window for the Winter Semester 2026-27 bus services is now open. Students who wish to use the university transport must complete both the route registration and the fee payment before the deadline.

Routes available
• Route 1 - Vijayawada (Benz Circle, Ramavarappadu, Gollapudi)
• Route 2 - Guntur (Lakshmipuram, Nallapadu, Arundelpet)
• Route 3 - Tenali and Mangalagiri
• Route 4 - Amaravati city circle and Kondapalli

Fee structure
• Up to 20 km: Rs 9,000 per semester
• 20 to 40 km: Rs 12,000 per semester
• Above 40 km: Rs 15,000 per semester

Deadline
• Registration closes on 30 November 2026 at 5:00 PM
• Fee payment closes on 2 December 2026 at 11:59 PM

Please note that seats are allocated on a first-come, first-served basis. Students who do not register before the deadline will not be allowed to board from 5 December 2026.

Regards,
Transport Manager
VIT-AP University`
      },
      {
        from: "Transport Service VIT-AP",
        fromName: "Transport Service VIT-AP",
        email: "transport@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "25 Nov 2026 at 4:40 PM",
        time: "25 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All",
        body: `Dear Students,

A gentle reminder — the transport registration window closes on 30 November 2026 at 5:00 PM.

As of today only 68% of the eligible students have completed the route registration. The following routes are close to capacity and will be closed early:
• Route 1 - Vijayawada (only 24 seats left)
• Route 4 - Amaravati city circle (only 11 seats left)

If your registration is complete and the fee is pending, please pay through VTOP > Transport > Fee Payment. Registrations without fee payment will be released to the waiting list on 3 December 2026.

Regards,
Transport Manager
VIT-AP University`
      }
    ]
  },  {
    from: "Controller of Examinations",
    subj: "Fall Semester (2026-27) FAT - Rescheduling of Examinations",
    prev: "VIT-AP/2026/CoE/Assessment/25 25-11-2026. The FAT scheduled on 27 November 2026 stands rescheduled.",

    day: 0,
    base: "2026-12-02",
    h: "3:05 PM",
    cat: "Primary",
    avatar: "icons/senders/person_blue.png",
    unread: false,
    starred: false,
    thread: [
      {
        from: "Controller of Examinations",
        fromName: "Controller of Examinations, VIT-AP",
        email: "coe@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "25 Nov 2026 at 3:05 PM",
        time: "25 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All",
        body: `VIT-AP/2026/CoE/Assessment/25 25-11-2026

Circular - Rescheduling of FAT Examinations

Due to unavoidable administrative reasons, the Fall Semester 2026-27 FAT examinations scheduled on 27 November 2026 (Friday) stand rescheduled as follows.

Revised schedule
• 27 November 2026, FN (9:00 AM to 10:40 AM) -> 5 December 2026, FN
• 27 November 2026, AN (2:00 PM to 3:40 PM) -> 5 December 2026, AN

All other examinations will be conducted as per the original timetable.

Students are advised to
• Check their hall ticket again on VTOP after 28 November 2026 for the updated venue.
• Reach the examination hall 20 minutes before the reporting time.
• Carry the printed hall ticket and the university ID card.

No further requests for individual rescheduling will be entertained. For clarifications, contact the examination section at coe@vitap.ac.in before 30 November 2026.

Controller of Examinations
VIT-AP University, Amaravati`
      }
    ]
  },  {
    from: "Deeksha Saini",
    subj: "Academic Upskilling & Certification Programme - Mandatory Registration",
    prev: "Dear Students, All students must complete the upskilling registration on VTOP before 3 December 2026.",

    day: 0,
    base: "2026-12-02",
    h: "6:30 PM",
    cat: "Primary",
    avatar: "icons/senders/person_blue.png",
    unread: false,
    starred: false,
    remind: "Remind me tomorrow",
    count: 2,
    thread: [
      {
        from: "Deeksha Saini",
        fromName: "Deeksha Saini",
        email: "deeksha.saini@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "25 Nov 2026 at 10:20 AM",
        time: "25 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All",
        body: `Dear Students,

All students must complete the registration for the Academic Upskilling & Certification Programme for the Winter Semester 2026-27.

The programme offers the following certification tracks, offered in association with industry partners at no cost to the student:
• Track A - Cloud Fundamentals (AWS Academy)
• Track B - Data Analytics with Python (Coursera)
• Track C - Full Stack Web Development (Meta Blueprint)
• Track D - Cyber Security Essentials (Cisco Networking Academy)
• Track E - Business Communication and Aptitude (TCS iON)

Rules
• Every student must select exactly one track.
• A minimum of 75% attendance in the track sessions is compulsory.
• Completion certificates will carry two audit credits in the Winter Semester.
• Students who fail to register will not be allotted a track and the credits cannot be earned later.

Registration link: VTOP > Student > Upskilling Registration
Last date: 3 December 2026, 5:00 PM

For assistance, contact the Academic Office in AB-2, Room 214.

Regards,
Deeksha Saini
Academic Office, VIT-AP University`
      },
      {
        from: "Deeksha Saini",
        fromName: "Deeksha Saini",
        email: "deeksha.saini@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "25 Nov 2026 at 6:30 PM",
        time: "25 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All",
        body: `Dear Students,

This is a follow-up to the circular on the Academic Upskilling & Certification Programme.

The most frequently asked questions are answered below.

1. Can I change my track later?
No. The track is locked once submitted. Choose carefully.

2. Will the sessions clash with my regular classes?
All track sessions are scheduled on Saturdays and on weekday evenings after 5:30 PM.

3. Is there an examination?
Yes. Each track ends with a partner certification exam. The exam fee is borne by the university for the first attempt.

4. What happens if I do not register?
You will be marked as not registered and the audit credits will not appear in your Winter Semester grade sheet.

The registration window closes on 3 December 2026 at 5:00 PM. As of today, 41% of the students have registered.

Regards,
Deeksha Saini
Academic Office, VIT-AP University`
      }
    ]
  },  {
    from: "REGISTRAR VIT-AP",
    subj: "Circular - Holiday to University for Local Body Elections",
    prev: "VIT-AP/Regr/HR/2026-27/08 24-11-2026 CIRCULAR. The university will remain closed on 26 November 2026.",

    day: 0,
    base: "2026-12-01",
    h: "5:10 PM",
    cat: "Primary",
    avatar: "icons/senders/registrar.png",
    unread: false,
    starred: false,
    thread: [
      {
        from: "REGISTRAR VIT-AP",
        fromName: "Registrar, VIT-AP University",
        email: "registrar@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        cc: [{ name: "All Faculty VITAP", email: "allfaculty@vitap.ac.in" }],
        date: "24 Nov 2026 at 5:10 PM",
        time: "24 Nov",
        avatar: "icons/senders/registrar.png",
        toLine: "to All",
        body: `VIT-AP/Regr/HR/2026-27/08 24-11-2026

CIRCULAR

Sub: Declaration of holiday on account of Local Body Elections

The Government of Andhra Pradesh has notified 26 November 2026 (Thursday) as a holiday for all educational institutions in the state in view of the local body elections.

Accordingly, the university will remain closed on 26 November 2026 for all students, teaching and non-teaching staff. The transport services will also not operate on that day.

All classes, laboratory sessions and examinations scheduled on 26 November 2026 stand cancelled and will be rescheduled by the respective schools. The revised dates will be communicated by the course faculty.

Hostel messes will function as usual for outstation students.

All are advised to note the above and act accordingly.

Registrar
VIT-AP University, Amaravati`
      }
    ]
  },  {
    from: "Google",
    subj: "Security alert",
    prev: "A new sign-in on Windows aditya.24bce7123@vitapstudent.ac.in",

    day: 0,
    base: "2026-12-01",
    h: "8:12 PM",
    cat: "Updates",
    avatar: "icons/senders/google_g.png",
    unread: false,
    starred: false,
    thread: [
      {
        from: "Google",
        fromName: "Google",
        email: "no-reply@accounts.google.com",
        to: [{ name: "SAI ADITYA REDDY SIRIGIRI 24BCE7123", email: "aditya.24bce7123@vitapstudent.ac.in" }],
        date: "24 Nov 2026 at 8:12 PM",
        time: "24 Nov",
        avatar: "icons/senders/google_g.png",
        toLine: "to me",
        body: `A new sign-in on Windows

aditya.24bce7123@vitapstudent.ac.in
Your Google Account was just signed in to from a new Windows device. You're getting this email to make sure it was you.

Device: Windows
Time: 24 November 2026, 8:12 PM (IST)
Near: Amaravati, Andhra Pradesh, India
Browser: Chrome

If this was you, you don't need to do anything.

If you don't recognise this activity, someone else may be using your account. Review the activity and secure your account:
https://myaccount.google.com/notifications

You can also see security activity at https://myaccount.google.com/notifications

You received this email to let you know about important changes to your Google Account and services.
(c) 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA`
      }
    ]
  },  {
    from: "REGISTRAR VIT-AP",
    subj: "Circular - List of Holidays for Calendar Year 2027",
    prev: "VIT-AP/Regr/HR/2026-27/11 30-11-2026 CIRCULAR. The list of holidays for 2027 is enclosed.",

    day: 0,
    base: "2026-12-01",
    h: "11:00 AM",
    cat: "Primary",
    avatar: "icons/senders/registrar.png",
    unread: false,
    starred: false,
    thread: [
      {
        from: "REGISTRAR VIT-AP",
        fromName: "Registrar, VIT-AP University",
        email: "registrar@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "30 Nov 2026 at 11:00 AM",
        time: "30 Nov",
        avatar: "icons/senders/registrar.png",
        toLine: "to All",
        body: `VIT-AP/Regr/HR/2026-27/11 30-11-2026

CIRCULAR

Sub: List of holidays for the Calendar Year 2027

The following days will be observed as holidays in the university during the calendar year 2027.

1 January 2027 - New Year's Day
14 January 2027 - Bhogi
15 January 2027 - Sankranti
26 January 2027 - Republic Day
4 March 2027 - Holi
19 March 2027 - Ugadi
2 April 2027 - Good Friday
14 April 2027 - Dr. B. R. Ambedkar Jayanti
1 May 2027 - May Day
15 August 2027 - Independence Day
2 October 2027 - Gandhi Jayanti
20 October 2027 - Vijayadasami
1 November 2027 - Andhra Pradesh Formation Day
25 December 2027 - Christmas

Note
• If any of the above dates is declared a working day by the Government of Andhra Pradesh, the university will follow the government order.
• Semester examinations will not be scheduled on the above dates.
• The list of restricted holidays will be circulated separately by the Human Resources department.

Registrar
VIT-AP University, Amaravati`
      }
    ]
  },  {
    from: "Transport Manager",
    subj: "Extension of Transport Registration Deadline",
    prev: "Dear Students, This is to inform you that the transport registration deadline is extended to 4 December 2026.",

    day: 0,
    base: "2026-12-01",
    h: "10:05 AM",
    cat: "Primary",
    avatar: "icons/senders/person_blue.png",
    unread: false,
    starred: false,
    remind: "Remind me on Thu, 3 Dec",
    thread: [
      {
        from: "Transport Manager",
        fromName: "Transport Manager",
        email: "transport@vitap.ac.in",
        to: [{ name: "All Students VITAP", email: "allstudents@vitap.ac.in" }],
        date: "30 Nov 2026 at 10:05 AM",
        time: "30 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All",
        body: `Dear Students,

This is to inform you that the deadline for the Winter Semester 2026-27 transport registration has been extended.

Revised deadlines
• Route registration: 4 December 2026, 5:00 PM
• Fee payment: 6 December 2026, 11:59 PM

This extension has been granted following multiple requests from students who were unable to complete the payment because of bank holidays on 27 and 28 November 2026.

Please note
• The extension applies to all four routes.
• Seats will still be allotted on a first-come, first-served basis.
• Students who registered but did not pay will be placed on the waiting list after 6 December 2026.
• Bus passes will be issued from the transport office in AB-1 from 7 December 2026.

Regards,
Transport Manager
VIT-AP University`
      }
    ]
  },  {
    from: "Im mad Murali Krishna",
    subj: "INC certificate evalution reg join at 7PM on the group",
    prev: "Dear all Join in the watsapp group https://chat.whatsapp.com/INC2026-cert",

    day: 0,
    base: "2026-12-01",
    h: "6:52 PM",
    cat: "Primary",
    avatar: "icons/senders/person_grey.png",
    unread: false,
    starred: false,
    count: 2,
    thread: [
      {
        from: "Im mad Murali Krishna",
        fromName: "Im mad Murali Krishna",
        email: "murali.krishna@vitap.ac.in",
        to: [{ name: "INC Project Students", email: "inc.projects@vitap.ac.in" }],
        date: "30 Nov 2026 at 2:15 PM",
        time: "30 Nov",
        avatar: "icons/senders/person_grey.png",
        toLine: "to INC Projects",
        body: `Dear all,

Join in the watsapp group https://chat.whatsapp.com/INC2026-cert

The INC (Indian National Cadet / Innovation Certificate) evaluation registrations are open. Everyone who has completed the project work must join the group and register before the evaluation slot booking closes.

What you must bring on the evaluation day
• Project report, spiral bound, signed by the guide
• Working demonstration or a recorded video of the demonstration
• Plagiarism report (Turnitin summary page)
• Attendance sheet with the guide's signature

Slots
• 7:00 PM to 8:30 PM, all this week
• Venue: AB-3, Room 305

Anyone who does not register by 3 December 2026 will be scheduled in the make-up round in the last week of December, which carries a penalty of 10% of the evaluation marks.

Regards,
Murali Krishna`
      },
      {
        from: "Im mad Murali Krishna",
        fromName: "Im mad Murali Krishna",
        email: "murali.krishna@vitap.ac.in",
        to: [{ name: "INC Project Students", email: "inc.projects@vitap.ac.in" }],
        date: "30 Nov 2026 at 6:52 PM",
        time: "30 Nov",
        avatar: "icons/senders/person_grey.png",
        toLine: "to INC Projects",
        body: `Dear all,

Reminder for tonight's session at 7:00 PM.

Agenda
1. Evaluation pattern and marking scheme walkthrough
2. Slot booking (the link opens at 7:15 PM sharp)
3. Doubts on the report format

Please keep the project report as a single PDF named as INC_<RegistrationNumber>.pdf and upload it to the group before your slot.

If you cannot attend tonight, the recording will be shared in the same group tomorrow morning.

Regards,
Murali Krishna`
      }
    ]
  },  {
    from: "Dean SCOPE",
    subj: "Important : SCOPE_NPTEL_Course_List_FALL_2026",
    prev: "On Thu, Jul 23, 2026 at 6:21 PM Dean SCOPE wrote: Dear Students, the NPTEL course list for Fall 2026 is attached.",

    day: 0,
    base: "2026-12-01",
    h: "4:20 PM",
    cat: "Primary",
    avatar: "icons/senders/dean.png",
    unread: false,
    starred: false,
    attach: "SCOPE_NPTEL_Course_List_FALL_2026.pdf",
    count: 3,
    thread: [
      {
        from: "Dean SCOPE",
        fromName: "Dean, SCOPE",
        email: "dean.scope@vitap.ac.in",
        to: [{ name: "All Students SCOPE", email: "scope.students@vitap.ac.in" }],
        date: "23 Jul 2026 at 6:21 PM",
        time: "23 Jul",
        avatar: "icons/senders/dean.png",
        toLine: "to All SCOPE",
        body: `Dear Students,

Please find attached the list of NPTEL courses approved by the School of Computer Science and Engineering (SCOPE) for the Fall 2026 semester.

Key points
• Only the courses in the attached list will be counted towards the NPTEL credit transfer.
• A student may register for a maximum of two courses in a semester.
• The minimum score for credit transfer is 55% with an Elite certificate, or 60% without it.
• The registration fee is borne by the student; the university refunds it on successful credit transfer.

The last date to complete the NPTEL registration is 4 August 2026. Students who register without informing the school office will not be considered for credit transfer.

Regards,
Dean, SCOPE
VIT-AP University`
      },
      {
        from: "Dean SCOPE",
        fromName: "Dean, SCOPE",
        email: "dean.scope@vitap.ac.in",
        to: [{ name: "All Students SCOPE", email: "scope.students@vitap.ac.in" }],
        date: "30 Nov 2026 at 9:30 AM",
        time: "30 Nov",
        avatar: "icons/senders/dean.png",
        toLine: "to All SCOPE",
        body: `Dear Students,

This is a final reminder regarding the NPTEL credit transfer for the Fall 2026 semester.

Only 212 students have submitted the applied-for course details so far. Any student who has registered on the NPTEL portal but has not submitted the details to the school office must do so immediately.

For the credit transfer application you must submit
• NPTEL registration confirmation (PDF)
• Course name and course code from the attached approved list
• Progress score screenshot at the time of the final assignment
• Soft copy of the certificate after the result is declared

Submit to the SCOPE academic office, AB-2, Room 118, or email scope.academics@vitap.ac.in before 5 December 2026.

Regards,
Dean, SCOPE
VIT-AP University`
      },
      {
        from: "Dean SCOPE",
        fromName: "Dean, SCOPE",
        email: "dean.scope@vitap.ac.in",
        to: [{ name: "All Students SCOPE", email: "scope.students@vitap.ac.in" }],
        date: "30 Nov 2026 at 4:20 PM",
        time: "30 Nov",
        avatar: "icons/senders/dean.png",
        toLine: "to All SCOPE",
        body: `Dear Students,

The consolidated NPTEL credit transfer list has been prepared and the attached document has been updated with the final approved course codes.

Please check your name, registration number and course code in the list shared with your class representative. Errors must be reported to the academic office before 7 December 2026. After that date, no corrections will be possible for this semester.

Regards,
Dean, SCOPE
VIT-AP University`
      }
    ]
  },  {
    from: "Deputy Director, Student Welfare",
    subj: "Mandatory Participation & Registration - Student Welfare Orientation",
    prev: "Dear All, Reminder As per the directions of the Vice Chancellor, the orientation is mandatory for all first year students.",

    day: 0,
    base: "2026-12-01",
    h: "5:45 PM",
    cat: "Primary",
    avatar: "icons/senders/person_blue.png",
    unread: true,
    starred: false,
    thread: [
      {
        from: "Deputy Director, Student Welfare",
        fromName: "Deputy Director, Student Welfare",
        email: "welfare@vitap.ac.in",
        to: [{ name: "All First Year Students", email: "firstyear@vitap.ac.in" }],
        date: "30 Nov 2026 at 5:45 PM",
        time: "30 Nov",
        avatar: "icons/senders/person_blue.png",
        toLine: "to All First Year",
        body: `Dear All,

Reminder

As per the directions of the Vice Chancellor, participation in the Student Welfare Orientation is mandatory for all first year students.

Schedule
• Date: 4 December 2026 (Friday)
• Reporting time: 9:30 AM
• Venue: Dr. A. P. J. Abdul Kalam Auditorium
• Duration: 9:30 AM to 1:00 PM

Sessions covered
1. Anti-ragging policy and the university code of conduct
2. Mental health support and counselling services available on campus
3. Student grievance redressal - how to raise and track a complaint
4. Scholarships, fee waivers and financial assistance
5. Clubs, chapters and the student council

Registration
Every student must register with their registration number on VTOP > Student Welfare > Orientation Registration before 2 December 2026, 5:00 PM.

Attendance will be recorded through the biometric system at the auditorium entrance. Students who do not attend will have to appear for a make-up session and a written undertaking will be collected.

Regards,
Deputy Director, Student Welfare
VIT-AP University`
      }
    ]
  }
];

