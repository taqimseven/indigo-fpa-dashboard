import {Dashboard} from "@/components/dashboard";
import {modules} from "@/lib/navigation";
import {notFound} from "next/navigation";
export function generateStaticParams(){return modules.filter(x=>x[0]!=="overview").map(x=>({module:x[0]}))}
export default async function Page({params}:{params:Promise<{module:string}>}){const {module}=await params;const entry=modules.find(x=>x[0]===module);if(!entry)notFound();return <Dashboard module={entry[0]}/>}
