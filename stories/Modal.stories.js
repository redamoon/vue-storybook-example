import BaseModal from '../src/components/BaseModal.vue'

export default {
  title: 'Component/Modal',
  component: BaseModal,
  argTypes: {
    name: { control: 'text' },
    body: { control: 'text' }
  }
}

export const Base = {
  args: {
    name: 'デフォルトのモーダルタイトル',
    body: 'テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。テキストが入ります。'
  }
}
