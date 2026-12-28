module.exports=[(()=>{"use strict";return[29691,a=>{var b=a.i(7997),c=a.i(22734),d=a.i(14747),e=a.i(62434),f=a.i(49588),g=a.i(44425),h=a.i(86460),i=a.i(30140),j=a.i(717);function k(a,b,f){let g=d.default.join(process.cwd(),a);return c.default.existsSync(g)?c.default.readdirSync(g).filter(a=>a.endsWith(".md")).map(h=>{let i=c.default.readFileSync(d.default.join(g,h),"utf8"),{data:j}=(0,e.default)(i);return{id:`${a}-${h}`,type:b,title:j.title||h.replace(".md",""),date:j.date?new Date(j.date).toISOString():"1970-01-01T00:00:00Z",url:`/${f}/${h.replace(".md","")}`}}):[]}a.s(["default",0,async function(){let a=d.default.join(process.cwd(),"app","about","about.md"),l="博主很懒，还没有写自我介绍哦...",m="https://bu.dusays.com/2026/03/24/69c23dc278c78.jpg";try{let b=c.default.readFileSync(a,"utf8"),{data:d,content:g}=(0,e.default)(b);d.cover&&(m=d.cover),g=(g=(g=(g=g.replace(/^```\s*$/gm,"```cpp")).replace(/^(\s*\d+)\.([^ \n])/gm,"$1. $2")).replace(/\r\n/g,"\n").replace(/^[ \t]+$/gm,"")).split(/(```[\s\S]*?```|~~~[\s\S]*?~~~)/g).map((a,b)=>b%2==1?a:a.replace(/\n{3,}/g,a=>{let b=a.length-2;return"\n\n"+"<br>".repeat(b)+"\n\n"})).join(""),l=(await (0,f.f)(g)).toString()}catch(a){console.error("读取 about.md 失败",a)}let n=k("posts","文章","posts"),o=k("chatters","杂谈","chatter"),p=k("moments","说说","moments"),q=[...n,...o,...p].sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime());return(0,b.jsxs)("div",{className:"min-h-screen relative pb-20",children:[(0,b.jsx)(g.default,{}),(0,b.jsx)(h.default,{children:(0,b.jsxs)("main",{className:"w-[95%] md:w-[90%] max-w-4xl mx-auto mt-24 md:mt-28 relative z-10",children:[(0,b.jsx)("style",{dangerouslySetInnerHTML:{__html:`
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
            
            /* 🌟 删除线强制展现 */
            .prose s, .prose del { text-decoration-line: line-through !important; opacity: 0.6; }

            /* 🌟 引用块专属果冻极客风样式补丁 */
            .prose blockquote {
              border-left: 4px solid #6366f1 !important;
              background-color: rgba(99, 102, 241, 0.05) !important;
              padding: 1rem 1.5rem !important;
              margin: 1.5rem 0 !important;
              border-radius: 0 1.25rem 1.25rem 0 !important;
              font-style: italic !important;
              color: #64748b !important;
              quotes: none !important; /* 强制移除 Tailwind 原生的丑陋大引号 */
            }
            .prose blockquote p {
              margin: 0 !important; 
              color: inherit !important;
            }
            /* 🌟 彻底杀掉 Tailwind Typography 生成的前后伪元素引号！ */
            .prose blockquote p::before,
            .prose blockquote p::after {
              display: none !important;
              content: none !important;
            }
            
            .dark .prose blockquote {
              border-left-color: #818cf8 !important;
              background-color: rgba(129, 140, 248, 0.1) !important;
              color: #94a3b8 !important;
            }
            
            /* 🌟 果冻极客风代码字体：更圆滑、更饱满！大圆角拉满！ */
            .prose pre {
              background-color: #282c34 !important; color: #abb2bf !important;
              padding: 1rem !important; border-radius: 1.25rem !important;
              overflow-x: auto !important; box-shadow: inset 0 0 10px rgba(0,0,0,0.3) !important;
              margin-top: 1rem !important; margin-bottom: 1rem !important;
            }
            
            .prose pre code, .prose p code, .prose li code { 
              font-family: ui-rounded, 'Quicksand', 'Nunito', 'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Source Code Pro', Menlo, Monaco, Consolas, monospace !important;
              font-variant-ligatures: contextual !important;
              font-weight: 500 !important;
              letter-spacing: 0.02em !important;
            }
            
            .prose pre code { 
              background-color: transparent !important; 
              padding: 0 !important; 
              color: inherit !important; 
              font-size: 0.85em !important; 
            }
            
            .prose code::before, .prose code::after { content: none !important; }
            
            .prose p code, .prose li code { 
              background-color: rgba(99, 102, 241, 0.1) !important; color: #6366f1 !important; 
              padding: 0.2rem 0.4rem !important; border-radius: 0.5rem !important; font-size: 0.85em !important; 
            }
            .dark .prose p code, .dark .prose li code { background-color: rgba(99, 102, 241, 0.2) !important; color: #818cf8 !important; }
            
            /* 🌟 确保前台生成的 <br> 占据真实的垂直空间 */
            .prose br { display: block !important; content: "" !important; margin-top: 0.5em !important; }

            .prose img { display: block !important; margin: 1.5rem auto !important; border-radius: 1rem !important; box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important; max-width: 100% !important; height: auto !important; }

            /* 🌟 Atom One Dark 顶级补丁 */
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
              
              .prose pre { padding: 1.25rem !important; margin-top: 1.5rem !important; margin-bottom: 1.5rem !important; border-radius: 1.5rem !important; }
              .prose pre code { font-size: 0.9em !important; }
              .prose p code, .prose li code { padding: 0.2rem 0.4rem !important; font-size: 0.9em !important; border-radius: 0.375rem !important;}
              .prose img { margin: 2rem auto !important; border-radius: 2rem !important; box-shadow: 0 20px 50px rgba(0,0,0,0.15) !important; }
            }
          `}}),(0,b.jsx)(j.Suspense,{fallback:(0,b.jsx)("div",{className:"h-96 flex items-center justify-center text-slate-500 font-bold animate-pulse",children:"正在载入档案..."}),children:(0,b.jsx)(i.default,{contentHtml:l,coverImage:m,activities:q})})]})})]})}])},33607,a=>{let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call the default export of [project]/components/AboutClient.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/AboutClient.tsx","default");a.s(["default",0,b])},30140,a=>{var b=a.i(33607);a.n(b)}]})(),36124,function(a){a.n(a.i(29691))}];

//# sourceMappingURL=_0sc_okq2qw62u._.js.map