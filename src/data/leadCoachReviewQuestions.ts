// Content for the Lead Coach Termly Review. Kept separate from the page so
// the questions can be tweaked without touching any logic.

export const INTRO_TEXT = `We really value your contribution to Active School and want to make sure you feel happy, confident and supported in your role.

This review is an opportunity for you to tell us how things are going, what is working well and what we could do better.

Please be as honest as possible. There are no right or wrong answers. We recognise that every school, group of children and coaching team is different.

Your feedback will be treated confidentially by management, subject to any necessary safeguarding or legal responsibilities.

Please continue to report urgent safeguarding or safety concerns immediately through our usual reporting procedures — not through this review.`

export const SECTION1 = {
  feeling: {
    question: 'How are you currently feeling about your role?',
    options: [
      'Really enjoying it.',
      'Generally happy.',
      'Happy most of the time.',
      'Finding some aspects challenging.',
      'Feeling overwhelmed at times.',
      'Unsure whether the role is right for me.',
      'I would like to discuss my role.',
    ],
  },
  enjoy: {
    question: 'What do you enjoy most about working with Active School?',
    options: [
      'Working with children.', 'Teaching gymnastics.', 'Seeing children progress.',
      'Working with my coaching team.', 'Having responsibility for my own classes.',
      'The flexibility of the role.', 'The working hours.', 'The support from management.',
      'Opportunities to develop.', 'Being part of a growing company.', 'Other.',
    ],
  },
}

export const SECTION2_SCHOOL = {
  running: {
    question: "How do you feel your class is running?",
    options: [
      'Extremely well.', 'Generally well.', 'Improving each week.',
      'Some sessions are more challenging than others.', 'I am experiencing regular difficulties.',
      'I would benefit from additional support.',
    ],
  },
  workingWell: {
    question: 'What is currently working well?',
    options: [
      "Children's engagement.", "Children's progression.", 'Class routines.', 'Behaviour management.',
      'Coaching team.', 'Equipment and facilities.', 'Session planning.', 'Relationships with school staff.',
      'Relationships with parents.', 'UKAG awards programme.',
    ],
  },
  challenges: {
    question: 'What challenges are you experiencing?',
    options: [
      'Children not listening.', 'Disruptive behaviour.', 'Aggressive behaviour.',
      'Different abilities within the group.', 'Supporting children with additional needs.',
      'Children struggling to engage.', 'Class sizes.', 'Insufficient staffing.',
      'Inexperienced supporting coaches.', 'Limited equipment.', 'Limited space.', 'Session timings.',
      'Collection or dismissal arrangements.', 'Communication with the school.', 'Communication with parents.',
      'No significant challenges.', 'Other.',
    ],
    exclusive: ['No significant challenges.'],
  },
}

export const SECTION3 = {
  teamwork: {
    question: 'How well does your coaching team work together?',
    options: [
      'Extremely well.', 'Generally well.', 'Improving.', 'Sometimes challenging.',
      'We need clearer roles and responsibilities.', 'I would like management support.',
    ],
  },
  confidenceInTeam: {
    question: 'How confident are you in your supporting coaches?',
    options: [
      'Very confident.', 'Generally confident.', 'Some require additional training.',
      'Some require more experience.', 'I regularly need to supervise or redirect them.',
      'I have concerns I would like to discuss.',
    ],
  },
  improve: {
    question: 'What would improve your coaching team?',
    options: [
      'Clearer responsibilities.', 'More initiative from assistants.', 'Better communication.',
      'Improved reliability and punctuality.', 'Additional gymnastics training.',
      'Additional behaviour management training.', 'Greater confidence working with children.',
      'More consistent staffing.', 'Additional staffing.', 'Nothing at present.', 'Other.',
    ],
    exclusive: ['Nothing at present.'],
  },
  comfortableGivingFeedback: {
    question: 'Do you feel comfortable providing direction and feedback to your assistants?',
    options: [
      'Yes, very comfortable.', 'Usually.', 'Sometimes.', 'I find this difficult.',
      'I would benefit from leadership training.',
    ],
  },
}

