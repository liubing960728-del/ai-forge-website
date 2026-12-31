const resourceKeys=["kb-01-onboarding-map", "kb-13-role-15min-drills", "kb-14-aiforge-industry-guide", "kb-02-vibe-coding-direction", "kb-03-llm-wiki-architecture", "kb-05-minimax-h3-comfyui", "kb-09-workflow-packaging-audit", "kb-15-vibe-coding-18ch-full", "kb-04-copybook-48-tips", "kb-07-google-ultra-guide", "kb-08-gpt63-codex-config", "kb-06-short-drama-pack", "kb-16-member-onboarding-guide", "kb-10-ecommerce-visual-qa", "kb-11-finance-tax-training", "kb-12-enterprise-diagnosis-case", "ag-quote", "ag-trade", "ag-visual", "ag-sop", "ag-media", "ag-dev", "way-ai-foreign-trade-workbench", "way-alibaba-accio-agent-chinese", "way-ai-product-image-agent-for-ecommerce", "way-feishu-multidimensional-automation-tutorial", "way-feishu-multi-dimension-table-tutorial", "way-feishu-multidimensional-table-funds-management-system", "way-n8n-feishu-automation", "way-gpt-image-2-review-tutorial", "way-codex-from-zero-to-master-2"];
const groups=[
'首页|智造魔方|全站搜索|今日 AI 小任务|最新精选内容|个性化学习推荐',
'新手入门|AI 第一课|入门学习路线|AI 通俗百科|AI 避坑指南|AI 能力测试',
'AI 百宝箱|精选 AI 工具|提示词模板|学习资料库|AI 工具对比|自动化工作流|智能体与 Skill',
'实战课堂|AI 办公|AI 图片|AI 视频|AI 自媒体|AI 电商|AI 编程|企业 AI 应用',
'社区广场|社区动态|线上线下活动|新手问题互助|每周实战挑战|成员作品馆|成员名片|城市社区',
'项目共创|真问题墙|企业需求|人才匹配|项目招募|商业落地案例',
'关于我们|品牌故事|发起人介绍|社群权益|加入智造场|商务合作'
].map(x=>x.split('|'))
const rootLinks=['#/','#/learn/21','#/learn/33','#/learn/41','#/learn/51','#/learn/62','#/learn/71']
const sections=groups.flatMap(([g,...items],i)=>items.map((name,j)=>({name,g,i,id:String((i+1)*10+j+1)})))
const url=id=>id=='11'?'#/':'#/learn/'+id
const submenu=i=>sections.filter(x=>x.i===i)
 .sort((a,b)=>i===5?['62','65','61','63','64'].indexOf(a.id)-['62','65','61','63','64'].indexOf(b.id):0)
 .map(x=>'<a data-drawer-close href="'+url(x.id)+'">'+x.name+'</a>').join('')
