export const SUBJECTS = [
    'English Language',
    'Mother Tongue Language',
    'Mathematics',
    'Science',
    'Art',
    'Music',
    'Physical Education',
    'Social Studies',
    'Character and Citizenship Education',
]

export const CLASS_LEVELS = [
    'Primary 1',
    'Primary 2',
    'Primary 3',
    'Primary 4',
    'Primary 5',
    'Primary 6',
]

// follow zod from server
export const EMAIL_REGEX =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+.-]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/
