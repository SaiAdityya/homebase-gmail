/* Sample inbox data — mirrors the emails visible in the supplied Gmail reference. */
const SEED = [
  {
    from: "PAT VIT-AP",
    subj: "Fwd: Webinar on Unlocking Fully Funded Opportunities Abroad",
    prev: "Dear Students, Planning for higher studies? Don’t miss this opportunity to learn about fully funded programs abroad.",
    time: "11:16 AM",
    cat: "Primary",
    avatar: "icons/senders/pat.png",
    unread: true,
    body: `Dear Students,

Planning for higher studies? Don’t miss this opportunity to learn about fully funded programs abroad.

Forwarded message
From: VIT-AP University
Subject: Webinar on Unlocking Fully Funded Opportunities Abroad

Join us for an informative session on scholarships, applications, and funding opportunities.

Regards,
PAT VIT-AP`
  },
  {
    from: "Dean, AssoDeanAcad",
    subj: "Commencement of Winter Semester 2026-27",
    prev: "Dear Students and Faculty Members, Kindly note that the winter semester will commence as per the academic calendar.",
    time: "10:49 AM",
    cat: "Primary",
    avatar: "icons/senders/dean.png",
    unread: true,
    body: `Dear Students and Faculty Members,

Kindly note that the winter semester will commence as per the academic calendar.

All students are requested to report to their respective schools on the first day.

Regards,
Dean, AssoDeanAcad`
  },
  {
    from: "Coordinator Social Media Com.",
    subj: "YouTube Livestream - Inaugural Session of VIT-AP University",
    prev: "Dear All, Greetings! The inaugural session of VIT-AP University will be livestreamed on our official YouTube channel.",
    time: "10:14 AM",
    cat: "Primary",
    avatar: "icons/senders/coordinator.png",
    unread: true,
    body: `Dear All,

Greetings! The inaugural session of VIT-AP University will be livestreamed on our official YouTube channel.

Please join the livestream and share it with your networks.

Regards,
Coordinator Social Media Committee`
  },
  {
    from: "noreply.sdc",
    subj: "VTOP Login OTP Needed",
    prev: "VTOP Login Verification One-Time Password. Use this code to complete your sign-in.",
    time: "8:24 AM",
    cat: "Updates",
    avatar: "icons/senders/noreply.png",
    unread: true,
    body: `VTOP Login Verification

Your one-time password is required to complete sign-in.

If you did not request this code, please contact the SDC helpdesk.

Regards,
SDC, VIT-AP`
  },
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

Forwarded message

Please find information about master's study opportunities and scholarships in France.

Interested students may register through the International Relations office.

Regards,
Deputy Director, International Relations`
  },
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

AWS Training and Certification`
  },
  {
    from: "Deputy Director IIEC",
    subj: "Corrigendum: Call for Proposal Submission for Funding under AI for India 2.0",
    prev: "Dear All, Please note a correction in the Call for Proposal Submission under AI for India 2.0.",
    time: "1 Dec",
    cat: "Primary",
    avatar: "icons/senders/iiec.png",
    attach: "Corrigendum_Call_for_Proposals.pdf",
    unread: false,
    body: `Dear All,

Please note a correction in the Call for Proposal Submission under AI for India 2.0.

The revised submission date and guidelines are available in the attached notice.

Regards,
Deputy Director, IIEC`
  }
];
