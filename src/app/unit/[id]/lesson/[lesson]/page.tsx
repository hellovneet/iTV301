import UnitPage from "@/components/UnitPage";
export function generateStaticParams(){return Array.from({length:5},(_,u)=>Array.from({length:3},(_,l)=>({id:String(u+1),lesson:String(l)}))).flat();}
export default function Page(){return <UnitPage/>}