export const SECTION4 = {
  confidentAreas: {
    question: 'Which areas do you currently feel confident in?',
    options: [
      'Planning gymnastics sessions.', 'Teaching gymnastics skills.', 'Differentiating activities.',
      "Supporting children's progression.", 'Behaviour management.', 'Supporting children with additional needs.',
      'Leading a coaching team.', 'Communicating with parents.', 'Communicating with schools.', 'First aid.',
      'Safeguarding.', 'Managing incidents.', 'Using the staff app.', 'Delivering UKAG awards.',
    ],
  },
  trainingNeeds: {
    question: 'Which areas would you like additional training or support in?',
    options: [
      'Gymnastics coaching skills.', 'Supporting and progressing gymnastics skills safely.', 'Session planning.',
      'Behaviour management.', 'Supporting SEND children.', 'Managing challenging or aggressive behaviour.',
      'Leadership and team management.', 'Giving feedback to assistants.', 'First aid and emergency procedures.',
      'Safeguarding.', 'Parent communication.', 'School communication.', 'Risk assessments.',
      'UKAG awards and assessments.', 'Staff app training.', 'No additional training currently required.', 'Other.',
    ],
    exclusive: ['No additional training currently required.'],
  },
  trainingFormat: {
    question: 'How would you prefer to receive additional training?',
    options: [
      'Online courses.', 'Practical workshops.', 'Shadowing an experienced coach.', 'Individual mentoring.',
      'Short video demonstrations.', 'Written guidance.', 'Team training sessions.',
    ],
  },
}

export const SECTION5 = {
  sessionStructure: {
    question: 'How do you find the Active School session structure?',
    options: [
      'Easy to follow.', 'Generally helpful.', 'Provides enough flexibility.', 'Sometimes difficult to adapt.',
      'I would benefit from more session ideas.', 'I would prefer more detailed session plans.',
      'I would prefer more flexibility.',
    ],
  },
  ukagAwards: {
    question: 'How do you find the UKAG awards programme?',
    options: [
      'Easy to deliver.', 'Children enjoy working towards their awards.', 'Helps me structure progression.',
      'I need more guidance.', 'Difficult to manage with mixed abilities.',
      'Difficult to assess within the available time.', 'I would benefit from practical training.', 'Other.',
    ],
  },
  equipment: {
    question: 'Do you have sufficient equipment and resources?',
    options: [
      'Yes.', 'Mostly.', 'Some equipment needs replacing.', 'I need additional equipment.',
      'I need more teaching resources.', "I would like to discuss my school's facilities.",
    ],
  },
}

export const SECTION6 = {
  confidenceItems: [
    'Completing session safety checks.', 'Identifying equipment hazards.', 'Managing minor injuries.',
    'Responding to serious injuries.', 'Managing allergic reactions.', 'Completing incident reports.',
    'Communicating with parents following an incident.', 'Recognising safeguarding concerns.',
    'Reporting safeguarding concerns.', 'Managing missing or uncollected children.',
    'Following emergency evacuation procedures.', 'Managing children with medical conditions.',
  ],
  everythingNeeded: {
    question: 'Do you feel you have everything you need to manage your responsibilities safely?',
    options: [
      'Yes.', 'Mostly.', 'I need additional first aid training.', 'I need clearer procedures.',
      'I need additional equipment or resources.', 'I need additional staffing support.',
      'I have concerns I would like to discuss.',
    ],
  },
}

export const SECTION7 = {
  relationshipWithStaff: {
    question: 'How would you describe your relationship with school staff?',
    options: [
      'Excellent.', 'Good.', 'Generally positive.', 'Limited interaction.', 'Communication could improve.',
      'I have experienced difficulties.', 'I would like management support.',
    ],
  },
  schoolDifficulties: {
    question: "Are there any difficulties with the school's arrangements?",
    options: [
      'Access to the hall.', 'Equipment access.', 'Children arriving late.', 'Registers or collection arrangements.',
      'Parent collection.', 'Communication with school staff.', 'Hall availability.', 'Facilities.',
      'Emergency procedures.', 'No difficulties.', 'Other.',
    ],
    exclusive: ['No difficulties.'],
  },
  parentCommunication: {
    question: 'How confident do you feel communicating with parents?',
    options: [
      'Very confident.', 'Generally confident.', 'Sometimes unsure.', 'I would benefit from guidance.',
      'I prefer management to support difficult conversations.',
    ],
  },
}

