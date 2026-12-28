module.exports=[(()=>{"use strict";return[13886,a=>{var b=a.i(7997),c=a.i(22734),d=a.i(14747),e=a.i(62434),f=a.i(49588),g=a.i(95936),h=a.i(44425),i=a.i(86460),j=a.i(48739),k=a.i(4161),l=a.i(81591),m=a.i(60445),n=a.i(43272),o=a.i(83586);a.s(["default",0,async function({params:a}){let p=await a,q=await async function(a){let b=d.default.join(process.cwd(),"posts",`${a}.md`),g=c.default.readFileSync(b,"utf8"),{data:h,content:i}=(0,e.default)(g);return i=(i=(i=i.replace(/^(\s*\d+)\.([^ \n])/gm,"$1. $2")).replace(/\r\n/g,"\n").replace(/^[ \t]+$/gm,"")).split(/(```[\s\S]*?```)/g).map((a,b)=>b%2==1?a:a.replace(/\n{3,}/g,a=>{let b=a.length-2;return"\n\n"+"<br/>".repeat(b)+"\n\n"})).join(""),{slug:a,contentHtml:(await (0,f.f)(i)).toString(),toc:function(a){let b=[],c=null;for(let d of a.split(/\r?\n/)){let a=d.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);if(a){let b=a[1][0];if(c){if(b===c.marker&&a[1].length>=c.length&&!a[2].trim()){c=null;continue}}else if("`"!==b||!a[2].includes("`")){c={marker:b,length:a[1].length};continue}}if(c)continue;let e=d.match(/^(#{1,3})\s+(.+)$/);if(e){let a=e[2].trim();b.push({level:e[1].length,text:a,id:a.toLowerCase().replace(/\s+/g,"-")})}}return b}(i),title:h.title,date:h.date,tags:h.tags&&Array.isArray(h.tags)?h.tags:[],cover:h.cover||j.f.defaultPostCover}}(p.slug),r=function(a){let b=d.default.join(process.cwd(),"posts"),f=[];try{f=c.default.readdirSync(b).filter(a=>a.endsWith(".md"))}catch(a){}return f?f.map(a=>{let f=a.replace(/\.md$/,""),g=c.default.readFileSync(d.default.join(b,a),"utf8"),{data:h}=(0,e.default)(g);return{slug:f,title:h.title||"无标题",date:h.date}}).filter(b=>b.slug!==a).slice(0,3):[]}(p.slug);return(0,b.jsxs)("div",{className:"min-h-screen relative pb-20",children:[(0,b.jsx)(h.default,{}),(0,b.jsx)(i.default,{children:(0,b.jsxs)("main",{className:"w-[95%] md:w-[90%] max-w-6xl mx-auto mt-24 md:mt-28 flex flex-col lg:flex-row gap-6 md:gap-8 relative z-10",children:[(0,b.jsxs)("article",{className:"flex-1 bg-white/60 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 dark:border-white/10 overflow-hidden transition-colors duration-700",children:[(0,b.jsx)("div",{className:"w-full aspect-video bg-slate-200 dark:bg-slate-700 relative group",children:(0,b.jsx)("img",{src:q.cover,alt:"封面",className:"w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105"})}),(0,b.jsxs)("div",{className:"p-5 md:p-12 relative",children:[(0,b.jsx)(m.default,{}),(0,b.jsxs)("header",{className:"mb-6 md:mb-8 border-b border-slate-300/50 dark:border-slate-700 pb-5 md:pb-6 relative",children:[(0,b.jsx)("h1",{className:"text-2xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight transition-colors duration-700 pr-16 md:pr-24 leading-snug",children:q.title}),(0,b.jsxs)("div",{className:"flex flex-wrap items-center gap-2 md:gap-3",children:[(0,b.jsxs)("div",{className:"flex items-center gap-1.5 md:gap-2 text-indigo-700 dark:text-indigo-400 font-bold bg-white/30 dark:bg-slate-900/50 px-3 md:px-4 py-1.5 md:py-2 rounded-full w-max text-xs md:text-sm transition-colors duration-700 shadow-sm border border-white/20 dark:border-white/5",children:[(0,b.jsx)("svg",{className:"w-3 h-3 md:w-4 md:h-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:(0,b.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"})}),"写作时间：",q.date]}),q.tags.map(a=>(0,b.jsxs)("div",{className:"flex items-center gap-1 text-pink-600 dark:text-pink-400 font-bold bg-white/30 dark:bg-slate-900/50 px-2.5 md:px-3 py-1.5 md:py-2 rounded-full text-xs md:text-sm transition-colors duration-700 shadow-sm border border-white/20 dark:border-white/5",children:[(0,b.jsx)("span",{className:"text-[10px] md:text-xs opacity-70",children:"#"})," ",a]},a))]})]}),(0,b.jsxs)("div",{className:"relative",children:[(0,b.jsx)("style",{children:`
                  .prose h1 { font-size: 1.8rem !important; font-weight: 900 !important; margin-bottom: 1.2rem !important; margin-top: 2rem !important; line-height: 1.3 !important; color: inherit !important; }
                  .prose h2 { font-size: 1.5rem !important; font-weight: 800 !important; margin-bottom: 1rem !important; margin-top: 1.5rem !important; color: inherit !important; }
                  .prose h3 { font-size: 1.2rem !important; font-weight: 700 !important; margin-bottom: 0.8rem !important; color: inherit !important; }
                  .prose p { font-size: 0.95rem !important; line-height: 1.75 !important; color: inherit !important; }
                  
                  .prose a { color: #6366f1 !important; text-decoration: none !important; font-weight: 600 !important; border-bottom: 1px dashed #6366f1 !important; transition: all 0.3s ease !important; }
                  .prose a:hover { color: #4f46e5 !important; border-bottom-style: solid !important; background-color: rgba(99, 102, 241, 0.1) !important; padding: 0 0.2rem !important; border-radius: 0.2rem !important; }
                  .dark .prose a { color: #818cf8 !important; border-bottom-color: #818cf8 !important; }
                  .dark .prose a:hover { color: #a5b4fc !important; background-color: rgba(129, 140, 248, 0.15) !important; }

                  .prose ul { list-style-type: disc !important; padding-left: 1.5rem !important; font-size: 0.95rem !important; }
                  .prose ol { list-style-type: decimal !important; padding-left: 1.5rem !important; font-size: 0.95rem !important; }
                  .prose li { display: list-item !important; margin-bottom: 0.5rem !important; }
                  
                  .prose ul ul, .prose ol ul { list-style-type: circle !important; margin-top: 0.25rem !important; margin-bottom: 0.25rem !important; }
                  .prose ol ol, .prose ul ol { list-style-type: lower-alpha !important; margin-top: 0.25rem !important; margin-bottom: 0.25rem !important; }
                  
                  .prose del { text-decoration-color: inherit !important; opacity: 0.6; }
                  
                  /* 🌟 引用块专属果冻极客风样式补丁 */
                  .prose blockquote {
                    border-left: 4px solid #6366f1 !important;
                    background-color: rgba(99, 102, 241, 0.05) !important;
                    padding: 1rem 1.5rem !important;
                    margin: 1.5rem 0 !important;
                    border-radius: 0 1.25rem 1.25rem 0 !important;
                    font-style: italic !important;
                    color: #64748b !important;
                  }
                  .prose blockquote p {
                    margin: 0 !important; 
                    color: inherit !important;
                  }
                  .dark .prose blockquote {
                    border-left-color: #818cf8 !important;
                    background-color: rgba(129, 140, 248, 0.1) !important;
                    color: #94a3b8 !important;
                  }
                  
                  .prose pre {
                    background-color: #282c34 !important; color: #abb2bf !important;
                    padding: 1rem !important; border-radius: 0.75rem !important;
                    overflow-x: auto !important; box-shadow: inset 0 0 10px rgba(0,0,0,0.3) !important;
                    margin-top: 1rem !important; margin-bottom: 1rem !important;
                  }
                  
                  .prose pre code, .prose p code, .prose li code { 
                    font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, ui-monospace, monospace !important; 
                    font-variant-ligatures: contextual !important; 
                  }
                  .prose pre code { 
                    background-color: transparent !important; 
                    padding: 0 !important; 
                    color: inherit !important; 
                    font-size: 0.85em !important; 
                  }
                  
                  /* 🌟 GFM 表格：边框 + 表头底色 + 宽表格横向滚动（防止列内容互相覆盖） */
                  .prose table {
                    display: block !important;
                    overflow-x: auto !important;
                    white-space: nowrap !important;
                    border-collapse: collapse !important;
                    width: 100% !important;
                    margin: 1.5rem 0 !important;
                    font-size: 0.95rem !important;
                  }
                  .prose thead { background-color: rgba(99, 102, 241, 0.08) !important; }
                  .prose th, .prose td {
                    border: 1px solid #cbd5e1 !important;
                    padding: 0.5rem 0.85rem !important;
                    text-align: left !important;
                    white-space: normal !important;
                  }
                  .prose th { font-weight: 700 !important; }
                  .dark .prose th, .dark .prose td { border-color: #475569 !important; }

                  .prose code::before, .prose code::after { content: none !important; }
                  .prose p code, .prose li code { background-color: rgba(99, 102, 241, 0.1) !important; color: #6366f1 !important; padding: 0.1rem 0.3rem !important; border-radius: 0.25rem !important; font-weight: 600 !important; font-size: 0.85em !important; }
                  .dark .prose p code, .dark .prose li code { background-color: rgba(99, 102, 241, 0.2) !important; color: #818cf8 !important; }
                  .prose img { display: block !important; margin: 1.5rem auto !important; border-radius: 1rem !important; box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important; max-width: 100% !important; height: auto !important; }

                  .prose pre code .hljs-comment, .prose pre code .hljs-quote { color: #5c6370 !important; font-style: italic !important; }
                  .prose pre code .hljs-doctag, .prose pre code .hljs-keyword, .prose pre code .hljs-formula { color: #c678dd !important; }
                  .prose pre code .hljs-keyword.type_, .prose pre code .hljs-type { color: #c678dd !important; } 
                  .prose pre code .hljs-section, .prose pre code .hljs-name, .prose pre code .hljs-selector-tag, .prose pre code .hljs-deletion, .prose pre code .hljs-subst { color: #e06c75 !important; }
                  .prose pre code .hljs-literal { color: #56b6c2 !important; }
                  .prose pre code .hljs-string, .prose pre code .hljs-regexp, .prose pre code .hljs-addition, .prose pre code .hljs-attribute, .prose pre code .hljs-meta-string { color: #98c379 !important; }
                  .prose pre code .hljs-built_in, .prose pre code .hljs-class .hljs-title, .prose pre code .hljs-title.class_ { color: #e6c07b !important; } 
                  .prose pre code .hljs-attr, .prose pre code .hljs-variable, .prose pre code .hljs-template-variable, .prose pre code .hljs-selector-class, .prose pre code .hljs-selector-attr, .prose pre code .hljs-selector-pseudo, .prose pre code .hljs-number { color: #d19a66 !important; }
                  .prose pre code .hljs-symbol, .prose pre code .hljs-bullet, .prose pre code .hljs-link, .prose pre code .hljs-meta, .prose pre code .hljs-selector-id, .prose pre code .hljs-title, .prose pre code .hljs-title.function_ { color: #61aeee !important; } 

                  @media (min-width: 768px) {
                    .prose h1 { font-size: 3rem !important; font-weight: 950 !important; margin-bottom: 2rem !important; margin-top: 3rem !important; line-height: 1.1 !important; }
                    .prose h2 { font-size: 2.2rem !important; margin-bottom: 1.5rem !important; margin-top: 2rem !important; }
                    .prose h3 { font-size: 1.5rem !important; margin-bottom: 1rem !important; }
                    .prose p { font-size: 1.15rem !important; line-height: 1.85 !important; }
                    
                    .prose ul, .prose ol { padding-left: 2rem !important; font-size: 1.1rem !important; }
                    
                    .prose pre { padding: 1.25rem !important; margin-top: 1.5rem !important; margin-bottom: 1.5rem !important; }
                    .prose pre code { font-size: 0.9em !important; }
                    .prose p code, .prose li code { padding: 0.2rem 0.4rem !important; font-size: 0.9em !important; border-radius: 0.375rem !important;}
                    .prose img { margin: 2rem auto !important; border-radius: 2rem !important; box-shadow: 0 20px 50px rgba(0,0,0,0.15) !important; }
                  }
                `}),(0,b.jsx)("div",{id:"article-content",className:"prose prose-slate dark:prose-invert prose-base md:prose-lg max-w-none text-slate-800 dark:text-slate-200 transition-colors duration-700 scroll-smooth",dangerouslySetInnerHTML:{__html:q.contentHtml}})]}),(0,b.jsx)("div",{className:"mt-12 md:mt-16",children:(0,b.jsx)(n.default,{})})]})]}),(0,b.jsxs)("aside",{className:"w-full lg:w-[320px] flex flex-col gap-6 flex-shrink-0",children:[(0,b.jsxs)("div",{className:"bg-white/60 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl text-center",children:[(0,b.jsx)("div",{className:"w-20 h-20 mx-auto rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-md mb-4 transition-transform duration-500 hover:rotate-3",children:(0,b.jsx)("img",{src:j.f.avatarUrl,alt:"avatar",className:"w-full h-full rounded-full object-cover bg-white"})}),(0,b.jsx)("h3",{className:"text-xl font-bold text-slate-900 dark:text-white mb-2",children:j.f.authorName}),(0,b.jsx)("p",{className:"text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium mb-4",children:j.f.bio}),(0,b.jsx)(k.default,{})]}),(0,b.jsx)(o.default,{}),(0,b.jsxs)("div",{className:"bg-white/60 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-white/40 dark:border-white/10 shadow-xl",children:[(0,b.jsx)("h3",{className:"font-black text-slate-900 dark:text-white mb-4 border-l-4 border-indigo-500 pl-2 text-sm",children:"RECOMMENDED"}),(0,b.jsx)("div",{className:"space-y-4",children:r.map(a=>(0,b.jsxs)(g.default,{href:`/posts/${a.slug}`,className:"group block",children:[(0,b.jsx)("h4",{className:"text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1",children:a.title}),(0,b.jsx)("p",{className:"text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-bold uppercase",children:a.date})]},a.slug))})]}),q.toc.length>0&&(0,b.jsx)(l.default,{toc:q.toc})]})]})})]})},"dynamicParams",0,!1,"generateStaticParams",0,async function(){let a=d.default.join(process.cwd(),"posts");return c.default.existsSync(a)?c.default.readdirSync(a).filter(a=>a.endsWith(".md")).map(a=>({slug:a.replace(/\.md$/,"")})):[]}])},13065,a=>{let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call the default export of [project]/components/ClientTOC.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/ClientTOC.tsx","default");a.s(["default",0,b])},81591,a=>{var b=a.i(13065);a.n(b)}]})(),32441,function(a){a.n(a.i(13886))}];

//# sourceMappingURL=_0qqz-igyvamk8._.js.map