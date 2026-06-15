import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{t as n}from"./react-CnPKFcMr.js";import{_ as r,a as i,b as a,g as o,h as s,m as c,n as l,p as u,r as d,t as f,v as p,w as m,y as h}from"./iframe-D6K8k4WP.js";import{n as g,t as _}from"./Button-BGHT_nsv.js";import{n as v,t as y}from"./Checkbox-DqTW78DJ.js";import{n as b,t as x}from"./TextInput-B0EnuWzh.js";import{n as S,r as C,t as w}from"./hooks-vKyBSrVj.js";function T(){let[e,t]=(0,E.useState)(``),[n,i]=(0,E.useState)(),[a,{isLoading:o}]=r();async function s(n){n.preventDefault();let r=e.trim();if(!r){i(`Please enter a title.`);return}if(r.length>120){i(`Keep it under 120 characters.`);return}try{await a({title:r}).unwrap(),t(``),i(void 0)}catch{i(`Could not save the todo. Please try again.`)}}return(0,D.jsxs)(`form`,{className:`add-todo`,onSubmit:s,noValidate:!0,children:[(0,D.jsx)(x,{label:`New todo`,placeholder:`What needs doing?`,value:e,error:n,onChange:e=>{t(e.target.value),n&&i(void 0)}}),(0,D.jsx)(_,{type:`submit`,disabled:o,children:o?`Adding…`:`Add`})]})}var E,D,O=e((()=>{E=t(n(),1),g(),b(),o(),D=f(),T.__docgenInfo={description:``,methods:[],displayName:`AddTodoForm`}}));function k(){let e=C(s),t=S();return(0,A.jsx)(`div`,{className:`filter-bar`,role:`group`,"aria-label":`Filter todos`,children:j.map(({value:n,label:r})=>(0,A.jsx)(_,{size:`sm`,variant:e===n?`primary`:`ghost`,"aria-pressed":e===n,onClick:()=>t(u(n)),children:r},n))})}var A,j,M=e((()=>{w(),g(),c(),A=f(),j=[{value:`all`,label:`All`},{value:`active`,label:`Active`},{value:`completed`,label:`Completed`}],k.__docgenInfo={description:``,methods:[],displayName:`FilterBar`}}));function N({todo:e}){let[t]=a(),[n,{isLoading:r}]=p();return(0,P.jsxs)(`li`,{className:`todo-item ${e.completed?`todo-item--done`:``}`.trim(),"data-testid":`todo-${e.id}`,children:[(0,P.jsx)(y,{label:e.title,checked:e.completed,onChange:()=>t({id:e.id,completed:!e.completed})}),(0,P.jsx)(_,{variant:`danger`,size:`sm`,"aria-label":`Delete "${e.title}"`,disabled:r,onClick:()=>n(e.id),children:`Delete`})]})}var P,F=e((()=>{g(),v(),o(),P=f(),N.__docgenInfo={description:``,methods:[],displayName:`TodoItem`,props:{todo:{required:!0,tsType:{name:`Todo`},description:``}}}}));function I(){let e=C(s),{data:t,isLoading:n,isError:r,refetch:i}=h(),a=(t??[]).filter(t=>e===`active`?!t.completed:e===`completed`?t.completed:!0),o=(t??[]).filter(e=>!e.completed).length;return(0,L.jsxs)(`section`,{className:`card todos`,"aria-labelledby":`todos-heading`,children:[(0,L.jsx)(`h2`,{id:`todos-heading`,children:`Todos`}),(0,L.jsx)(T,{}),(0,L.jsx)(k,{}),n&&(0,L.jsx)(`p`,{className:`todos__status`,role:`status`,children:`Loading todos…`}),r&&(0,L.jsxs)(`div`,{className:`todos__status todos__status--error`,role:`alert`,children:[(0,L.jsx)(`p`,{children:`Something went wrong loading your todos.`}),(0,L.jsx)(`button`,{className:`btn btn--secondary btn--sm`,onClick:()=>i(),children:`Retry`})]}),!n&&!r&&a.length===0&&(0,L.jsx)(`p`,{className:`todos__status`,"data-testid":`empty-state`,children:e===`all`?`Nothing to do. Enjoy your day! 🎉`:`No ${e} todos.`}),a.length>0&&(0,L.jsx)(`ul`,{className:`todo-list`,children:a.map(e=>(0,L.jsx)(N,{todo:e},e.id))}),!n&&!r&&(0,L.jsxs)(`p`,{className:`todos__footer`,"data-testid":`remaining-count`,children:[o,` item`,o===1?``:`s`,` left`]})]})}var L,R=e((()=>{w(),O(),M(),F(),c(),o(),L=f(),I.__docgenInfo={description:``,methods:[],displayName:`TodoList`}})),z,B,V,H,U,W;e((()=>{l(),R(),z={title:`Features/TodoList`,component:I,parameters:{layout:`padded`,docs:{description:{component:`The whole feature — RTK Query, MSW and the store working together.
Per-story MSW overrides give us instant empty / error / loading states
that are hard to reach by clicking around the real app.`}}}},B={},V={parameters:{msw:{handlers:[i.get(`/api/todos`,()=>m.json([]))]}}},H={parameters:{msw:{handlers:[i.get(`/api/todos`,()=>m.json({message:`boom`},{status:500}))]}}},U={parameters:{msw:{handlers:[i.get(`/api/todos`,async()=>(await d(`infinite`),m.json([])))]}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source},description:{story:`Uses the shared seed handlers from src/mocks/handlers.ts.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    msw: {
      handlers: [http.get('/api/todos', () => HttpResponse.json([]))]
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    msw: {
      handlers: [http.get('/api/todos', () => HttpResponse.json({
        message: 'boom'
      }, {
        status: 500
      }))]
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    msw: {
      handlers: [http.get('/api/todos', async () => {
        await delay('infinite');
        return HttpResponse.json([]);
      })]
    }
  }
}`,...U.parameters?.docs?.source}}},W=[`Default`,`Empty`,`ServerError`,`SlowNetwork`]}))();export{B as Default,V as Empty,H as ServerError,U as SlowNetwork,W as __namedExportsOrder,z as default};