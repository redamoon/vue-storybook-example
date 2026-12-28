import{c as u}from"./iframe-MqqLEJD2.js";import{B as t}from"./Button-DO8p810P.js";import"./preload-helper-PPVm8Dsz.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const s=`# BaseButton Document

\`\`\`vue
<Button
  name="名前が入ります"
/>
\`\`\`

# ノートh1

## ノートh2

## テーブル

|項目1|項目2|
|---|---|
|項目1|項目2|
|項目1|項目2|
|項目1|項目2|
|項目1|項目2|

これはマークダウンで記載されています。
`,m={title:"Component/Buttons",component:t,parameters:{docs:{description:{component:s}}},argTypes:{name:{control:"text"},color:{control:"select",options:["gray","blue"]},size:{control:"select",options:["wide","large","small"]}}},n={args:{name:"デフォルトのボタン",color:"gray",size:"wide"}},e={argTypes:{uniqueColor:{control:"color"},uniqueSize:{control:"number"}},args:{name:"ユニークボタン",uniqueColor:"#CCC",uniqueSize:200},render:o=>({components:{Button:t},setup(){const r=u(()=>({backgroundColor:o.uniqueColor,width:o.uniqueSize+"px"}));return{args:o,uniqueStyleObject:r}},template:`<Button
      :name="args.name"
      :style="uniqueStyleObject"
    />`})},p=["BaseButton","UniqueButton"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'デフォルトのボタン',
    color: 'gray',
    size: 'wide'
  }
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  argTypes: {
    uniqueColor: { control: 'color' },
    uniqueSize: { control: 'number' }
  },
  args: {
    name: 'ユニークボタン',
    uniqueColor: '#CCC',
    uniqueSize: 200
  },
  render: (args) => ({
    components: { Button },
    setup () {
      const uniqueStyleObject = computed(() => ({
        backgroundColor: args.uniqueColor,
        width: args.uniqueSize + 'px'
      }))
      return { args, uniqueStyleObject }
    },
    template: \`<Button
      :name="args.name"
      :style="uniqueStyleObject"
    />\`
  })
}`,...e.parameters?.docs?.source}}};export{n as BaseButton,e as UniqueButton,p as __namedExportsOrder,m as default};
