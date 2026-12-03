import { useNavigate } from 'react-router'
import { Learner_Stats } from '../../components/Learner_Stats'
import { My_Courses_Card, type CourseProgress } from '../../components/My_Courses_Card'
import { New_Course_Card } from '../../components/New_Course_Card'
import { Recent_Results_Card, type QuizResult } from '../../components/Recent_Results_Card'
import { Secondary_Button } from '../../components/Secondary_Button'
import { useCatalogue } from '../../hooks/useCatalogue'
import { useSession } from '../../hooks/useSession'

export function DashboardPage() {
  const { user } = useSession()
  const navigate = useNavigate()

  // TODO: load the learner's courses and quiz results once the API exposes
  // the enrollments and the progression
  const myCourses: CourseProgress[] = []
  const recentResults: QuizResult[] = []

  // The catalogue is sorted newest first: its first course is the latest one
  const { data: catalogue } = useCatalogue({ limit: 1 })
  const latestCourse = catalogue?.courses[0]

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
          <My_Courses_Card courses={myCourses} onSeeAll={() => navigate('/mes-cours')} />
        </div>
        {/* ----------------- */}


        {/* ----- Right ----- */}
        <div className="flex flex-col gap-6">
          <Learner_Stats
            followedCourses={myCourses.length}
            completedCourses={myCourses.filter((course) => course.progress === 100).length}
            // TODO: count the passed quizzes once the API exposes them
            passedQuizzes={0}
          />

          <Recent_Results_Card results={recentResults} />

          {latestCourse && (
            <New_Course_Card
              title={latestCourse.title}
              level={latestCourse.level}
              moduleCount={latestCourse.moduleCount}
              onOpen={() => navigate('/catalogue')}
            />
          )}
        </div>
        {/* ----------------- */}

      </div>
      {/* -------------------------------------------------------------------- */}

    </div>
  )
}
