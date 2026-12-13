import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, ExternalLink, FileImage, ImagePlus, Save } from 'lucide-react'
import { supabase } from '../lib/supabase'

type SiteImage = { image_key:string; image_url:string; alt_text:string; placement:string; is_active:boolean; updated_at:string }
const placements = [
  { key:'home.hero', label:'Homepage hero photograph', placement:'hero', alt:'People sharing a moment of connection' },
  { key:'home.community.primary', label:'Homepage community — main photo', placement:'section', alt:'Friends spending time together outdoors' },
  { key:'home.community.secondary', label:'Homepage community — second photo', placement:'section', alt:'A small group having a supportive conversation' },
  { key:'home.stories.featured', label:'Homepage Stories of Hope photo', placement:'section', alt:'People sharing experiences' },
  { key:'home.reads', label:'Homepage Featured reads card photo', placement:'section', alt:'A person reading' },
  { key:'answers.hero', label:'Answers page hero', placement:'hero', alt:'A supportive conversation in a calm setting' },
  { key:'knowledge.hero', label:'Knowledge Centre hero', placement:'hero', alt:'A welcoming mental health learning space' },
  { key:'support.hero', label:'Support Corner hero', placement:'hero', alt:'A supportive conversation' },
  { key:'community.hero', label:'Community page hero', placement:'hero', alt:'People connecting in a supportive community' },
  { key:'faith.hero', label:'Faith & Wellbeing hero', placement:'hero', alt:'A peaceful moment of reflection' },
  { key:'about.hero', label:'About page hero', placement:'hero', alt:'People coming together' },
  { key:'contact.hero', label:'Contact page hero', placement:'hero', alt:'A welcoming space' },
  { key:'directory.hero', label:'Professional Support Directory hero', placement:'hero', alt:'A caring professional conversation' },
]
const photoTip = 'Use a real, calm photo you have permission to share. Wide shape (3:2), at least 1200 × 800 pixels. No identifiable children.'
export default function WebsiteImagesPanel({ userId }: { userId:string }) {
  const [images,setImages]=useState<SiteImage[]>([])
  const [activeKey,setActiveKey]=useState(placements[0].key)
  const [url,setUrl]=useState('')
  const [alt,setAlt]=useState(placements[0].alt)
  const [file,setFile]=useState<File|null>(null)
  const [preview,setPreview]=useState('')
  const [busy,setBusy]=useState(false)
  const [notice,setNotice]=useState('')
  const [error,setError]=useState('')
  const activePlacement=placements.find(p=>p.key===activeKey)??placements[0]
  const current=useMemo(()=>images.find(item=>item.image_key===activeKey),[images,activeKey])

  async function refresh(){
    if(!supabase)return
    const {data,error}=await supabase.from('site_images').select('image_key,image_url,alt_text,placement,is_active,updated_at').order('image_key')
    if(error)throw error
    setImages((data??[]) as SiteImage[])
  }
  useEffect(()=>{void refresh().catch(e=>setError(e instanceof Error?e.message:'Could not load website images.'))},[])
  useEffect(()=>{
    setUrl(current?.image_url??'')
    setAlt(current?.alt_text||activePlacement.alt)
    setFile(null)
    setNotice('')
    setError('')
  },[activeKey,current?.image_url,current?.alt_text])
  useEffect(()=>{
    if(!file){setPreview('');return}
    const objectUrl=URL.createObjectURL(file)
    setPreview(objectUrl)
    return()=>URL.revokeObjectURL(objectUrl)
  },[file])

  async function save(){
    if(!supabase)return
    setBusy(true);setError('');setNotice('')
    try{
      let imageUrl=url.trim()
      if(file){
        if(!file.type.startsWith('image/')||file.size>8*1024*1024)throw Error('Choose an image file up to 8 MB.')
        const ext=file.type==='image/jpeg'?'jpg':file.type.split('/')[1]
        const path=activeKey+'/'+crypto.randomUUID()+'.'+ext
        const {error:uploadError}=await supabase.storage.from('site-images').upload(path,file,{contentType:file.type,upsert:false})
        if(uploadError)throw uploadError
        imageUrl=supabase.storage.from('site-images').getPublicUrl(path).data.publicUrl
      }
      if(!imageUrl)throw Error('Choose an image file or enter an image URL.')
      const parsed=new URL(imageUrl)
      if(parsed.protocol!=='https:'&&parsed.protocol!=='http:')throw Error('Use a valid HTTPS or HTTP image URL.')
      const {error:saveError}=await supabase.from('site_images').upsert({
        image_key:activeKey,image_url:imageUrl,alt_text:alt.trim()||activePlacement.alt,
        placement:activePlacement.placement,is_active:true,updated_by:userId,
      },{onConflict:'image_key'})
      if(saveError)throw saveError
      await refresh()
      setFile(null)
      const loads=await new Promise<boolean>(res=>{const t=new Image();t.onload=()=>res(true);t.onerror=()=>res(false);t.src=imageUrl})
      if(loads)setNotice('Image saved and published. It loads correctly, so the public page will now use it.')
      else setError('Saved, but this image would not load from its web address, so visitors will not see it. Upload the file directly instead of pasting a link, or check that the link opens only the image.')
    }catch(e){setError(e instanceof Error?e.message:'Unable to save this image.')}
    finally{setBusy(false)}
  }

  return <section className="website-images-panel">
    <div className="website-images-heading"><div><span className="eyebrow">SITE APPEARANCE</span><h2>Website Images</h2><p>{photoTip}</p><p>Change photographs on the public website without editing code.</p><p>{photoTip}</p></div><span className="website-images-count"><FileImage size={16}/>{images.length} managed</span></div>
    <div className="website-images-layout">
      <div className="website-images-editor">
        <label>Choose an image placement<select value={activeKey} onChange={e=>setActiveKey(e.target.value)}>{placements.map(p=><option key={p.key} value={p.key}>{p.label}</option>)}</select></label>
        <label>Image URL <span className="field-hint">Paste a direct image link, or upload a file below.</span><input type="url" value={url} onChange={e=>{setUrl(e.target.value);setFile(null)}} placeholder="https://example.com/photo.jpg"/></label>
        <label className="website-image-upload"><ImagePlus size={19}/><span><strong>Upload a new photograph</strong><small>JPG, PNG, WebP or AVIF · up to 8 MB</small></span><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>{setFile(e.target.files?.[0]??null);if(e.target.files?.[0])setUrl('')}}/>{file&&<small className="selected-file">{file.name}</small>}</label>
        <label>Alternative text<input value={alt} maxLength={180} onChange={e=>setAlt(e.target.value)} placeholder="Describe the image for accessibility"/></label>
        <button className="button button-primary" type="button" onClick={()=>void save()} disabled={busy}><Save size={16}/>{busy?'Saving…':'Save and publish image'}</button>
        {notice&&<p className="admin-notice"><CheckCircle2 size={16}/>{notice}</p>}
        {error&&<p className="page-error">{error}</p>}
      </div>
      <div className="website-image-preview"><span className="preview-label">LIVE IMAGE PREVIEW</span>{preview||url?<img src={preview||url} alt={alt||'Selected website image'}/>:<div className="website-image-empty"><FileImage size={34}/><span>No image selected for this placement yet.</span></div>}<div className="website-image-preview-caption"><strong>{activePlacement.label}</strong><small>{current?'Currently published':'No saved image yet'}</small>{current&&<a href={current.image_url} target="_blank" rel="noreferrer">Open current image <ExternalLink size={13}/></a>}</div></div>
    </div>
    <p className="admin-footnote">Changes are stored centrally and appear on the matching public page. Only authorised administrators can publish images.</p>
  </section>
}
