import { notFound } from "next/navigation";
import SimulationShell from "@/components/simulation/SimulationShell";
import { massivePeCase } from "@/data/seed-cases/massivePe";
import { acuteRespiratoryFailureArdsCase } from "@/data/seed-cases/lectureOne";

export default async function SimulationPage({ params }) {
  const { caseId } = await params;
  if (caseId !== acuteRespiratoryFailureArdsCase.id) notFound();
  return <SimulationShell caseDefinition={acuteRespiratoryFailureArdsCase} />;
}

