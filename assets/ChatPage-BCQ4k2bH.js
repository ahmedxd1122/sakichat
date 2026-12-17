import{d as T,b as c,a as h,r as i,g as je,t as y,j as e}from"./index-cAqlaaWT.js";import{U as ne}from"./UserAvatar-CNWxVeIX.js";import{u as we}from"./useLang-CY8L1NHj.js";import{u as ve}from"./r2Upload-DaXmiDA7.js";function u({name:n,className:w="w-6 h-6"}){const l={className:w,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},m={"arrow-right":e.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"}),plus:e.jsx("path",{d:"M12 5v14M5 12h14"}),mic:e.jsx("path",{d:"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"}),send:e.jsx("path",{d:"m22 2-7 20-4-9-9-4Z"}),image:e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"}),e.jsx("circle",{cx:"8.5",cy:"8.5",r:"1.5"}),e.jsx("polyline",{points:"21 15 16 10 5 21"})]}),video:e.jsxs(e.Fragment,{children:[e.jsx("polygon",{points:"23 7 16 12 23 17 23 7"}),e.jsx("rect",{x:"1",y:"5",width:"15",height:"14",rx:"2",ry:"2"})]}),play:e.jsx("polygon",{points:"5 3 19 12 5 21 5 3",fill:"currentColor"}),info:e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("line",{x1:"12",y1:"16",x2:"12",y2:"12"}),e.jsx("line",{x1:"12",y1:"8",x2:"12.01",y2:"8"})]}),flag:e.jsxs(e.Fragment,{children:[e.jsx("path",{d:"M5 21V4"}),e.jsx("path",{d:"M5 4c5-3 8 3 14 0v10c-6 3-9-3-14 0"})]}),x:e.jsx("path",{d:"M18 6L6 18M6 6l12 12"})};return e.jsx("svg",{...l,children:m[n]||null})}function ke(n,w){const m={1:{bg:"linear-gradient(135deg,#fff7ed,#ffedd5)",border:"#fdba74",color:"#9a3412"},2:{bg:"linear-gradient(135deg,#eff6ff,#dbeafe)",border:"#93c5fd",color:"#1e40af"},3:{bg:"linear-gradient(135deg,#f5f3ff,#ede9fe)",border:"#c4b5fd",color:"#5b21b6"},4:{bg:"linear-gradient(135deg,#fdf4ff,#fae8ff)",border:"#f0abfc",color:"#86198f"},5:{bg:"linear-gradient(135deg,#fff7ed,#fef3c7)",border:"#fbbf24",color:"#92400e"},6:{bg:"linear-gradient(135deg,#fff1f2,#fce7f3)",border:"#fb7185",color:"#9f1239"}}[Math.max(0,Math.min(n,6))];return m?{background:m.bg,color:m.color,border:`1px solid ${m.border}`,boxShadow:`0 4px 14px ${m.border}55`}:w?{background:"#2563eb",color:"#fff",border:"1px solid #1d4ed8"}:{background:"#fff",color:"#374151",border:"1px solid #e5e7eb"}}function Ce({otherUserId:n,onBack:w,onViewProfile:l,onStartVideoCall:m}){const{lang:o}=we(),R=T(c.messages.getDirectMessages,{otherUserId:n}),s=T(c.profiles.getProfileByUserId,{userId:n}),x=T(c.profiles.getMyProfile),A=!!(s!=null&&s.isPrivateProfile),D=A?"شخصي":(s==null?void 0:s.name)??"...",v=T(c.chatBlocks.getBlockStatus,{otherUserId:n}),ie=T(c.typing.getTypingStatus,{otherUserId:n}),oe=h(c.messages.sendDirectMessage),ce=h(c.messages.sendDirectImage),le=h(c.messages.sendDirectVideo),Y=h(c.messages.sendDirectVoice),de=h(c.userReports.reportBySakiId),ue=h(c.messages.markAsRead),B=h(c.messages.generateUploadUrl),{uploadFile:L}=ve(),F=h(c.typing.setTyping),[z,W]=i.useState(""),[H,Q]=i.useState(!1),[I,Z]=i.useState(!1),[q,G]=i.useState(0),[pe,S]=i.useState(!1),[k,$]=i.useState(null),[xe,J]=i.useState(!1),[fe,E]=i.useState(!1),[O,X]=i.useState(""),[_,V]=i.useState(!1),P=i.useRef(null),ee=i.useRef(null),N=i.useRef(null),U=i.useRef([]),M=i.useRef(null),C=i.useRef(null),j=i.useRef({});je(w,!0),i.useEffect(()=>{var a;(a=P.current)==null||a.scrollIntoView({behavior:"smooth"})},[R]),i.useEffect(()=>{ue({otherUserId:n})},[n]),i.useEffect(()=>()=>{F({otherUserId:n,isTyping:!1}).catch(()=>{})},[n]);const ge=a=>{W(a),F({otherUserId:n,isTyping:a.length>0}).catch(()=>{}),C.current&&clearTimeout(C.current),C.current=setTimeout(()=>{F({otherUserId:n,isTyping:!1}).catch(()=>{})},3e3)},ae=async()=>{var a;if(!(!z.trim()||H)){Q(!0),F({otherUserId:n,isTyping:!1}).catch(()=>{});try{await oe({receiverId:n,content:z.trim()}),W(""),(a=ee.current)==null||a.focus()}catch(t){y.error(t.message)}finally{Q(!1)}}},te=async(a,t)=>{var p;const r=(p=a.target.files)==null?void 0:p[0];if(!(!r||xe)){J(!0),S(!1);try{let d,f,g;try{const b=await L(r,"chat");f=b.key,g=b.url}catch{const b=await B(),re=await fetch(b,{method:"POST",headers:{"Content-Type":r.type||"application/octet-stream"},body:r});if(!re.ok)throw new Error("فشل رفع الملف إلى التخزين");const K=await re.json();if(d=K==null?void 0:K.storageId,!d)throw new Error("لم يتم إرجاع معرف الملف")}t==="image"?await ce({receiverId:n,imageStorageId:d,imageR2Key:f,imageR2Url:g}):await le({receiverId:n,videoStorageId:d,videoR2Key:f,videoR2Url:g}),y.success(o==="en"?"Media sent":"تم إرسال الوسائط")}catch(d){y.error(d.message)}finally{J(!1)}}},me=async()=>{try{const a=await navigator.mediaDevices.getUserMedia({audio:!0}),t=new MediaRecorder(a);N.current=t,U.current=[],t.ondataavailable=r=>{r.data.size>0&&U.current.push(r.data)},t.start(),Z(!0),G(0),M.current=setInterval(()=>{G(r=>r+1)},1e3)}catch{y.error(o==="en"?"Mic access denied":"لا يمكن الوصول للميكروفون")}},se=i.useCallback(async()=>{if(!N.current||!I)return;const a=q;N.current.onstop=async()=>{const t=new Blob(U.current,{type:"audio/webm"});if(a<1){y.error(o==="en"?"Voice message too short":"الرسالة قصيرة جداً");return}try{let r,p,d;try{const f=new File([t],`voice-${Date.now()}.webm`,{type:t.type||"audio/webm"}),g=await L(f,"chat-voice");p=g.key,d=g.url}catch{const f=await B(),g=await fetch(f,{method:"POST",headers:{"Content-Type":t.type||"audio/webm"},body:t});if(!g.ok)throw new Error("فشل رفع التسجيل الصوتي");const b=await g.json();if(r=b==null?void 0:b.storageId,!r)throw new Error("لم يتم حفظ التسجيل الصوتي")}await Y({receiverId:n,voiceStorageId:r,voiceR2Key:p,voiceR2Url:d,voiceDuration:a})}catch(r){y.error(r.message)}},N.current.stop(),N.current.stream.getTracks().forEach(t=>t.stop()),Z(!1),M.current&&clearInterval(M.current)},[I,q,n,Y,B,L,o]);i.useEffect(()=>()=>{var a;M.current&&clearInterval(M.current),C.current&&clearTimeout(C.current),(a=N.current)==null||a.stream.getTracks().forEach(t=>t.stop())},[]);const be=async()=>{const a=O.trim();if(!(!a||_||!(s!=null&&s.sakiId))){V(!0);try{await de({sakiId:s.sakiId,reason:a,details:`بلاغ من الدردشة الخاصة مع SAKI_ID: ${s.sakiId}`}),y.success(o==="en"?"Report submitted":"تم إرسال البلاغ للإدارة بنجاح"),X(""),E(!1)}catch(t){y.error((t==null?void 0:t.message)||(o==="en"?"Report failed":"فشل إرسال البلاغ"))}finally{V(!1)}}},he=(a,t)=>{var r;k===a?((r=j.current[a])==null||r.pause(),$(null)):(k&&j.current[k]&&j.current[k].pause(),j.current[a]||(j.current[a]=new Audio(t),j.current[a].onended=()=>$(null)),j.current[a].play(),$(a))},ye=a=>{const t=a.senderId===(x==null?void 0:x.userId),r=new Date(a.createdAt).toLocaleTimeString("ar-SA",{hour:"2-digit",minute:"2-digit"}),p=t?(x==null?void 0:x.aristocracyLevel)??0:(s==null?void 0:s.aristocracyLevel)??0,d=t?(x==null?void 0:x.aristocracyExpiresAt)??0:(s==null?void 0:s.aristocracyExpiresAt)??0,f=p>0&&(!d||d>Date.now())?p:0;return a.type==="system"?e.jsx("div",{className:"flex justify-center my-4",children:e.jsx("span",{className:"system-msg-pill",children:a.content})},a._id):e.jsxs("div",{className:`flex ${t?"justify-end":"justify-start"} items-start gap-2.5 mb-4`,children:[!t&&e.jsx("div",{onClick:()=>l==null?void 0:l(n),className:"cursor-pointer",children:e.jsx(ne,{userId:n,avatarUrl:s==null?void 0:s.avatarUrl,name:D,size:36,showFrame:!A})}),e.jsxs("div",{className:`flex flex-col space-y-1 max-w-[78%] ${t?"items-end":"items-start"}`,children:[!t&&e.jsx("span",{className:"sender-name",children:D}),e.jsxs("div",{className:`bubble ${t?"bubble-me":"bubble-other"}`,style:ke(f,t),children:[a.type==="text"&&e.jsx("p",{className:"text-sm font-medium leading-relaxed",children:a.content}),a.type==="image"&&e.jsx("a",{href:a.imageUrl,target:"_blank",rel:"noreferrer",className:"block relative overflow-hidden rounded-xl",children:e.jsx("img",{src:a.imageUrl,alt:"chat",className:"max-h-60 max-w-full object-cover",loading:"lazy"})}),a.type==="video"&&e.jsx("video",{src:a.videoUrl,controls:!0,playsInline:!0,preload:"metadata",className:"max-h-72 max-w-full rounded-xl bg-black"}),a.type==="voice"&&e.jsxs("div",{className:"flex items-center gap-3 min-w-[140px]",children:[e.jsx("button",{onClick:()=>he(a._id,a.voiceUrl),className:"voice-play-btn",children:e.jsx(u,{name:k===a._id?"x":"play",className:"w-4 h-4"})}),e.jsxs("div",{className:"flex-1 space-y-1",children:[e.jsx("div",{className:"voice-progress-bg",children:e.jsx("div",{className:`voice-progress-bar ${k===a._id?"animate-pulse":""}`,style:{width:"60%"}})}),e.jsxs("span",{className:"voice-duration",children:[Math.floor(a.voiceDuration||a.duration||0),"s"]})]}),e.jsx(u,{name:"mic",className:"w-3.5 h-3.5 opacity-60"})]})]}),e.jsx("span",{className:"msg-time",children:r})]})]},a._id)};return e.jsxs("div",{className:"chat-container",dir:"rtl",children:[e.jsxs("header",{className:"chat-header",children:[e.jsx("button",{onClick:w,className:"header-back-btn",children:e.jsx(u,{name:"arrow-right",className:"w-6 h-6"})}),e.jsxs("div",{className:"header-user-info",onClick:()=>l==null?void 0:l(n),children:[e.jsx(ne,{userId:n,avatarUrl:s==null?void 0:s.avatarUrl,name:D,size:40,showFrame:!A}),e.jsxs("div",{className:"flex flex-col",children:[e.jsx("h3",{className:"header-user-name",children:D}),e.jsx("span",{className:"header-user-status",children:ie?o==="en"?"typing...":"يكتب الآن...":s!=null&&s.isOnline?o==="en"?"Online":"متصل الآن":o==="en"?"Offline":"غير متصل"})]})]}),e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx("button",{onClick:()=>E(!0),className:"header-info-btn","aria-label":"إبلاغ عن المستخدم",children:e.jsx(u,{name:"flag",className:"w-5 h-5"})}),e.jsx("button",{onClick:()=>l==null?void 0:l(n),className:"header-info-btn","aria-label":"معلومات المستخدم",children:e.jsx(u,{name:"info",className:"w-6 h-6"})})]})]}),e.jsxs("main",{className:"chat-messages-area",children:[R==null?void 0:R.map((a,t)=>{const r=R[t-1],p=!r||new Date(a.createdAt).toDateString()!==new Date(r.createdAt).toDateString();return e.jsxs("div",{children:[p&&e.jsx("div",{className:"flex justify-center my-6",children:e.jsx("span",{className:"date-pill",children:new Date(a.createdAt).toLocaleDateString("ar-SA",{weekday:"long",day:"numeric",month:"long"})})}),ye(a)]},a._id)}),e.jsx("div",{ref:P})]}),e.jsx("footer",{className:"chat-input-footer",children:v!=null&&v.isBlockedByMe?e.jsx("div",{className:"w-full text-center py-3 bg-gray-100 text-gray-500 text-sm font-bold rounded-2xl",children:o==="en"?"You blocked this user":"لقد قمت بحظر هذا المستخدم"}):v!=null&&v.isBlockedByOther?e.jsx("div",{className:"w-full text-center py-3 bg-gray-100 text-gray-500 text-sm font-bold rounded-2xl",children:o==="en"?"User blocked you":"هذا المستخدم قام بحظرك"}):e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>S(!0),className:"input-action-btn",children:e.jsx(u,{name:"plus",className:"w-6 h-6"})}),e.jsx("div",{className:"flex-1 relative",children:e.jsx("input",{ref:ee,type:"text",value:z,onChange:a=>ge(a.target.value),onKeyDown:a=>a.key==="Enter"&&ae(),placeholder:o==="en"?"Write a message...":"اكتب رسالة...",className:"chat-text-input"})}),z.trim()?e.jsx("button",{onClick:ae,disabled:H,className:"send-msg-btn",children:e.jsx(u,{name:"send",className:"w-5 h-5 text-white"})}):e.jsx("button",{onPointerDown:a=>{var t,r;(r=(t=a.currentTarget).setPointerCapture)==null||r.call(t,a.pointerId),me()},onPointerUp:()=>{se()},onPointerCancel:()=>{se()},style:{touchAction:"none"},className:`voice-record-btn ${I?"recording-active":""}`,children:e.jsx(u,{name:"mic",className:"w-6 h-6"})})]})}),fe&&e.jsx("div",{className:"fixed inset-0 z-[600] flex items-end justify-center bg-black/40 backdrop-blur-sm",onClick:()=>E(!1),children:e.jsxs("div",{className:"w-full max-w-md rounded-t-[30px] bg-white p-6",dir:"rtl",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-lg font-black text-gray-900",children:"إبلاغ عن المستخدم"}),e.jsx("button",{onClick:()=>E(!1),className:"p-2 rounded-full bg-gray-100",children:e.jsx(u,{name:"x",className:"w-5 h-5"})})]}),e.jsx("p",{className:"text-xs text-gray-500 mb-3",children:"سيصل البلاغ إلى لوحة الإدارة للمراجعة. لا تستخدم البلاغات الكاذبة."}),e.jsx("textarea",{value:O,onChange:a=>X(a.target.value),placeholder:"اكتب سبب البلاغ بالتفصيل...",className:"w-full min-h-28 rounded-2xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-900 outline-none focus:border-red-400"}),e.jsx("button",{disabled:!O.trim()||_,onClick:be,className:"mt-4 w-full rounded-2xl bg-red-600 py-3.5 text-sm font-black text-white disabled:opacity-50",children:_?"جارٍ إرسال البلاغ...":"إرسال البلاغ"})]})}),pe&&e.jsx("div",{className:"fixed inset-0 z-[500] flex items-end justify-center bg-black/40 backdrop-blur-sm",onClick:()=>S(!1),children:e.jsxs("div",{className:"w-full max-w-md bg-white rounded-t-[32px] p-6 space-y-6 animate-slide-up",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-lg font-extrabold text-gray-800",children:o==="en"?"Send Media":"إرسال وسائط"}),e.jsx("button",{onClick:()=>S(!1),className:"p-2 bg-gray-100 rounded-full",children:e.jsx(u,{name:"x",className:"w-5 h-5"})})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("label",{className:"media-upload-card",children:[e.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:a=>te(a,"image")}),e.jsx("div",{className:"media-icon-circle bg-gradient-to-tr from-blue-500 to-indigo-600",children:e.jsx(u,{name:"image",className:"w-7 h-7 text-white"})}),e.jsx("span",{className:"media-label",children:o==="en"?"Send Image":"إرسال صورة"})]}),e.jsxs("label",{className:"media-upload-card",children:[e.jsx("input",{type:"file",accept:"video/*",className:"hidden",onChange:a=>te(a,"video")}),e.jsx("div",{className:"media-icon-circle bg-gradient-to-tr from-purple-500 to-pink-600",children:e.jsx(u,{name:"video",className:"w-7 h-7 text-white"})}),e.jsx("span",{className:"media-label",children:o==="en"?"Send Video":"إرسال فيديو"})]})]}),e.jsx("button",{onClick:()=>S(!1),className:"w-full py-4 bg-gray-100 text-gray-700 font-bold text-sm rounded-2xl",children:o==="en"?"Cancel":"إلغاء"})]})}),e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap');
        
        .chat-container {
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, #EBF5FF 0%, #F5F9FF 30%, #FFFFFF 100%);
          display: flex;
          flex-direction: column;
          font-family: 'Tajawal', sans-serif;
        }

        .chat-header {
          position: sticky;
          top: 0;
          z-index: 40;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid #f1f5f9;
        }

        .header-back-btn {
          padding: 8px;
          color: #374151;
          border: none;
          background: none;
          cursor: pointer;
        }

        .header-user-info {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .header-user-name {
          font-size: 15px;
          font-weight: 800;
          color: #1f2937;
        }

        .header-user-status {
          font-size: 10px;
          font-weight: 600;
          color: #10b981;
        }

        .header-info-btn {
          padding: 8px;
          color: #9ca3af;
          border: none;
          background: none;
          cursor: pointer;
        }

        .chat-messages-area {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
        }

        .date-pill {
          font-size: 10px;
          font-weight: 800;
          background: rgba(0, 0, 0, 0.05);
          color: #6b7280;
          padding: 4px 12px;
          border-radius: 999px;
        }

        .system-msg-pill {
          font-size: 10px;
          font-weight: 700;
          color: #9ca3af;
          background: rgba(243, 244, 246, 0.8);
          padding: 4px 14px;
          border-radius: 999px;
        }

        .sender-name {
          font-size: 11px;
          font-weight: 700;
          color: #9ca3af;
          margin-right: 4px;
        }

        .bubble {
          padding: 10px 14px;
          border-radius: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
        }

        .bubble-me {
          background: #2563eb;
          color: white;
          border-top-left-radius: 4px;
        }

        .bubble-other {
          background: white;
          color: #374151;
          border-top-right-radius: 4px;
          border: 1px solid #f1f5f9;
        }

        .msg-time {
          font-size: 9px;
          font-weight: 600;
          color: #9ca3af;
          margin-top: 2px;
        }

        .chat-input-footer {
          padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
          background: white;
          border-top: 1px solid #f1f5f9;
        }

        .input-action-btn {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: #f3f4f6;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
        }

        .chat-text-input {
          width: 100%;
          background: #f3f4f6;
          border-radius: 14px;
          padding: 12px 16px;
          font-size: 14px;
          font-weight: 600;
          color: #1f2937;
          border: none;
          outline: none;
        }

        .send-msg-btn {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        .voice-record-btn {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: #f3f4f6;
          color: #374151;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .recording-active {
          background: #ef4444;
          color: white;
          animation: pulse-red 1.5s infinite;
        }

        @keyframes pulse-red {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }

        .media-upload-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 20px;
          background: #f9fafb;
          border-radius: 24px;
          border: 1px solid #f1f5f9;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .media-upload-card:active {
          transform: scale(0.95);
        }

        .media-icon-circle {
          width: 56px;
          height: 56px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .media-label {
          font-size: 12px;
          font-weight: 800;
          color: #374151;
        }

        .voice-play-btn {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          color: white;
        }

        .bubble-other .voice-play-btn {
          background: #eff6ff;
          color: #2563eb;
        }

        .voice-progress-bg {
          height: 4px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 999px;
          overflow: hidden;
        }

        .bubble-other .voice-progress-bg {
          background: #f3f4f6;
        }

        .voice-progress-bar {
          height: 100%;
          background: white;
        }

        .bubble-other .voice-progress-bar {
          background: #2563eb;
        }

        .voice-duration {
          font-size: 9px;
          font-weight: 700;
          opacity: 0.8;
        }

        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `})]})}export{Ce as default};
