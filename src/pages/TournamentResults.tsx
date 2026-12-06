import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import useTournament from "@/hooks/useTournament"
import { DashboardStats } from "@/components/DashboardStats"
import { ResultTable } from "@/components/ResultTable/ResultTable"
import { TournamentHeader } from "@/components/TournamentHeader"

export function TournamentResults() {
  const { id } = useParams()
  const [liderName, setLiderName] = useState<string | undefined>("")

  const { tournamentData } = useTournament(id !== undefined ? id : "")

  useEffect(() => {
    document.title = tournamentData?.name ?? ""
  }, [tournamentData?.name])

  const body =
    id !== undefined ? (
      <>
        {!tournamentData?.is_finished && (
          <DashboardStats pilotName={liderName} tournament={tournamentData} />
        )}
        <ResultTable
          setLider={setLiderName}
          tournamentCode={id}
          title={tournamentData?.name}
          season={tournamentData?.from_to}
          isFinished={tournamentData?.is_finished}
        />
      </>
    ) : null

  return (
    <>
      {tournamentData && <TournamentHeader tournament={tournamentData} />}
      {tournamentData && body}
    </>
  )
}
