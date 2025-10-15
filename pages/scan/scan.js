// pages/scan/scan.js
Page({

  /**
   * Page initial data
   */
  data: {
    //hasCameraAuth: false // 是否有摄像头权限
    show:false,
    imageHidden:false
  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    this.setData({show:false})
    this.setData({imageHidden:false}) 
    
  },
  closePopup:function(type) {
    this.setData({
      show: false
    })
  },
  /**
   * Lifecycle function--Called when page is initially rendered
   */
  onReady() {

  },

  /**
   * Lifecycle function--Called when page show
   */
  onShow() {

  },

  /**
   * Lifecycle function--Called when page hide
   */ 
  onHide() {

  },

  /**
   * Lifecycle function--Called when page unload
   */
  onUnload() {

  },

  /**
   * Page event handler function--Called when user drop down
   */
  onPullDownRefresh() {

  },

  /**
   * Called when page reach bottom
   */
  onReachBottom() {

  },

  /**
   * Called when user click on the top right corner to share
   */
  onShareAppMessage() {

  },
  showItem:function(itemId){
    let itemsFromStore = wx.getStorageSync('itemsList');

    let result = itemsFromStore.findIndex(it => {
      console.log("curent id :" + it.id)
      return  String(it.id)=== itemId
    })
    if(result !=-1){
      this.setData({currentData:itemsFromStore[result]})
      this.setData({show: true})
    }else{
      wx.showToast({
        title: '没有记录',
        icon: 'success',
        duration: 2000
      })
    }
  },
  scanCode: function () {
     console.log("dd")
      var that = this;
      var show;
      wx.scanCode({
          onlyFromCamera: false,
          success: (res) => {
          that.setData({imageHidden:true})
          that.showItem(res.result)
      },
      fail: (res) => {
        this.setData({imageHidden:false}) 
          wx.showToast({
              title: '失败',
              icon: 'success',
              duration: 2000
          })    
    },
    complete: (res) => {}
    })
  },

 
})