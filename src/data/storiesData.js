export const STORIES_LIST = [
  { id: '1',  type: 'text-only', name: 'David',                  role: 'Patient',             quote: '"உங்களை போல டாக்டர் கிடைப்பது எங்களுக்கு சந்தோஷமான வாழ்க்கை."' },
  { id: '3',  type: 'text-only', name: 'செந்தில் குமார் கணபதி', role: 'Patient',             quote: '"நான் நேரில் பார்த்த கடவுளுக்கு பிறந்தநாள் வாழ்த்துக்கள்."' },
  { id: '5',  type: 'audio',     name: 'Ravi',                   role: 'Patient, Tirupur',    quote: '' },
  { id: '6',  type: 'audio',     name: 'Uma',                    role: 'Patient, Coimbatore', quote: '' },
];

export const FAMILY_LIST = [];

export const STORY_DETAIL = {
  '1': {
    type: 'text-only', name: 'David', role: 'Patient',
    paragraphs: [
      'பலாண்டு பலாண்டு வாழ்ந்து வாழ்த்துகிறேன்.',
      'உங்களை போல டாக்டர் கிடைப்பது எங்களுக்கு சந்தோஷமான வாழ்க்கை.',
      'நீங்கள் 100 வருடம் வரை வாழ வேண்டும் என்று இறைவனை வேண்டுகிறேன்.',
      'God Bless you Sir. Happy Birthday Sir.',
    ],
  },
  '3': {
    type: 'text-only', name: 'செந்தில் குமார் கணபதி', role: 'Patient',
    paragraphs: ['நான் நேரில் பார்த்த கடவுளுக்கு பிறந்தநாள் வாழ்த்துக்கள்.'],
  },
  '5':  { type: 'audio', name: 'Ravi', role: 'Patient, Tirupur',    audio: 'assets/images/stories/Ravi - patient, Tirupur.opus',   transcript: '' },
  '6':  { type: 'audio', name: 'Uma',  role: 'Patient, Coimbatore', audio: 'assets/images/stories/Uma - patient, Coimbatore.opus', transcript: '' },
};

export const PALETTES = [
  { bg: '#EEF2FC', accent: '#5D7FDB', light: 'rgba(93,127,219,0.12)'  },
  { bg: '#FEF3EC', accent: '#E07A3A', light: 'rgba(224,122,58,0.12)'  },
  { bg: '#EDF7F0', accent: '#3A9E68', light: 'rgba(58,158,104,0.12)'  },
  { bg: '#F5EEF8', accent: '#9B59B6', light: 'rgba(155,89,182,0.12)'  },
  { bg: '#FDECEA', accent: '#C0392B', light: 'rgba(192,57,43,0.12)'   },
  { bg: '#EAF4FB', accent: '#2980B9', light: 'rgba(41,128,185,0.12)'  },
];

export const BUTTON_LABEL = {
  'text-only': 'Read',
  'image-text': 'Read Story',
  'audio': 'Play Audio',
};
