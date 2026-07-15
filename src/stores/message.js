import { defineStore } from 'pinia'

export const useMessageStore = defineStore('message', {
  state: () => ({
    // 初始化读取本地存储留言
    messageList: JSON.parse(localStorage.getItem('msgList')) || []
  }),
  actions: {
    // 添加留言
    addMessage(msgObj) {
      this.messageList.push({
        id: Date.now(), // 时间戳唯一id
        time: new Date().toLocaleString(),
        ...msgObj
      })
      // 存入本地存储持久化
      localStorage.setItem('msgList', JSON.stringify(this.messageList))
    },
    // 删除留言
    delMessage(id) {
      this.messageList = this.messageList.filter(item => item.id !== id)
      localStorage.setItem('msgList', JSON.stringify(this.messageList))
    }
  }
})