if(document.querySelector('#practiceNav')){
 document.querySelector('#practiceNav').innerHTML=groups.map(([name],i)=>'<a href="index.html'+rootLinks[i]+'">'+name+'</a>').join('')
}else{
const nav=document.querySelector('.main-nav')
nav.innerHTML=groups.map(([g],i)=>`<div class="branch"><a class="nav-link" href="${rootLinks[i]}">${g}</a><div>${submenu(i)}</div></div>`).join('')
document.querySelector('.drawer-nav').innerHTML=groups.map(([g],i)=>`<details name="nav"><summary>${g}</summary>${submenu(i)}</details>`).join('')
document.querySelector('#lookup').onsubmit=e=>{e.preventDefault();location.hash='/learn/12?q='+encodeURIComponent(e.target.querySelector('input').value.trim())}
document.querySelector('#quick').innerHTML=groups.slice(1).map(([g],i)=>`<a href="${rootLinks[i+1]}">${g}</a>`).join('')
const mapping={21:[0,1],22:[0,1,12],24:[9,13],31:[0,22,23,29,30],32:[1,8,5,18],35:[25,28,6],36:[6,16,17,18,19,20,21],41:[26,27,25,1],42:[29,24,13],43:[5,11],44:[20,11],45:[13,24,22,23,18],46:[3,30,7,10],47:[2,15,14,16,17,19],62:[15],65:[13,14]}
window.forgeRoute=function(page,id,params,resources,events,members,join,enterprise){
 const section=sections.find(x=>x.id===id)
 const active=page==='learn'?section?.i:({home:0,resources:2,events:4,about:6})[page]
 nav.querySelectorAll('.nav-link').forEach((a,i)=>{
  a.classList.toggle('active',active===i)
  if(active===i)a.setAttribute('aria-current','true')
  else a.removeAttribute('aria-current')
 })
 const roles=document.querySelector('#rolesSection')
 document.querySelector('#roleStore').append(roles)
 if(page!=='learn')return
 const el=document.querySelector('#learn')
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const row=(href,title,desc='',badge='')=>`<a class="entry" href="${href}"><div>${badge?'<small>'+badge+'</small>':''}<b>${esc(title)}</b>${desc?'<p>'+esc(desc)+'</p>':''}</div></a>`
 const docs=list=>list.map(a=>row('#/resources/'+encodeURIComponent(a.id),a.title,a.summary,a.access_level==='public'?'公开阅读':a.access_level==='member_blueprint'?'思路蓝图预览':'会员资料预览')).join('')
 const tasks=['把一段话变成 5 页 PPT 汇报大纲','把聊天记录整理成待办清单','把随手记改成群通知']
 const practice=q=>tasks.map((t,k)=>!q||t.toLowerCase().includes(q)?row('practice.html?'+k+'#from='+encodeURIComponent(location.hash),t,'看示例 · 跟着做 · 检查结果'):'').join('')
 const team=members.filter(x=>x.id!=='hub')
 const list=sections.map(x=>({...x,html:row(url(x.id),x.name,x.g)}))
 const feed=e=>row('#/events',e.title,e.delivery_status_label+'　'+e.summary)
 const title=section?.name||'全部栏目'
 document.title=title+' · 智造场'
 let body=''
 switch(id){
 case '12':body='<input type="search" id="query" aria-label="全站搜索" placeholder="搜栏目、练习、资料、活动或发起人"><div id="results" aria-live="polite"></div>';break
 case '13':body=practice();break
 case '14':body=docs(resources.filter(x=>x.featured).concat(resources.filter(x=>!x.featured)).slice(0,6));break
 case '22':body='<p>先认识工具，再选一道 15 分钟练习。完成后，用自己的脱敏素材再做一次。</p>'+row(url(13),'打开三道新手练习');break
 case '24':body='<h3>第一次用 AI，先避开这五个坑</h3><ol><li>先用一个小任务试用工具，再决定是否付费。</li><li>关键事实回到原始资料核对。</li><li>提前去掉客户姓名、报价和财务明细。</li><li>先完成一个步骤，再考虑自动化。</li><li>做商品图时逐项检查颜色、结构和标识。</li></ol>';break
 case '15':body='<div id=roleHost></div>';break
 case '41':body=practice();break
 case '51':body=events.slice(3).map(feed).join('');break
 case '52':body='<h3>第一期线下沙龙 · AI 零门槛上手第一课</h3><p>筹备中 · 东莞 · 90 分钟。一起认识工具、练习整理消息和回复询盘。日期与场地待定。</p>'+events.slice(0,3).map(feed).join('');break
 case '53':body='<p>提问前，先去掉客户姓名、联系方式和内部报价。可以照着下面的例子描述你卡住的地方。</p><blockquote>我想做一份 5 页汇报，照着示例试了，但每页都像长文章。怎样让 AI 每页只保留一个结论？</blockquote>'+row(url(74),'联系社群客服');break
 case '62':case '75':body='<p>请说明希望解决的问题、当前做法和想要的结果。请勿附上客户信息或原始业务单据。</p><button class="btn btn-primary" id="business">联系共创团队</button>';break
 case '71':body='<h3>立足东莞，智造未来。</h3><p>智造场是一个立足东莞、面向全球的 AI 实战共创社区。我们把全球 AI 新工具带到东莞的共学活动中，让初学者、开发者和企业伙伴一起动手，解决工作和生活里的真问题。</p><h3>我们的愿景</h3><p>致力于成为东莞规模最大、最具影响力的 AI 社群。</p><h3>让真问题，遇见真解法。</h3><p>从一件小事开始，分享做法和踩过的坑，让下一位伙伴更容易上手。</p>'+row('#/about','了解智造场与共创伙伴');break
 case '72':case '56':body='<p>首批发起共创者</p>'+team.map(m=>row('#/about?member='+m.id,m.name,m.role)).join('');break
 case '73':body=[...document.querySelectorAll('.gift-item')].map(x=>'<h3>'+esc(x.querySelector('h3').textContent)+'</h3><p>'+esc(x.querySelector('p').textContent)+'</p>').join('')+row(url(74),'加入智造场');break
 case '74':body='<p>添加官方微信（微信号：RHAI0608），备注「智造场」了解最新入群方式与共学安排。</p><button class="btn btn-primary" id="contact">查看官方微信</button>'+row(url(73),'了解社群权益');break
 case 'all':body='<div class="catalog">'+groups.map(([g],i)=>'<section><h3>0'+(i+1)+'　'+g+'</h3>'+submenu(i)+'</section>').join('')+'</div>';break
 }
 const picks=(mapping[id]||[]).map(k=>resources.find(a=>a.id===resourceKeys[k])).filter(Boolean)
 body+=docs(picks)
 if(id==='62')body+='<h3><a href="#/learn/65">商业落地案例</a></h3>'+docs(mapping[65].map(k=>resources.find(a=>a.id===resourceKeys[k])).filter(Boolean))
 el.innerHTML=id==='12'?'<h1>全站搜索</h1>'+body:`<div class="trail"><a href="#/">首页</a>　/　<a href="#/learn/all">全部栏目</a>　${section?' /　'+section.g:''}</div><h1>${title}</h1>`+(section?'<div class="siblings">'+submenu(section.i)+'</div>':'')+(body||'<div class="soon"><img src="assets/logo.svg" alt=""><h2>敬请期待</h2><a href="#/learn/13">先做一道 AI 小任务</a></div>')
 el.querySelectorAll('.siblings a').forEach(a=>{if(a.hash===location.hash.split('?')[0])a.setAttribute('aria-current','page')})
 if(id==='15')el.querySelector('#roleHost').append(roles)
 if(id==='74')el.querySelector('#contact').onclick=()=>join()
 if(['62','75'].includes(id))el.querySelector('#business').onclick=()=>enterprise('enterprise')
 if(id==='12'){
 const q=el.querySelector('#query')
 q.value=params.get('q')||''
 q.oninput=()=>{
 const term=q.value.trim().toLowerCase()
 const match=x=>x.toLowerCase().includes(term)
 const results=el.querySelector('#results')
 history.replaceState(history.state,'','#/learn/12'+(q.value?'?q='+encodeURIComponent(q.value):''))
 if(!term){results.innerHTML='<h3>先试一道练习</h3>'+practice();return}
 results.innerHTML=practice(term)+list.filter(x=>match(x.g+x.name)).map(x=>x.html).join('')+docs(resources.filter(x=>match([x.title,x.summary,x.tags,x.detail?.source].join(' '))))+events.filter(x=>match(x.title+x.summary)).map(feed).join('')+team.filter(x=>match(x.name+x.role)).map(x=>row('#/about?member='+x.id,x.name,x.role)).join('')||'<p>没有找到相关内容，换个词试试。</p>'
 results.insertAdjacentHTML('afterbegin','<p>找到 '+results.querySelectorAll('.entry').length+' 项结果</p>')
 }
 q.oninput()
 }
 window.scrollTo({top:0,behavior:'instant'})
}
nav.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  const branch=e.target.closest('.branch')
  branch.querySelector('a').focus()
  branch.classList.add('closed')
 }
})
nav.addEventListener('focusin',e=>e.target.closest('.branch')?.classList.remove('closed'))
nav.addEventListener('pointerover',e=>e.target.closest('.branch')?.classList.remove('closed'))
nav.addEventListener('click',e=>{
 if(e.target.closest('a'))requestAnimationFrame(()=>{
  const heading=document.querySelector('.route-view.active h1')
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 })
})

}