export const SECTION8 = {
  supported: {
    question: 'How supported do you feel by Active School management?',
    options: [
      'Very well supported.', 'Generally supported.', 'Supported when I ask for help.',
      'Sometimes unsure who to contact.', 'I would benefit from more regular contact.',
      'I do not always feel supported.', 'I would like a confidential conversation.',
    ],
  },
  communication: {
    question: 'How do you find communication from management?',
    options: [
      'Clear.', 'Friendly.', 'Helpful.', 'Timely.', 'Sometimes inconsistent.', 'Too much information.',
      'Not enough information.', 'Too many communication channels.', 'I would prefer clearer instructions.',
      'I would like more opportunities to provide feedback.',
    ],
  },
  comfortableRaisingConcerns: {
    question: 'Do you feel comfortable raising concerns or asking for help?',
    options: [
      'Always.', 'Usually.', 'Sometimes.', 'Not always.', 'I worry about how my feedback may be received.',
      'I would prefer to discuss this privately.',
    ],
  },
}

export const SECTION9 = {
  appEase: {
    question: 'How do you find using the staff app?',
    options: [
      'Very easy.', 'Generally easy.', 'Sometimes confusing.', 'Too many steps.',
      'I struggle to find information.', 'I experience technical difficulties.', 'I would benefit from guidance.',
    ],
  },
  improveAreas: {
    question: 'Which areas could be improved?',
    options: [
      'Registers.', 'Session plans.', 'Incident reporting.', 'Staff availability.', 'School information.',
      'Training resources.', 'UKAG awards.', 'Policies and procedures.', 'Communication.', 'Navigation.',
      'Nothing at present.', 'Other.',
    ],
    exclusive: ['Nothing at present.'],
  },
}

export const SECTION10 = {
  workingArrangements: {
    question: 'How do you feel about your current working arrangements?',
    options: [
      'Happy with my current schools.', 'Happy with my working hours.', 'Happy with my current responsibilities.',
      'Happy with my pay.', 'Would like additional classes.', 'Would prefer fewer classes.',
      'Would prefer schools closer to home.', 'Travel is becoming difficult.', 'Would like more responsibility.',
      'Would prefer less responsibility.', 'Would like to discuss pay.',
      'Would like to discuss my working arrangements.',
    ],
  },
  continuing: {
    question: 'How likely are you to continue coaching with Active School over the next two terms?',
    options: [
      'Definitely planning to continue.', 'Very likely.', 'Probably.', 'Unsure at present.',
      'Considering leaving.', 'Planning to leave.', 'Prefer to discuss privately.',
    ],
  },
  encourage: {
    question: 'What would encourage you to continue working with us?',
    options: [
      'More training.', 'Additional mentoring.', 'More consistent staffing.', 'Additional management support.',
      'More classes.', 'Improved pay.', 'Reduced travel.', 'Greater flexibility.', 'Clearer expectations.',
      'Career progression.', 'Recognition and appreciation.', 'I am happy with my current arrangements.', 'Other.',
    ],
    exclusive: ['I am happy with my current arrangements.'],
  },
}

export const SECTION11 = {
  opportunities: {
    question: 'Would you be interested in any of the following opportunities?',
    options: [
      'Additional schools.', 'Senior Lead Coach role.', 'Mentoring new coaches.',
      'Supporting practical training workshops.', 'UKAG assessor development.',
      'Further gymnastics qualifications.', 'Leadership development.', 'Holiday activity programmes.',
      'Supporting new school launches.', 'I am happy in my current role.', 'Unsure at present.',
    ],
    exclusive: ['I am happy in my current role.'],
  },
}

export const SECTION12 = {
  doesWell: 'What do you think Active School does particularly well?',
  oneChange: 'What is the one thing we could change that would make your role easier?',
  couldDoBetter: 'Is there anything you feel we could do better as a company?',
  anythingElse: 'Is there anything else you would like us to know?',
  meeting: {
    question: 'Would you like an individual meeting?',
    options: [
      'No, I am happy at present.', 'Yes, with Naima.', 'Yes, with Shelley.', 'Yes, with either.',
      'Possibly, depending on my feedback.',
    ],
  },
}
