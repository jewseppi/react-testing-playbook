import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{t as n}from"./react-CnPKFcMr.js";import{t as r}from"./iframe-D6K8k4WP.js";import{n as i,t as a}from"./TextInput-B0EnuWzh.js";function o({initialName:e=``}){let[t,n]=(0,s.useState)(e),r=t.trim();return(0,c.jsxs)(`section`,{className:`card greeting`,"aria-labelledby":`greeting-heading`,children:[(0,c.jsxs)(`h2`,{id:`greeting-heading`,children:[`Hello, `,r===``?`World`:r,`!`]}),(0,c.jsx)(a,{label:`Your name`,placeholder:`World`,value:t,onChange:e=>n(e.target.value)})]})}var s,c,l=e((()=>{s=t(n(),1),i(),c=r(),o.__docgenInfo={description:`The "hello world" of the demo: pure local state, no store, no network.
First stop for component testing and the simplest Storybook story.`,methods:[],displayName:`Greeting`,props:{initialName:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}}}}})),u,d,f,p,m,h,g,_;e((()=>{l(),{expect:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Features/Greeting`,component:o},m={},h={args:{initialName:`Ada`}},g={play:async({canvasElement:e})=>{let t=f(e);await d.type(t.getByLabelText(`Your name`),`Grace`),await u(t.getByRole(`heading`,{name:`Hello, Grace!`})).toBeInTheDocument()}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initialName: 'Ada'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('Your name'), 'Grace');
    await expect(canvas.getByRole('heading', {
      name: 'Hello, Grace!'
    })).toBeInTheDocument();
  }
}`,...g.parameters?.docs?.source},description:{story:`Interaction test: runs in the browser via the Interactions panel.`,...g.parameters?.docs?.description}}},_=[`HelloWorld`,`WithName`,`TypeAName`]}))();export{m as HelloWorld,g as TypeAName,h as WithName,_ as __namedExportsOrder,p as default};