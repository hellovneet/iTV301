import UnitPage from "@/components/UnitPage";
import { units } from "@/lib/course";
export function generateStaticParams(){return units.flatMap((unit)=>unit.lessons.map((_,lesson)=>({id:String(unit.id),lesson:String(lesson)})));}
export default function Page(){return <UnitPage/>}

