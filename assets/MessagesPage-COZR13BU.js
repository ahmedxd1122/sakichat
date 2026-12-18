import{d as j,b as f,a as w,r as b,g as D,t as y,j as e}from"./index-B135hydO.js";import E from"./ChatPage-B5wjBzMg.js";import{V,a as W}from"./VipBadge-v1qu6FKA.js";import{U as R}from"./UserAvatar-D010KFxu.js";import{L as H}from"./LevelBadgeInline-BT9wC-xv.js";import{u as Q}from"./useLang-Ujr2RKCW.js";import"./r2Upload-B88we4TF.js";import"./aristocracy-C7O2Gsbm.js";import"./levelSystem-C9PAkTNt.js";const X={charge:"💰",diamond_received:"💎",family_invite:"👨‍👩‍👧‍👦",gift_received:"🎁",cp_ring:"💍",system:"🔔",follow:"👤",like:"❤️",comment:"💬",mention:"📢"},Y={charge:"#f59e0b",diamond_received:"#3b82f6",family_invite:"#8b5cf6",gift_received:"#ec4899",cp_ring:"#ef4444",system:"#6b7280",follow:"#10b981",like:"#ef4444",comment:"#3b82f6",mention:"#f59e0b"};function G(t){const a=Date.now()-t,i=Math.floor(a/6e4),n=Math.floor(a/36e5),r=Math.floor(a/864e5);return i<1?"الآن":i<60?`منذ ${i} د`:n<24?`منذ ${n} س`:r<7?`منذ ${r} ي`:new Date(t).toLocaleDateString("ar-SA",{month:"short",day:"numeric"})}function J({onBack:t}){const a=j(f.notifications.getMyNotifications),i=w(f.notifications.markAllRead),n=w(f.store.respondToCpRing),[r,x]=b.useState(null),[c,m]=b.useState(null),d=(a==null?void 0:a.filter(o=>["charge","system","diamond_received","family_invite","gift_received","cp_ring","follow","like","comment","mention"].includes(o.type)))??[];b.useEffect(()=>{i().catch(()=>{})},[]),D(t,!0);const p=b.useCallback(async(o,g)=>{x(o);try{await n({userItemId:o,accept:g}),y.success(g?"قبلت الخاتم 💍":"رفضت الخاتم")}catch(v){y.error(v.message)}finally{x(null)}},[n]);return e.jsxs("div",{className:"flex flex-col min-h-screen bg-white",dir:"rtl",children:[e.jsx("div",{className:"sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm",children:e.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 pt-safe",children:[e.jsx("button",{onClick:t,className:"w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center active:scale-90 transition-transform flex-shrink-0",children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#333",strokeWidth:"2.5",strokeLinecap:"round",children:e.jsx("path",{d:"M9 18l6-6-6-6"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-gray-900 font-black text-lg",children:"إشعارات النظام"}),d.length>0&&e.jsxs("p",{className:"text-gray-400 text-xs",children:[d.length," إشعار"]})]}),e.jsx("div",{className:"w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center",children:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#9ca3af",strokeWidth:"2",children:[e.jsx("path",{d:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"}),e.jsx("path",{d:"M13.73 21a2 2 0 01-3.46 0"})]})})]})}),e.jsx("div",{className:"flex-1 overflow-y-auto",children:a?d.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-24 gap-4 px-8",children:[e.jsx("div",{className:"w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center",children:e.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"#d1d5db",strokeWidth:"1.5",children:[e.jsx("path",{d:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"}),e.jsx("path",{d:"M13.73 21a2 2 0 01-3.46 0"})]})}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-gray-800 font-bold text-base",children:"لا توجد إشعارات"}),e.jsx("p",{className:"text-gray-400 text-sm mt-1",children:"ستظهر هنا إشعارات النظام والتنبيهات"})]})]}):e.jsx("div",{className:"divide-y divide-gray-50",children:d.map(o=>e.jsx(K,{notif:o,cpLoading:r,onCpRespond:p,onImageClick:m},o._id))}):e.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full animate-spin",style:{border:"3px solid #e5e7eb",borderTopColor:"#111"}}),e.jsx("p",{className:"text-gray-400 text-sm",children:"جارٍ التحميل..."})]})}),c&&e.jsxs("div",{className:"fixed inset-0 z-[9999] flex items-center justify-center bg-black/95",onClick:()=>m(null),children:[e.jsx("button",{className:"absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:scale-90",onClick:()=>m(null),children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:"2",children:e.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}),e.jsx("img",{src:c,alt:"",className:"max-w-full max-h-[90vh] object-contain rounded-2xl",onClick:o=>o.stopPropagation()})]})]})}function K({notif:t,cpLoading:a,onCpRespond:i,onImageClick:n}){var p,o;const r=X[t.type]??"🔔",x=Y[t.type]??"#6b7280",c=G(t.createdAt),m=(p=t.actorProfile)==null?void 0:p.avatarUrl,d=(o=t.actorProfile)==null?void 0:o.name;return e.jsx("div",{className:"px-4 py-3.5 transition-colors",style:{background:t.isRead?"#fff":"#f8f9ff"},children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsxs("div",{className:"flex-shrink-0 relative",children:[m?e.jsx("img",{src:m,alt:d,className:"w-11 h-11 rounded-full object-cover",style:{border:`2px solid ${x}30`}}):e.jsx("div",{className:"w-11 h-11 rounded-full flex items-center justify-center text-lg",style:{background:`${x}15`,border:`1.5px solid ${x}30`},children:r}),m&&e.jsx("div",{className:"absolute -bottom-0.5 -left-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px]",style:{background:x,border:"1.5px solid white"},children:r})]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsxs("div",{className:"flex-1 min-w-0",children:[t.title&&e.jsx("p",{className:"text-gray-900 font-bold text-sm leading-snug",children:t.title}),t.body&&e.jsx("p",{className:"text-gray-500 text-xs mt-0.5 leading-relaxed",children:t.body})]}),e.jsxs("div",{className:"flex flex-col items-end gap-1 flex-shrink-0",children:[e.jsx("span",{className:"text-gray-400 text-[10px] whitespace-nowrap",children:c}),!t.isRead&&e.jsx("div",{className:"w-2 h-2 rounded-full",style:{background:x}})]})]}),t.imageUrl&&e.jsx("button",{onClick:()=>n(t.imageUrl),className:"mt-2 rounded-xl overflow-hidden active:opacity-80 transition-opacity block",style:{maxWidth:200},children:e.jsx("img",{src:t.imageUrl,alt:"صورة الإشعار",className:"w-full object-cover rounded-xl",style:{maxHeight:140},loading:"lazy"})}),t.type==="cp_ring"&&t.refId&&e.jsxs("div",{className:"flex gap-2 mt-2.5",children:[e.jsx("button",{onClick:()=>i(t.refId,!0),disabled:a===t.refId,className:"flex-1 py-2 rounded-xl text-white text-xs font-bold active:scale-95 transition-all disabled:opacity-50",style:{background:"linear-gradient(135deg,#ec4899,#a855f7)"},children:a===t.refId?e.jsx("div",{className:"w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"}):"💍 قبول"}),e.jsx("button",{onClick:()=>i(t.refId,!1),disabled:a===t.refId,className:"flex-1 py-2 rounded-xl text-gray-600 text-xs font-bold active:scale-95 transition-all disabled:opacity-50 border border-gray-200 bg-gray-50",children:"رفض"})]})]})]})})}const Z={like_moment:"❤️",comment_moment:"💬",like_reel:"❤️",comment_reel:"💬",follow:"👤"},q={like_moment:"#ef4444",comment_moment:"#3b82f6",like_reel:"#ef4444",comment_reel:"#3b82f6",follow:"#10b981"};function ee(t){const a=Date.now()-t,i=Math.floor(a/6e4),n=Math.floor(a/36e5),r=Math.floor(a/864e5);return i<1?"الآن":i<60?`منذ ${i} د`:n<24?`منذ ${n} س`:r<7?`منذ ${r} ي`:new Date(t).toLocaleDateString("ar-SA",{month:"short",day:"numeric"})}function se({onBack:t}){const a=j(f.notifications.getMyNotifications),i=w(f.notifications.markAllRead),n=(a==null?void 0:a.filter(r=>["like_moment","comment_moment","like_reel","comment_reel","follow"].includes(r.type)))??[];return b.useEffect(()=>{i().catch(()=>{})},[]),D(t,!0),e.jsxs("div",{className:"flex flex-col min-h-screen bg-white",dir:"rtl",children:[e.jsx("div",{className:"sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm",children:e.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 pt-safe",children:[e.jsx("button",{onClick:t,className:"w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center active:scale-90 transition-transform flex-shrink-0",children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#333",strokeWidth:"2.5",strokeLinecap:"round",children:e.jsx("path",{d:"M9 18l6-6-6-6"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-gray-900 font-black text-lg",children:"الإشعارات الاجتماعية"}),n.length>0&&e.jsxs("p",{className:"text-gray-400 text-xs",children:[n.length," إشعار"]})]}),e.jsx("div",{className:"w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center",children:e.jsx("span",{className:"text-lg",children:"❤️"})})]})}),e.jsx("div",{className:"flex-1 overflow-y-auto",children:a?n.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-24 gap-4 px-8",children:[e.jsx("div",{className:"w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center",children:e.jsx("span",{className:"text-3xl",children:"❤️"})}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-gray-800 font-bold text-base",children:"لا توجد إشعارات"}),e.jsx("p",{className:"text-gray-400 text-sm mt-1",children:"ستظهر هنا إشعارات التفاعل الاجتماعي"})]})]}):e.jsx("div",{className:"divide-y divide-gray-50",children:n.map(r=>{var p,o;const x=Z[r.type]??"🔔",c=q[r.type]??"#6b7280",m=(p=r.actorProfile)==null?void 0:p.avatarUrl,d=(o=r.actorProfile)==null?void 0:o.name;return e.jsx("div",{className:"px-4 py-3.5",style:{background:r.isRead?"#fff":"#f8fff8"},children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsxs("div",{className:"flex-shrink-0 relative",children:[m?e.jsx("img",{src:m,alt:d,className:"w-11 h-11 rounded-full object-cover",style:{border:`2px solid ${c}30`}}):e.jsx("div",{className:"w-11 h-11 rounded-full flex items-center justify-center text-lg",style:{background:`${c}15`,border:`1.5px solid ${c}30`},children:x}),m&&e.jsx("div",{className:"absolute -bottom-0.5 -left-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px]",style:{background:c,border:"1.5px solid white"},children:x})]}),e.jsx("div",{className:"flex-1 min-w-0",children:e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsxs("div",{className:"flex-1 min-w-0",children:[r.title&&e.jsx("p",{className:"text-gray-900 font-bold text-sm leading-snug",children:r.title}),r.body&&e.jsx("p",{className:"text-gray-500 text-xs mt-0.5 leading-relaxed",children:r.body})]}),e.jsxs("div",{className:"flex flex-col items-end gap-1 flex-shrink-0",children:[e.jsx("span",{className:"text-gray-400 text-[10px] whitespace-nowrap",children:ee(r.createdAt)}),!r.isRead&&e.jsx("div",{className:"w-2 h-2 rounded-full",style:{background:c}})]})]})})]})},r._id)})}):e.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full animate-spin",style:{border:"3px solid #e5e7eb",borderTopColor:"#111"}}),e.jsx("p",{className:"text-gray-400 text-sm",children:"جارٍ التحميل..."})]})})]})}function te({onViewProfile:t,onMessage:a,hideHeader:i,onBack:n}){const[r,x]=b.useState("friends"),[c,m]=b.useState(""),d=j(f.friends.getMyFriends),p=j(f.friends.getPendingRequests),o=j(f.friends.getPendingRequestsCount)??0,g=j(f.friends.getMySentRequests),v=w(f.friends.acceptFriendRequest),N=w(f.friends.rejectFriendRequest),A=w(f.friends.cancelFriendRequest),$=w(f.friends.removeFriend),[l,u]=b.useState(null),C=(d??[]).filter(s=>{var h;return!c||((h=s==null?void 0:s.name)==null?void 0:h.toLowerCase().includes(c.toLowerCase()))});D(n??(()=>{}),!!n&&!i);const B=async s=>{u(s);try{await v({requestId:s}),y.success("🎉 تمت قبول طلب الصداقة!")}catch(h){y.error(h.message)}finally{u(null)}},O=async s=>{u(s);try{await N({requestId:s}),y.success("تم رفض الطلب")}catch(h){y.error(h.message)}finally{u(null)}},T=async s=>{u(s);try{await A({targetUserId:s}),y.success("تم إلغاء الطلب")}catch(h){y.error(h.message)}finally{u(null)}},U=async s=>{u(s);try{await $({friendUserId:s}),y.success("تم إلغاء الصداقة")}catch(h){y.error(h.message)}finally{u(null)}},F=e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"flex gap-2",children:[{id:"friends",label:"أصدقائي",count:(d==null?void 0:d.length)??0,color:"#a855f7"},{id:"requests",label:"الطلبات",count:o,color:"#10b981"},{id:"sent",label:"المرسلة",count:(g==null?void 0:g.length)??0,color:"#f59e0b"}].map(s=>e.jsxs("button",{onClick:()=>x(s.id),className:"flex-1 py-2.5 rounded-xl text-xs font-bold transition-all relative",style:r===s.id?{background:`${s.color}15`,border:`1.5px solid ${s.color}40`,color:s.color}:{background:"#f9fafb",border:"1.5px solid #e5e7eb",color:"#6b7280"},children:[s.label,s.count>0&&e.jsx("span",{className:"absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 text-[9px] font-black text-white",style:{background:s.color},children:s.count>99?"99+":s.count})]},s.id))}),r==="friends"&&e.jsxs("div",{className:"relative",children:[e.jsxs("svg",{className:"absolute right-3 top-1/2 -translate-y-1/2",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#9ca3af",strokeWidth:"2",children:[e.jsx("circle",{cx:"11",cy:"11",r:"8"}),e.jsx("path",{d:"M21 21l-4.35-4.35"})]}),e.jsx("input",{value:c,onChange:s=>m(s.target.value),placeholder:"ابحث عن صديق...",className:"w-full bg-gray-50 border border-gray-200 rounded-xl pr-10 pl-4 py-2.5 text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:border-purple-300"})]})]});return e.jsxs("div",{className:"flex flex-col min-h-screen bg-white",dir:"rtl",children:[!i&&e.jsxs("div",{className:"sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm",children:[e.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 pt-safe",children:[n&&e.jsx("button",{onClick:n,className:"w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center active:scale-90 transition-transform flex-shrink-0",children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#333",strokeWidth:"2.5",strokeLinecap:"round",children:e.jsx("path",{d:"M9 18l6-6-6-6"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-gray-900 font-black text-lg",children:"الأصدقاء"}),o>0&&e.jsxs("p",{className:"text-green-600 text-xs",children:[o," طلب جديد"]})]}),e.jsx("div",{className:"w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center",children:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#9ca3af",strokeWidth:"2",children:[e.jsx("path",{d:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"}),e.jsx("circle",{cx:"9",cy:"7",r:"4"}),e.jsx("path",{d:"M23 21v-2a4 4 0 00-3-3.87"}),e.jsx("path",{d:"M16 3.13a4 4 0 010 7.75"})]})})]}),e.jsx("div",{className:"px-4 pb-3",children:F})]}),i&&e.jsx("div",{className:"px-4 pt-3 pb-2",children:F}),e.jsxs("div",{className:"flex-1 overflow-y-auto px-4 pt-2 pb-6 space-y-2",children:[r==="friends"&&e.jsx(e.Fragment,{children:d?C.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-4",children:[e.jsx("div",{className:"w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center",children:e.jsx("span",{className:"text-4xl",children:"👥"})}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-gray-800 font-bold text-base",children:c?"لا نتائج":"لا أصدقاء بعد"}),e.jsx("p",{className:"text-gray-400 text-sm mt-1",children:c?"جرب بحثاً آخر":"ابحث عن أشخاص وأضفهم كأصدقاء"})]})]}):C.map(s=>e.jsx(ae,{profile:s,onViewProfile:()=>t(s.userId),onMessage:()=>a(s.userId),onRemove:()=>U(s.userId),loading:l===s.userId},s._id)):e.jsx("div",{className:"flex justify-center py-10",children:e.jsx("div",{className:"w-8 h-8 rounded-full animate-spin",style:{border:"2px solid #e5e7eb",borderTopColor:"#a855f7"}})})}),r==="requests"&&e.jsx(e.Fragment,{children:p?p.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-4",children:[e.jsx("div",{className:"w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center",children:e.jsx("span",{className:"text-4xl",children:"📬"})}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-gray-800 font-bold text-base",children:"لا طلبات واردة"}),e.jsx("p",{className:"text-gray-400 text-sm mt-1",children:"ستظهر هنا طلبات الصداقة الجديدة"})]})]}):p.map(s=>{var h,I,P,M,_,z,L,S;return e.jsxs("div",{className:"flex items-center gap-3 rounded-2xl p-3.5 bg-green-50 border border-green-100",children:[e.jsx("button",{onClick:()=>t(s.senderId),className:"flex-shrink-0",children:e.jsx(R,{userId:s.senderId,avatarUrl:(h=s.senderProfile)==null?void 0:h.avatarUrl,name:(I=s.senderProfile)==null?void 0:I.name,size:50})}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-center gap-1.5 mb-0.5",children:[(P=s.senderProfile)!=null&&P.isVip?e.jsx(V,{name:((M=s.senderProfile)==null?void 0:M.name)??"مجهول",level:(_=s.senderProfile)==null?void 0:_.vipLevel}):e.jsx("p",{className:"text-gray-900 font-bold text-sm truncate",children:((z=s.senderProfile)==null?void 0:z.name)??"مجهول"}),((L=s.senderProfile)==null?void 0:L.isVip)&&e.jsx(W,{size:"sm",level:(S=s.senderProfile)==null?void 0:S.vipLevel})]}),e.jsx("p",{className:"text-gray-500 text-xs",children:"يريد إضافتك كصديق"})]}),e.jsxs("div",{className:"flex gap-1.5 flex-shrink-0",children:[e.jsx("button",{onClick:()=>B(s._id),disabled:l===s._id,className:"px-3 py-2 rounded-xl text-xs font-black text-white disabled:opacity-50 active:scale-95",style:{background:"linear-gradient(135deg, #10b981, #059669)"},children:l===s._id?"...":"قبول"}),e.jsx("button",{onClick:()=>O(s._id),disabled:l===s._id,className:"px-3 py-2 rounded-xl text-xs font-black disabled:opacity-50 active:scale-95 bg-red-50 border border-red-200 text-red-500",children:"✕"})]})]},s._id)}):e.jsx("div",{className:"flex justify-center py-10",children:e.jsx("div",{className:"w-8 h-8 rounded-full animate-spin",style:{border:"2px solid #e5e7eb",borderTopColor:"#10b981"}})})}),r==="sent"&&e.jsx(e.Fragment,{children:g?g.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-4",children:[e.jsx("div",{className:"w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center",children:e.jsx("span",{className:"text-4xl",children:"📤"})}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-gray-800 font-bold text-base",children:"لا طلبات مرسلة"}),e.jsx("p",{className:"text-gray-400 text-sm mt-1",children:"الطلبات التي أرسلتها ستظهر هنا"})]})]}):g.map(s=>{var h,I,P,M,_,z,L,S;return e.jsxs("div",{className:"flex items-center gap-3 rounded-2xl p-3.5 bg-amber-50 border border-amber-100",children:[e.jsx("button",{onClick:()=>t(s.receiverId),className:"flex-shrink-0",children:e.jsx(R,{userId:s.receiverId,avatarUrl:(h=s.receiverProfile)==null?void 0:h.avatarUrl,name:(I=s.receiverProfile)==null?void 0:I.name,size:50})}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-center gap-1.5 mb-0.5",children:[(P=s.receiverProfile)!=null&&P.isVip?e.jsx(V,{name:((M=s.receiverProfile)==null?void 0:M.name)??"مجهول",level:(_=s.receiverProfile)==null?void 0:_.vipLevel}):e.jsx("p",{className:"text-gray-900 font-bold text-sm truncate",children:((z=s.receiverProfile)==null?void 0:z.name)??"مجهول"}),((L=s.receiverProfile)==null?void 0:L.isVip)&&e.jsx(W,{size:"sm",level:(S=s.receiverProfile)==null?void 0:S.vipLevel})]}),e.jsx("p",{className:"text-amber-600 text-xs",children:"⏳ بانتظار القبول"})]}),e.jsx("button",{onClick:()=>T(s.receiverId),disabled:l===s.receiverId,className:"px-3 py-2 rounded-xl text-xs font-black disabled:opacity-50 active:scale-95 bg-gray-100 border border-gray-200 text-gray-600 flex-shrink-0",children:l===s.receiverId?"...":"إلغاء"})]},s._id)}):e.jsx("div",{className:"flex justify-center py-10",children:e.jsx("div",{className:"w-8 h-8 rounded-full animate-spin",style:{border:"2px solid #e5e7eb",borderTopColor:"#f59e0b"}})})})]})]})}function ae({profile:t,onViewProfile:a,onMessage:i,onRemove:n,loading:r}){const[x,c]=b.useState(!1);return e.jsxs("div",{className:"flex items-center gap-3 rounded-2xl p-3.5 relative bg-gray-50 border border-gray-100",children:[e.jsx("button",{onClick:a,className:"flex-shrink-0",children:e.jsx(R,{userId:t.userId,avatarUrl:t.avatarUrl,name:t.name,size:50})}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-center gap-1.5 mb-0.5",children:[t.isVip?e.jsx(V,{name:t.name??"مجهول",level:t.vipLevel}):e.jsx("p",{className:"text-gray-900 font-bold text-sm truncate",children:t.name??"مجهول"}),t.isVip&&e.jsx(W,{size:"sm",level:t.vipLevel})]}),e.jsxs("p",{className:"text-gray-400 text-xs",children:["#",t.sakiId]})]}),e.jsxs("div",{className:"flex gap-1.5 flex-shrink-0",children:[e.jsx("button",{onClick:i,className:"w-9 h-9 rounded-xl flex items-center justify-center active:scale-95 bg-purple-50 border border-purple-200",children:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#a855f7",strokeWidth:"2",children:e.jsx("path",{d:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"})})}),e.jsx("button",{onClick:()=>c(!0),className:"w-9 h-9 rounded-xl flex items-center justify-center active:scale-95 bg-gray-100 border border-gray-200",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#9ca3af",strokeWidth:"2",children:[e.jsx("circle",{cx:"12",cy:"5",r:"1",fill:"#9ca3af"}),e.jsx("circle",{cx:"12",cy:"12",r:"1",fill:"#9ca3af"}),e.jsx("circle",{cx:"12",cy:"19",r:"1",fill:"#9ca3af"})]})})]}),x&&e.jsxs("div",{className:"fixed inset-0 z-[400] flex items-center justify-center px-6",onClick:()=>c(!1),children:[e.jsx("div",{className:"absolute inset-0 bg-black/50 backdrop-blur-sm"}),e.jsxs("div",{className:"relative w-full max-w-sm rounded-3xl p-6 bg-white shadow-2xl border border-gray-100",onClick:m=>m.stopPropagation(),children:[e.jsxs("div",{className:"text-center mb-5",children:[e.jsx("div",{className:"text-4xl mb-3",children:"👥"}),e.jsx("h3",{className:"text-gray-900 font-black text-lg",children:"إلغاء الصداقة"}),e.jsxs("p",{className:"text-gray-500 text-sm mt-1",children:["هل تريد إلغاء الصداقة مع ",e.jsx("span",{className:"text-gray-900 font-bold",children:t.name}),"؟"]})]}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("button",{onClick:()=>c(!1),className:"flex-1 py-3 rounded-2xl text-sm font-bold text-gray-600 bg-gray-100 border border-gray-200 active:scale-95",children:"إلغاء"}),e.jsx("button",{onClick:()=>{c(!1),n()},disabled:r,className:"flex-1 py-3 rounded-2xl text-sm font-bold text-white active:scale-95 disabled:opacity-50",style:{background:"linear-gradient(135deg,#ef4444,#dc2626)"},children:r?"...":"إلغاء الصداقة"})]})]})]})]})}function k({name:t,className:a="w-6 h-6"}){const i={className:a,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},n={"user-plus":e.jsxs(e.Fragment,{children:[e.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),e.jsx("circle",{cx:"9",cy:"7",r:"4"}),e.jsx("line",{x1:"19",x2:"19",y1:"8",y2:"14"}),e.jsx("line",{x1:"22",x2:"16",y1:"11",y2:"11"})]}),compass:e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"})]}),"message-square":e.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}),search:e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"11",cy:"11",r:"8"}),e.jsx("line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"})]}),"user-check":e.jsxs(e.Fragment,{children:[e.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),e.jsx("circle",{cx:"9",cy:"7",r:"4"}),e.jsx("polyline",{points:"17 11 19 13 23 9"})]}),system:e.jsx("path",{d:"M12 2C8.69 2 6 4.69 6 8c0 3.31 2.69 8 6 14 3.31-6 6-10.69 6-14 0-3.31-2.69-6-6-6zm0 8.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 5.5 12 5.5s2.5 1.12 2.5 2.5S13.38 10.5 12 10.5z",fill:"currentColor",stroke:"none"})};return e.jsx("svg",{...i,children:n[t]||null})}function fe({onUserSelect:t}){const{lang:a}=Q(),i=j(f.messages.getConversations),[n,r]=b.useState(null),[x,c]=b.useState("messages"),[m,d]=b.useState(null),[p,o]=b.useState("");j(f.messages.getTotalUnreadCount);const g=j(f.notifications.getUnreadCount)??0,v=j(f.friends.getPendingRequestsCount)??0,N=j(f.friends.getFriends)??[],A=N.filter(l=>l.isOnline).length;if(n)return e.jsx("div",{className:"fixed inset-0 z-[200] bg-white animate-slide-up-sheet",children:e.jsx(E,{otherUserId:n,onBack:()=>r(null),onViewProfile:l=>{r(null),t==null||t(l)}})});if(m==="system")return e.jsx("div",{className:"fixed inset-0 z-[300] bg-white",children:e.jsx(J,{onBack:()=>d(null)})});if(m==="social")return e.jsx("div",{className:"fixed inset-0 z-[300] bg-white",children:e.jsx(se,{onBack:()=>d(null)})});if(m==="requests")return e.jsx("div",{className:"fixed inset-0 z-[300] bg-white",children:e.jsx(te,{onBack:()=>d(null),onViewProfile:t,onMessage:r})});const $=p.trim()?N.filter(l=>{var u;return l.name.toLowerCase().includes(p.toLowerCase())||((u=l.sakiId)==null?void 0:u.includes(p))}):N;return e.jsxs("div",{className:"messages-container",dir:"rtl",children:[e.jsx("header",{className:"messages-header",children:e.jsxs("div",{className:"header-tabs",children:[e.jsx("button",{onClick:()=>c("messages"),className:`tab-btn ${x==="messages"?"active":""}`,children:a==="en"?"Messages":"الرسائل"}),e.jsx("button",{onClick:()=>c("friends"),className:`tab-btn ${x==="friends"?"active":""}`,children:a==="en"?"Friends":"الأصدقاء"})]})}),x==="messages"&&e.jsxs("main",{className:"messages-main space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-3 gap-3",children:[e.jsxs("div",{onClick:()=>d("requests"),className:"action-card",children:[e.jsxs("div",{className:"action-icon icon-grad-blue",children:[e.jsx(k,{name:"user-plus",className:"w-8 h-8 text-white"}),v>0&&e.jsx("span",{className:"badge-red",children:v>99?"99+":v})]}),e.jsx("span",{className:"action-label",children:a==="en"?"Requests":"طلبات الصداقة"})]}),e.jsxs("div",{onClick:()=>d("system"),className:"action-card",children:[e.jsxs("div",{className:"action-icon icon-grad-pink",children:[e.jsx(k,{name:"system",className:"w-8 h-8 text-white"}),g>0&&e.jsx("span",{className:"badge-red",children:g>99?"99+":g})]}),e.jsx("span",{className:"action-label",children:a==="en"?"System":"النظام"})]}),e.jsxs("div",{onClick:()=>d("social"),className:"action-card",children:[e.jsx("div",{className:"action-icon icon-grad-orange",children:e.jsx(k,{name:"compass",className:"w-8 h-8 text-white"})}),e.jsx("span",{className:"action-label",children:a==="en"?"Social":"الاجتماعية"})]})]}),e.jsx("div",{className:"conversations-list",children:i?i.length===0?e.jsxs("div",{className:"empty-state",children:[e.jsx("div",{className:"empty-icon",children:e.jsx(k,{name:"message-square",className:"w-8 h-8"})}),e.jsx("p",{className:"empty-text-main",children:a==="en"?"No current chats":"لا يوجد دردشات حالية"}),e.jsx("p",{className:"empty-text-sub",children:a==="en"?"Message friends from the Friends tab":"يمكنك مراسلة أصدقائك من تبويب الأصدقاء"})]}):i.map(l=>{var C,B,O,T,U,F,s,h;const u=((C=l.otherProfile)==null?void 0:C.isVip)??!1;return e.jsxs("div",{onClick:()=>r(l.otherId),className:"conversation-item item-press",children:[e.jsxs("div",{className:"relative",children:[e.jsx(R,{userId:l.otherId,avatarUrl:(B=l.otherProfile)==null?void 0:B.avatarUrl,name:(O=l.otherProfile)==null?void 0:O.name,size:52}),((T=l.otherProfile)==null?void 0:T.isOnline)&&e.jsx("span",{className:"online-indicator"})]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-1 min-w-0",children:[u?e.jsx(V,{name:((U=l.otherProfile)==null?void 0:U.name)??"مجهول",className:"text-sm font-bold truncate"}):e.jsx("h4",{className:"text-sm font-bold text-gray-800 truncate",children:((F=l.otherProfile)==null?void 0:F.name)??"مجهول"}),e.jsx(H,{wealthLevel:(s=l.otherProfile)==null?void 0:s.wealthLevel,charismaLevel:(h=l.otherProfile)==null?void 0:h.charismaLevel,size:"xs"})]}),e.jsx("span",{className:"text-[10px] font-medium text-gray-400",children:re(l.createdAt)})]}),e.jsx("p",{className:"text-xs text-gray-500 truncate mt-0.5",children:l.content})]}),l.unreadCount>0&&e.jsx("span",{className:"unread-badge",children:l.unreadCount})]},l.otherId)}):e.jsx("div",{className:"flex justify-center py-10",children:e.jsx("div",{className:"w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"})})})]}),x==="friends"&&e.jsxs("main",{className:"messages-main space-y-4 pt-4",children:[e.jsxs("div",{className:"search-bar-container",children:[e.jsx(k,{name:"search",className:"search-icon"}),e.jsx("input",{type:"text",placeholder:a==="en"?"Search by name or ID...":"البحث عن صديق بالاسم أو ID...",value:p,onChange:l=>o(l.target.value),className:"search-input"})]}),e.jsxs("div",{className:"friends-stats",children:[e.jsx("span",{children:a==="en"?`Friends (${N.length})`:`قائمة الأصدقاء (${N.length})`}),e.jsxs("span",{className:"online-count",children:[e.jsx(k,{name:"user-check",className:"w-3.5 h-3.5"}),a==="en"?`Online (${A})`:`متصل الآن (${A})`]})]}),e.jsx("div",{className:"friends-list space-y-2",children:$.length===0?e.jsx("div",{className:"text-center py-10 text-gray-400 text-xs font-bold",children:a==="en"?"No friends found":"لا يوجد أصدقاء"}):$.map(l=>e.jsxs("div",{className:"friend-item",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"relative",children:[e.jsx(R,{userId:l.userId,avatarUrl:l.avatarUrl,name:l.name,size:48}),l.isOnline&&e.jsx("span",{className:"online-indicator"})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-gray-800",children:l.name}),e.jsx("p",{className:`text-[11px] font-medium ${l.isOnline?"text-emerald-600":"text-gray-400"}`,children:l.isOnline?a==="en"?"Online":"متصل الآن":a==="en"?"Offline":"غير متصل"})]})]}),e.jsx("button",{onClick:()=>r(l.userId),className:"message-btn",children:a==="en"?"Message":"مراسلة"})]},l.userId))})]}),e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap');
        
        .messages-container {
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, #EBF5FF 0%, #F5F9FF 30%, #FFFFFF 100%);
          display: flex;
          flex-direction: column;
          font-family: 'Tajawal', sans-serif;
        }

        .messages-header {
          position: sticky;
          top: 0;
          z-index: 40;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          padding: 16px 24px 12px;
          display: flex;
          justify-content: center;
          border-bottom: 1px solid #f1f5f9;
        }

        .header-tabs {
          display: flex;
          align-items: center;
          gap: 48px;
        }

        .tab-btn {
          position: relative;
          transition: all 0.3s ease;
          background: none;
          border: none;
          outline: none;
          cursor: pointer;
          color: #94A3B8;
          font-weight: 600;
          font-size: 1.15rem;
        }

        .tab-btn.active {
          color: #1E293B;
          font-weight: 800;
          font-size: 1.35rem;
        }

        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 4px;
          background: linear-gradient(90deg, #3B82F6, #60A5FA);
          border-radius: 4px;
        }

        .messages-main {
          flex: 1;
          padding: 20px 16px 100px;
          overflow-y: auto;
        }

        .action-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .action-card:active {
          transform: scale(0.95);
        }

        .action-icon {
          width: 64px;
          height: 64px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .icon-grad-blue {
          background: linear-gradient(135deg, #4FA8FF 0%, #2575FC 100%);
          box-shadow: 0 6px 16px rgba(37, 117, 252, 0.25);
        }

        .icon-grad-pink {
          background: linear-gradient(135deg, #FF758C 0%, #FF7EB3 100%);
          box-shadow: 0 6px 16px rgba(255, 117, 140, 0.25);
        }

        .icon-grad-orange {
          background: linear-gradient(135deg, #FFB347 0%, #FFCC33 100%);
          box-shadow: 0 6px 16px rgba(255, 179, 71, 0.25);
        }

        .badge-red {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #ef4444;
          color: white;
          font-size: 10px;
          font-weight: 800;
          width: 20px;
          height: 20px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .action-label {
          font-size: 12px;
          font-weight: 700;
          color: #374151;
        }

        .empty-state {
          padding-top: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 12px;
        }

        .empty-icon {
          width: 64px;
          height: 64px;
          border-radius: 999px;
          background: #f3f4f6;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #d1d5db;
        }

        .empty-text-main {
          font-size: 12px;
          font-weight: 700;
          color: #9ca3af;
        }

        .empty-text-sub {
          font-size: 11px;
          color: #d1d5db;
        }

        .conversation-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: white;
          border-radius: 20px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .conversation-item:active {
          transform: scale(0.98);
          background: #f8fafc;
        }

        .online-indicator {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 12px;
          height: 12px;
          background: #10b981;
          border: 2px solid white;
          border-radius: 999px;
        }

        .unread-badge {
          width: 20px;
          height: 20px;
          background: #10b981;
          color: white;
          font-size: 10px;
          font-weight: 800;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Friends Styles */
        .search-bar-container {
          position: relative;
        }

        .search-icon {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: #9ca3af;
        }

        .search-input {
          width: 100%;
          background: rgba(243, 244, 246, 0.8);
          border-radius: 16px;
          padding: 10px 44px 10px 16px;
          font-size: 14px;
          font-weight: 500;
          color: #374151;
          outline: none;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          background: white;
          border-color: #60A5FA;
          box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.1);
        }

        .friends-stats {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4px;
          font-size: 12px;
          font-weight: 700;
          color: #6b7280;
        }

        .online-count {
          color: #2563eb;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .friend-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          background: white;
          border-radius: 20px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
        }

        .message-btn {
          padding: 6px 14px;
          background: #eff6ff;
          color: #2563eb;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: background 0.2s;
        }

        .message-btn:hover {
          background: #dbeafe;
        }

        .item-press:active {
          transform: scale(0.97);
        }
      `})]})}function re(t){const a=Date.now()-t,i=Math.floor(a/6e4),n=Math.floor(a/36e5),r=Math.floor(a/864e5);return i<1?"الآن":i<60?`${i}د`:n<24?`${n}س`:r<7?`${r}ي`:new Date(t).toLocaleDateString("ar-SA",{month:"short",day:"numeric"})}export{fe as default};
