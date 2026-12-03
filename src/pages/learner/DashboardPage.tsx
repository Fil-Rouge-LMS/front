import { useNavigate } from 'react-router'
import { Learner_Stats } from '../../components/Learner_Stats'
import { My_Courses_Card, type CourseProgress } from '../../components/My_Courses_Card'
import { New_Course_Card } from '../../components/New_Course_Card'
import { Recent_Results_Card, type QuizResult } from '../../components/Recent_Results_Card'
import { Resume_Lesson_Banner } from '../../components/Resume_Lesson_Banner'
import { Secondary_Button } from '../../components/Secondary_Button'
import { useSession } from '../../hooks/useSession'

// TODO: replace with the learner's courses from the API
const MY_COURSES: CourseProgress[] = [
  { title: 'JavaScript moderne', progress: 27 },
  { title: 'Git et GitHub en équipe', progress: 50 },
  { title: 'Bases de données & SQL', progress: 0 },
  { title: 'Premiers pas en Python', progress: 100 },
]

// TODO: replace with the learner's latest quiz results from the API
const RECENT_RESULTS: QuizResult[] = [
  { title: 'Git · quiz du module 2', score: 40 },
  { title: 'JavaScript · quiz du module 1', score: 85 },
  { title: 'Python · mini-projet', score: 85 },
]

export function DashboardPage() {
  const { user } = useSession()
  const navigate = useNavigate()

  return (
    <div>
      {/* ------------------------------ Header ------------------------------ */}
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="text-display-xl">Bonjour {user?.firstName}</h1>
          <p className="max-w-form text-body-lg text-ink-muted">
            Voici où vous en êtes dans vos cours.
          </p>
        </div>

        <Secondary_Button onClick={() => navigate('/catalogue')}>
          Explorer le catalogue
        </Secondary_Button>
      </header>
      {/* -------------------------------------------------------------------- */}



      {/* ------------------------------ Content ----------------------------- */}
      {/* Two columns*/}
      <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,75fr)_minmax(0,25fr)]">

        {/* ----- Left ----- */}
        <div className="flex flex-col gap-6">
          {/* TODO: replace with the learner's lesson in progress from the API */}
          <Resume_Lesson_Banner
            courseTitle="JavaScript moderne"
            lessonTitle="Leçon 3 · Les fonctions fléchées"
            subtitle="Module 2 · Fonctions et portée · 9 min de lecture"
            progress={27}
          />

          <My_Courses_Card courses={MY_COURSES} onSeeAll={() => navigate('/mes-cours')} />
        </div>
        {/* ----------------- */}


        {/* ----- Right ----- */}
        <div className="flex flex-col gap-6">
          <Learner_Stats
            followedCourses={MY_COURSES.length}
            completedCourses={MY_COURSES.filter((course) => course.progress === 100).length}
            // TODO: replace with the number of passed quizzes from the API
            passedQuizzes={6}
          />

          <Recent_Results_Card results={RECENT_RESULTS} />

          {/* TODO: replace with the latest course from the API */}
          <New_Course_Card
            title="React : applications complètes"
            level="advanced"
            moduleCount={6}
            onOpen={() => navigate('/catalogue')}
          />
        </div>
        {/* ----------------- */}

      </div>
      {/* -------------------------------------------------------------------- */}

    </div>
  )
}
