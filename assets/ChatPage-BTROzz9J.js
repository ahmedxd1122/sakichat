import{d as C,b as o,a as g,r as i,g as he,t as m,j as e}from"./index-BaniBbKl.js";import{U as te}from"./UserAvatar-NXCTNBGG.js";import{u as ye}from"./useLang-D0blH3FB.js";import{u as je}from"./r2Upload-DBslvrUy.js";function d({name:r,className:y="w-6 h-6"}){const l={className:y,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},f={"arrow-right":e.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"}),plus:e.jsx("path",{d:"M12 5v14M5 12h14"}),mic:e.jsx("path",{d:"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"}),send:e.jsx("path",{d:"m22 2-7 20-4-9-9-4Z"}),image:e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"}),e.jsx("circle",{cx:"8.5",cy:"8.5",r:"1.5"}),e.jsx("polyline",{points:"21 15 16 10 5 21"})]}),video:e.jsxs(e.Fragment,{children:[e.jsx("polygon",{points:"23 7 16 12 23 17 23 7"}),e.jsx("rect",{x:"1",y:"5",width:"15",height:"14",rx:"2",ry:"2"})]}),play:e.jsx("polygon",{points:"5 3 19 12 5 21 5 3",fill:"currentColor"}),info:e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("line",{x1:"12",y1:"16",x2:"12",y2:"12"}),e.jsx("line",{x1:"12",y1:"8",x2:"12.01",y2:"8"})]}),flag:e.jsxs(e.Fragment,{children:[e.jsx("path",{d:"M5 21V4"}),e.jsx("path",{d:"M5 4c5-3 8 3 14 0v10c-6 3-9-3-14 0"})]}),x:e.jsx("path",{d:"M18 6L6 18M6 6l12 12"})};return e.jsx("svg",{...l,children:f[r]||null})}function ve(r,y){const f={1:{bg:"linear-gradient(135deg,#fff7ed,#ffedd5)",border:"#fdba74",color:"#9a3412"},2:{bg:"linear-gradient(135deg,#eff6ff,#dbeafe)",border:"#93c5fd",color:"#1e40af"},3:{bg:"linear-gradient(135deg,#f5f3ff,#ede9fe)",border:"#c4b5fd",color:"#5b21b6"},4:{bg:"linear-gradient(135deg,#fdf4ff,#fae8ff)",border:"#f0abfc",color:"#86198f"},5:{bg:"linear-gradient(135deg,#fff7ed,#fef3c7)",border:"#fbbf24",color:"#92400e"},6:{bg:"linear-gradient(135deg,#fff1f2,#fce7f3)",border:"#fb7185",color:"#9f1239"}}[Math.max(0,Math.min(r,6))];return f?{background:f.bg,color:f.color,border:`1px solid ${f.border}`,boxShadow:`0 4px 14px ${f.border}55`}:y?{background:"#2563eb",color:"#fff",border:"1px solid #1d4ed8"}:{background:"#fff",color:"#374151",border:"1px solid #e5e7eb"}}function Se({otherUserId:r,onBack:y,onViewProfile:l,onStartVideoCall:f}){const{lang:c}=ye(),N=C(o.messages.getDirectMessages,{otherUserId:r}),s=C(o.profiles.getProfileByUserId,{userId:r}),x=C(o.profiles.getMyProfile),A=!!(s!=null&&s.isPrivateProfile),D=A?"شخصي":(s==null?void 0:s.name)??"...",j=C(o.chatBlocks.getBlockStatus,{otherUserId:r}),se=C(o.typing.getTypingStatus,{otherUserId:r}),re=g(o.messages.sendDirectMessage),ne=g(o.messages.sendDirectImage),ie=g(o.messages.sendDirectVideo),K=g(o.messages.sendDirectVoice),ce=g(o.userReports.reportBySakiId),oe=g(o.messages.markAsRead),le=g(o.messages.generateUploadUrl),{uploadFile:B}=je(),F=g(o.typing.setTyping),[T,O]=i.useState(""),[U,Y]=i.useState(!1),[E,W]=i.useState(!1),[H,Q]=i.useState(0),[de,R]=i.useState(!1),[v,L]=i.useState(null),[ue,Z]=i.useState(!1),[pe,z]=i.useState(!1),[$,q]=i.useState(""),[_,G]=i.useState(!1),J=i.useRef(null),X=i.useRef(null),w=i.useRef(null),I=i.useRef([]),S=i.useRef(null),M=i.useRef(null),b=i.useRef({});he(y,!0),i.useEffect(()=>{var a;(a=J.current)==null||a.scrollIntoView({behavior:"smooth"})},[N]),i.useEffect(()=>{oe({otherUserId:r})},[r]),i.useEffect(()=>()=>{F({otherUserId:r,isTyping:!1}).catch(()=>{})},[r]);const xe=a=>{O(a),F({otherUserId:r,isTyping:a.length>0}).catch(()=>{}),M.current&&clearTimeout(M.current),M.current=setTimeout(()=>{F({otherUserId:r,isTyping:!1}).catch(()=>{})},3e3)},V=async()=>{var a;if(!(!T.trim()||U)){Y(!0),F({otherUserId:r,isTyping:!1}).catch(()=>{});try{await re({receiverId:r,content:T.trim()}),O(""),(a=X.current)==null||a.focus()}catch(t){m.error(t.message)}finally{Y(!1)}}},P=async(a,t)=>{var u;const n=(u=a.target.files)==null?void 0:u[0];if(!(!n||ue)){Z(!0),R(!1);try{let p,h,k;const ae=await B(n,"chat");h=ae.key,k=ae.url,t==="image"?await ne({receiverId:r,imageStorageId:p,imageR2Key:h,imageR2Url:k}):await ie({receiverId:r,videoStorageId:p,videoR2Key:h,videoR2Url:k}),m.success(c==="en"?"Media sent":"تم إرسال الوسائط")}catch(p){m.error(p.message)}finally{Z(!1)}}},fe=async()=>{try{const a=await navigator.mediaDevices.getUserMedia({audio:!0}),t=new MediaRecorder(a);w.current=t,I.current=[],t.ondataavailable=n=>{n.data.size>0&&I.current.push(n.data)},t.start(),W(!0),Q(0),S.current=setInterval(()=>{Q(n=>n+1)},1e3)}catch{m.error(c==="en"?"Mic access denied":"لا يمكن الوصول للميكروفون")}},ee=i.useCallback(async()=>{if(!w.current||!E)return;const a=H;w.current.onstop=async()=>{const t=new Blob(I.current,{type:"audio/webm"});if(a<1){m.error(c==="en"?"Voice message too short":"الرسالة قصيرة جداً");return}try{let n,u,p;const h=new File([t],`voice-${Date.now()}.webm`,{type:t.type||"audio/webm"}),k=await B(h,"chat-voice");u=k.key,p=k.url,await K({receiverId:r,voiceStorageId:n,voiceR2Key:u,voiceR2Url:p,voiceDuration:a})}catch(n){m.error(n.message)}},w.current.stop(),w.current.stream.getTracks().forEach(t=>t.stop()),W(!1),S.current&&clearInterval(S.current)},[E,H,r,K,le,B,c]);i.useEffect(()=>()=>{var a;S.current&&clearInterval(S.current),M.current&&clearTimeout(M.current),(a=w.current)==null||a.stream.getTracks().forEach(t=>t.stop())},[]);const ge=async()=>{const a=$.trim();if(!(!a||_||!(s!=null&&s.sakiId))){G(!0);try{await ce({sakiId:s.sakiId,reason:a,details:`بلاغ من الدردشة الخاصة مع SAKI_ID: ${s.sakiId}`}),m.success(c==="en"?"Report submitted":"تم إرسال البلاغ للإدارة بنجاح"),q(""),z(!1)}catch(t){m.error((t==null?void 0:t.message)||(c==="en"?"Report failed":"فشل إرسال البلاغ"))}finally{G(!1)}}},me=(a,t)=>{var n;v===a?((n=b.current[a])==null||n.pause(),L(null)):(v&&b.current[v]&&b.current[v].pause(),b.current[a]||(b.current[a]=new Audio(t),b.current[a].onended=()=>L(null)),b.current[a].play(),L(a))},be=a=>{const t=a.senderId===(x==null?void 0:x.userId),n=new Date(a.createdAt).toLocaleTimeString("ar-SA",{hour:"2-digit",minute:"2-digit"}),u=t?(x==null?void 0:x.aristocracyLevel)??0:(s==null?void 0:s.aristocracyLevel)??0,p=t?(x==null?void 0:x.aristocracyExpiresAt)??0:(s==null?void 0:s.aristocracyExpiresAt)??0,h=u>0&&(!p||p>Date.now())?u:0;return a.type==="system"?e.jsx("div",{className:"flex justify-center my-4",children:e.jsx("span",{className:"system-msg-pill",children:a.content})},a._id):e.jsxs("div",{className:`flex ${t?"justify-end":"justify-start"} items-start gap-2.5 mb-4`,children:[!t&&e.jsx("div",{onClick:()=>l==null?void 0:l(r),className:"cursor-pointer",children:e.jsx(te,{userId:r,avatarUrl:s==null?void 0:s.avatarUrl,name:D,size:36,showFrame:!A})}),e.jsxs("div",{className:`flex flex-col space-y-1 max-w-[78%] ${t?"items-end":"items-start"}`,children:[!t&&e.jsx("span",{className:"sender-name",children:D}),e.jsxs("div",{className:`bubble ${t?"bubble-me":"bubble-other"}`,style:ve(h,t),children:[a.type==="text"&&e.jsx("p",{className:"text-sm font-medium leading-relaxed",children:a.content}),a.type==="image"&&e.jsx("a",{href:a.imageUrl,target:"_blank",rel:"noreferrer",className:"block relative overflow-hidden rounded-xl",children:e.jsx("img",{src:a.imageUrl,alt:"chat",className:"max-h-60 max-w-full object-cover",loading:"lazy"})}),a.type==="video"&&e.jsx("video",{src:a.videoUrl,controls:!0,playsInline:!0,preload:"metadata",className:"max-h-72 max-w-full rounded-xl bg-black"}),a.type==="voice"&&e.jsxs("div",{className:"flex items-center gap-3 min-w-[140px]",children:[e.jsx("button",{onClick:()=>me(a._id,a.voiceUrl),className:"voice-play-btn",children:e.jsx(d,{name:v===a._id?"x":"play",className:"w-4 h-4"})}),e.jsxs("div",{className:"flex-1 space-y-1",children:[e.jsx("div",{className:"voice-progress-bg",children:e.jsx("div",{className:`voice-progress-bar ${v===a._id?"animate-pulse":""}`,style:{width:"60%"}})}),e.jsxs("span",{className:"voice-duration",children:[Math.floor(a.voiceDuration||a.duration||0),"s"]})]}),e.jsx(d,{name:"mic",className:"w-3.5 h-3.5 opacity-60"})]})]}),e.jsx("span",{className:"msg-time",children:n})]})]},a._id)};return e.jsxs("div",{className:"chat-container",dir:"rtl",children:[e.jsxs("header",{className:"chat-header",children:[e.jsx("button",{onClick:y,className:"header-back-btn",children:e.jsx(d,{name:"arrow-right",className:"w-6 h-6"})}),e.jsxs("div",{className:"header-user-info",onClick:()=>l==null?void 0:l(r),children:[e.jsx(te,{userId:r,avatarUrl:s==null?void 0:s.avatarUrl,name:D,size:40,showFrame:!A}),e.jsxs("div",{className:"flex flex-col",children:[e.jsx("h3",{className:"header-user-name",children:D}),e.jsx("span",{className:"header-user-status",children:se?c==="en"?"typing...":"يكتب الآن...":s!=null&&s.isOnline?c==="en"?"Online":"متصل الآن":c==="en"?"Offline":"غير متصل"})]})]}),e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx("button",{onClick:()=>z(!0),className:"header-info-btn","aria-label":"إبلاغ عن المستخدم",children:e.jsx(d,{name:"flag",className:"w-5 h-5"})}),e.jsx("button",{onClick:()=>l==null?void 0:l(r),className:"header-info-btn","aria-label":"معلومات المستخدم",children:e.jsx(d,{name:"info",className:"w-6 h-6"})})]})]}),e.jsxs("main",{className:"chat-messages-area",children:[N==null?void 0:N.map((a,t)=>{const n=N[t-1],u=!n||new Date(a.createdAt).toDateString()!==new Date(n.createdAt).toDateString();return e.jsxs("div",{children:[u&&e.jsx("div",{className:"flex justify-center my-6",children:e.jsx("span",{className:"date-pill",children:new Date(a.createdAt).toLocaleDateString("ar-SA",{weekday:"long",day:"numeric",month:"long"})})}),be(a)]},a._id)}),e.jsx("div",{ref:J})]}),e.jsx("footer",{className:"chat-input-footer",children:j!=null&&j.isBlockedByMe?e.jsx("div",{className:"w-full text-center py-3 bg-gray-100 text-gray-500 text-sm font-bold rounded-2xl",children:c==="en"?"You blocked this user":"لقد قمت بحظر هذا المستخدم"}):j!=null&&j.isBlockedByOther?e.jsx("div",{className:"w-full text-center py-3 bg-gray-100 text-gray-500 text-sm font-bold rounded-2xl",children:c==="en"?"User blocked you":"هذا المستخدم قام بحظرك"}):e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>R(!0),className:"input-action-btn",children:e.jsx(d,{name:"plus",className:"w-6 h-6"})}),e.jsx("div",{className:"flex-1 relative",children:e.jsx("input",{ref:X,type:"text",value:T,onChange:a=>xe(a.target.value),onKeyDown:a=>a.key==="Enter"&&V(),placeholder:c==="en"?"Write a message...":"اكتب رسالة...",className:"chat-text-input"})}),T.trim()?e.jsx("button",{onClick:V,disabled:U,className:"send-msg-btn",children:e.jsx(d,{name:"send",className:"w-5 h-5 text-white"})}):e.jsx("button",{onPointerDown:a=>{var t,n;(n=(t=a.currentTarget).setPointerCapture)==null||n.call(t,a.pointerId),fe()},onPointerUp:()=>{ee()},onPointerCancel:()=>{ee()},style:{touchAction:"none"},className:`voice-record-btn ${E?"recording-active":""}`,children:e.jsx(d,{name:"mic",className:"w-6 h-6"})})]})}),pe&&e.jsx("div",{className:"fixed inset-0 z-[600] flex items-end justify-center bg-black/40 backdrop-blur-sm",onClick:()=>z(!1),children:e.jsxs("div",{className:"w-full max-w-md rounded-t-[30px] bg-white p-6",dir:"rtl",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"text-lg font-black text-gray-900",children:"إبلاغ عن المستخدم"}),e.jsx("button",{onClick:()=>z(!1),className:"p-2 rounded-full bg-gray-100",children:e.jsx(d,{name:"x",className:"w-5 h-5"})})]}),e.jsx("p",{className:"text-xs text-gray-500 mb-3",children:"سيصل البلاغ إلى لوحة الإدارة للمراجعة. لا تستخدم البلاغات الكاذبة."}),e.jsx("textarea",{value:$,onChange:a=>q(a.target.value),placeholder:"اكتب سبب البلاغ بالتفصيل...",className:"w-full min-h-28 rounded-2xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-900 outline-none focus:border-red-400"}),e.jsx("button",{disabled:!$.trim()||_,onClick:ge,className:"mt-4 w-full rounded-2xl bg-red-600 py-3.5 text-sm font-black text-white disabled:opacity-50",children:_?"جارٍ إرسال البلاغ...":"إرسال البلاغ"})]})}),de&&e.jsx("div",{className:"fixed inset-0 z-[500] flex items-end justify-center bg-black/40 backdrop-blur-sm",onClick:()=>R(!1),children:e.jsxs("div",{className:"w-full max-w-md bg-white rounded-t-[32px] p-6 space-y-6 animate-slide-up",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-lg font-extrabold text-gray-800",children:c==="en"?"Send Media":"إرسال وسائط"}),e.jsx("button",{onClick:()=>R(!1),className:"p-2 bg-gray-100 rounded-full",children:e.jsx(d,{name:"x",className:"w-5 h-5"})})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("label",{className:"media-upload-card",children:[e.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:a=>P(a,"image")}),e.jsx("div",{className:"media-icon-circle bg-gradient-to-tr from-blue-500 to-indigo-600",children:e.jsx(d,{name:"image",className:"w-7 h-7 text-white"})}),e.jsx("span",{className:"media-label",children:c==="en"?"Send Image":"إرسال صورة"})]}),e.jsxs("label",{className:"media-upload-card",children:[e.jsx("input",{type:"file",accept:"video/*",className:"hidden",onChange:a=>P(a,"video")}),e.jsx("div",{className:"media-icon-circle bg-gradient-to-tr from-purple-500 to-pink-600",children:e.jsx(d,{name:"video",className:"w-7 h-7 text-white"})}),e.jsx("span",{className:"media-label",children:c==="en"?"Send Video":"إرسال فيديو"})]})]}),e.jsx("button",{onClick:()=>R(!1),className:"w-full py-4 bg-gray-100 text-gray-700 font-bold text-sm rounded-2xl",children:c==="en"?"Cancel":"إلغاء"})]})}),e.jsx("style",{children:`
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
      `})]})}export{Se as default};
