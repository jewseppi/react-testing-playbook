import{i as e}from"./preload-helper-xPQekRTU.js";import{c as t,d as n,f as r,l as i,s as a,t as o,u as s}from"./iframe-D6K8k4WP.js";import{n as c,t as l}from"./Button-BGHT_nsv.js";import{n as u,r as d,t as f}from"./hooks-vKyBSrVj.js";function p(){let e=d(r),o=u();return(0,m.jsxs)(`section`,{className:`card counter`,"aria-labelledby":`counter-heading`,children:[(0,m.jsx)(`h2`,{id:`counter-heading`,children:`Counter`}),(0,m.jsx)(`p`,{className:`counter__value`,"data-testid":`counter-value`,children:e}),(0,m.jsxs)(`div`,{className:`counter__controls`,children:[(0,m.jsx)(l,{variant:`secondary`,"aria-label":`Decrement`,onClick:()=>o(t()),children:`−`}),(0,m.jsx)(l,{"aria-label":`Increment`,onClick:()=>o(i()),children:`+`}),(0,m.jsx)(l,{variant:`secondary`,onClick:()=>o(a(5)),children:`+5`}),(0,m.jsx)(l,{variant:`ghost`,onClick:()=>o(n()),children:`Reset`})]})]})}var m,h=e((()=>{f(),c(),s(),m=o(),p.__docgenInfo={description:`Plain Redux feature (no network) — the bridge between "hello world"
and the RTK Query todo list when teaching store testing.`,methods:[],displayName:`Counter`}})),g,_,v,y,b,x,S;e((()=>{h(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Features/Counter`,component:p},b={},x={play:async({canvasElement:e})=>{let t=v(e);await _.click(t.getByRole(`button`,{name:`Increment`})),await _.click(t.getByRole(`button`,{name:`Increment`})),await g(t.getByTestId(`counter-value`)).toHaveTextContent(`2`)}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Increment'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Increment'
    }));
    await expect(canvas.getByTestId('counter-value')).toHaveTextContent('2');
  }
}`,...x.parameters?.docs?.source},description:{story:`Interaction test driving the real Redux store.`,...x.parameters?.docs?.description}}},S=[`Default`,`IncrementTwice`]}))();export{b as Default,x as IncrementTwice,S as __namedExportsOrder,y as default};