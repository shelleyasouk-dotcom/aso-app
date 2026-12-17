export const RATING_OPTIONS = ['Excellent', 'Good', 'Satisfactory', 'Poor', 'Not able to comment']

export const YES_NO_OPTIONS = ['Yes', 'No']

export const REFEREE_SECTION = {
  jobTitle: { question: 'Your job title / position', type: 'text' as const },
  organisation: { question: 'Your organisation', type: 'text' as const },
  relationship: { question: 'How do you know the applicant, and in what capacity?', type: 'text' as const },
}

export const EMPLOYMENT_SECTION = {
  datesKnown: { question: 'Dates known / employed (from \u2013 to)', type: 'text' as const },
  positionHeld: { question: 'Position held', type: 'text' as const },
  reasonForLeaving: { question: 'Reason for leaving (if known)', type: 'text' as const },
}

export const CONDUCT_SECTION = {
  reliability: { question: 'Reliability and punctuality', type: 'rating' as const },
  workingWithChildren: { question: 'Ability to work with children / young people', type: 'rating' as const },
  communication: { question: 'Communication skills', type: 'rating' as const },
  teamwork: { question: 'Teamwork', type: 'rating' as const },
  trustworthiness: { question: 'Trustworthiness and honesty', type: 'rating' as const },
}

export const SAFEGUARDING_SECTION = {
  suitabilityConcerns: {
    question: 'Do you have any concerns about this person\u2019s suitability to work with children or vulnerable groups?',
    type: 'yesno' as const,
    commentIfYes: true,
  },
  disciplinaryOrAllegations: {
    question: 'Are you aware of any disciplinary action, allegations, or investigations involving this person relating to the safety or welfare of children?',
    type: 'yesno' as const,
    commentIfYes: true,
  },
  informalConcerns: {
    question: 'To your knowledge, has this person ever been subject to any safeguarding concerns, however informal?',
    type: 'yesno' as const,
    commentIfYes: true,
  },
}

export const OVERALL_SECTION = {
  wouldReEmploy: { question: 'Would you re-employ / re-engage this person?', type: 'yesno_na' as const },
  wouldRecommend: { question: 'Would you recommend this person for a role working with children?', type: 'yesno' as const },
  additionalComments: { question: 'Any additional comments', type: 'text' as const },
}
