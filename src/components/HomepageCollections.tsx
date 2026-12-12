import {useEffect,useState} from 'react'
import {ArrowRight} from 'lucide-react'
import {supabase} from '../lib/supabase'
type Item={id:string;resource_type:'test'|'read'|'therapy';title:string;slug:string;category:string;excerpt:string;sort_order:number}
type Answer={id:string;title:string;slug:string;category:string;excerpt:string}
const sections=[
 {id:'therapy',title:'Explore therapy & treatment types',href:'/therapy-types',cta:'Explore all therapy types',limit:6},
 {id:'answers',title:'Answers',href:'/answers',cta:'Explore all answers',limit:6},
 {id:'read',title:'Featured reads',href:'/featured-reads',cta:'Explore all reads',limit:5},
 {id:'test',title:'Mental health tests',href:'/mental-health-tests',cta:'Browse all tests',limit:6}
]
export default function HomepageCollections(){
 const [items,setItems]=useState<Item[]>([]),[answers,setAnswers]=useState<Answer[]>([])
 useEffect(()=>{if(!supabase)return;let active=true;void Promise.all([supabase.from('homepage_resources').select('id,resource_type,title,slug,category,excerpt,sort_order').eq('status','published').order('sort_order'),supabase.from('answers').select('id,title,slug,category,excerpt').eq('status','published').order('sort_order')]).then(([a,b])=>{if(!active)return;if(!a.error)setItems((a.data??[]) as Item[]);if(!b.error)setAnswers((b.data??[]) as Answer[])});return()=>{active=false}},[])
 return <div className="hub">{sections.map(section=>{
  const list:(Item|Answer)[]=(section.id==='answers'?answers:items.filter(x=>x.resource_type===section.id)).slice(0,section.limit)
  if(list.length===0)return null
  return <section className={'hub-section section-wrap hub-'+section.id} key={section.id} id={section.id}>
   <h2>{section.title}</h2>
   {section.id==='test'&&<p className="hub-note">Private reflection activities, not diagnostic tests.</p>}
   <div className="hub-list">{list.map(item=><a href={section.href+'/'+item.slug} key={item.id}>
    <span>{item.category}</span><strong>{item.title}</strong><small>{item.excerpt}</small>
   </a>)}</div>
   <a className="hub-all" href={section.href}>{section.cta} <ArrowRight size={16}/></a>
  </section>})}</div>
}
