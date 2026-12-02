import UnitPage from "@/components/UnitPage";
export function generateStaticParams(){return Array.from({length:5},(_,i)=>({id:String(i+1)}));}
export default function Page(){return <UnitPage/>}
