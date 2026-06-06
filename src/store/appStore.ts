import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  name: string;
  email: string;
}

export interface Answer {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  upvotes: number;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  collegeId?: string;
  collegeName?: string;
  author: string;
  createdAt: string;
  upvotes: number;
  answers: Answer[];
}

interface AppState {
  // Auth
  user: User | null;
  savedColleges: string[]; // collegeIds
  compareList: string[]; // collegeIds to compare
  authModalOpen: boolean;
  
  // Q&A
  questions: Question[];

  // Actions
  login: (name: string, email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  setAuthModalOpen: (open: boolean) => void;
  toggleSaveCollege: (id: string) => void;
  toggleCompareCollege: (id: string) => void;
  clearCompareList: () => void;
  
  // Q&A Actions
  addQuestion: (title: string, content: string, collegeId?: string, collegeName?: string) => void;
  addAnswer: (questionId: string, content: string) => void;
  upvoteQuestion: (questionId: string) => void;
  upvoteAnswer: (questionId: string, answerId: string) => void;
}

const initialQuestions: Question[] = [
  {
    id: 'q1',
    title: 'Is BITS Pilani CSE worth the high fees compared to top NITs CSE?',
    content: 'I have a choice between BITS Pilani CSE and NIT Trichy CSE. BITS fees are around 20-22 Lakhs total, while NIT is much cheaper. Is the Practice School and zero attendance policy worth the premium?',
    collegeId: 'bits-pilani',
    collegeName: 'BITS Pilani',
    author: 'Aarav Mehta',
    createdAt: '2026-05-28T10:15:00Z',
    upvotes: 18,
    answers: [
      {
        id: 'a1_1',
        author: 'Siddharth Sharma',
        content: 'Absolutely. The BITS brand value, zero attendance (giving you time to pursue side projects/coding), and the 6-month Practice School (internship) are unmatched. Most top product companies hire directly from PS-2. Go for BITS if you can afford it without taking a massive loan.',
        createdAt: '2026-05-28T14:30:00Z',
        upvotes: 12
      },
      {
        id: 'a1_2',
        author: 'Pooja Hegde',
        content: 'If you have financial constraints, NIT Trichy is a stellar choice. You will save 15+ Lakhs, and top recruiters also visit NIT Trichy. But if money is not an issue, BITS CSE has a slight edge in peer quality and flexibility.',
        createdAt: '2026-05-29T09:12:00Z',
        upvotes: 7
      }
    ]
  },
  {
    id: 'q2',
    title: 'What is the cutoff rank trend for AIIMS Delhi MBBS?',
    content: 'I am preparing for NEET 2026/2027. What NEET rank do I need to secure admission into AIIMS Delhi MBBS for the general category?',
    collegeId: 'aiims-delhi',
    collegeName: 'AIIMS Delhi',
    author: 'Rohan Deshmukh',
    createdAt: '2026-06-01T08:00:00Z',
    upvotes: 24,
    answers: [
      {
        id: 'a2_1',
        author: 'Dr. Shruti Sen',
        content: 'For the general category, you generally need to be in the Top 50 to 80 AIR (All India Rank) in NEET. The competition is intense and typically requires a score of 705+ out of 720. Start practicing mock tests early!',
        createdAt: '2026-06-01T12:00:00Z',
        upvotes: 15
      }
    ]
  },
  {
    id: 'q3',
    title: 'Does IIM Ahmedabad accept freshers with no work experience?',
    content: 'I am in my final year of B.Com. I have good acads (95/93/85) but no work experience. Do freshers get calls from IIM Ahmedabad if they score high in CAT?',
    collegeId: 'iim-ahmedabad',
    collegeName: 'IIM Ahmedabad',
    author: 'Neha Aggarwal',
    createdAt: '2026-06-02T11:20:00Z',
    upvotes: 14,
    answers: [
      {
        id: 'a3_1',
        author: 'Anuj Kothari (PGP 24)',
        content: 'Yes, IIMA accepts freshers! Around 25-30% of the batch consists of freshers. With your stellar academics (95/93/85), you stand a great chance. You will need a 99.5+ percentile in CAT to secure a call, and then clear the AWT & PI round. Focus on CAT prep!',
        createdAt: '2026-06-02T16:45:00Z',
        upvotes: 19
      }
    ]
  }
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      savedColleges: [],
      compareList: [],
      authModalOpen: false,
      questions: initialQuestions,

      login: (name, email) => set({ user: { name, email } }),
      signup: (name, email) => set({ user: { name, email } }),
      logout: () => set({ user: null, savedColleges: [], compareList: [] }),
      setAuthModalOpen: (open) => set({ authModalOpen: open }),

      toggleSaveCollege: (id) => set((state) => {
        const isSaved = state.savedColleges.includes(id);
        const savedColleges = isSaved
          ? state.savedColleges.filter((cId) => cId !== id)
          : [...state.savedColleges, id];
        return { savedColleges };
      }),

      toggleCompareCollege: (id) => set((state) => {
        const isComparing = state.compareList.includes(id);
        if (isComparing) {
          return { compareList: state.compareList.filter((cId) => cId !== id) };
        } else {
          // Limit to max 4 colleges for comparison
          if (state.compareList.length >= 4) {
            return state; // Do nothing or let UI handle limit notice
          }
          return { compareList: [...state.compareList, id] };
        }
      }),

      clearCompareList: () => set({ compareList: [] }),

      addQuestion: (title, content, collegeId, collegeName) => set((state) => {
        const author = state.user ? state.user.name : 'Anonymous Student';
        const newQuestion: Question = {
          id: `q-${Date.now()}`,
          title,
          content,
          collegeId,
          collegeName,
          author,
          createdAt: new Date().toISOString(),
          upvotes: 0,
          answers: []
        };
        return { questions: [newQuestion, ...state.questions] };
      }),

      addAnswer: (questionId, content) => set((state) => {
        const author = state.user ? state.user.name : 'Anonymous Expert';
        const updatedQuestions = state.questions.map((q) => {
          if (q.id === questionId) {
            const newAnswer: Answer = {
              id: `a-${Date.now()}`,
              author,
              content,
              createdAt: new Date().toISOString(),
              upvotes: 0
            };
            return {
              ...q,
              answers: [...q.answers, newAnswer]
            };
          }
          return q;
        });
        return { questions: updatedQuestions };
      }),

      upvoteQuestion: (questionId) => set((state) => {
        const updatedQuestions = state.questions.map((q) => {
          if (q.id === questionId) {
            return { ...q, upvotes: q.upvotes + 1 };
          }
          return q;
        });
        return { questions: updatedQuestions };
      }),

      upvoteAnswer: (questionId, answerId) => set((state) => {
        const updatedQuestions = state.questions.map((q) => {
          if (q.id === questionId) {
            const updatedAnswers = q.answers.map((a) => {
              if (a.id === answerId) {
                return { ...a, upvotes: a.upvotes + 1 };
              }
              return a;
            });
            return { ...q, answers: updatedAnswers };
          }
          return q;
        });
        return { questions: updatedQuestions };
      })
    }),
    {
      name: 'college-platform-storage', // localstorage key
      partialize: (state) => ({
        user: state.user,
        savedColleges: state.savedColleges,
        compareList: state.compareList,
        questions: state.questions
      })
    }
  )
);
