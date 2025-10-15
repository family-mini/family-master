// pages/location/location.js
Page({

  /**
   * Page initial data
   */
  data: {
    imagePath: ''
  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    var itemId = options.locationIndex
    console.log(" from ui itemId" + itemId);
    var locationImageArray= ['ifridge.jpg','icoffetable.jpg','imcupborad.jpg','iscarbinet.jpg','isideboard.jpg']
    var imagePath ='/assets/'+locationImageArray[itemId];
    this.setData({imagePath:imagePath})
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
  previewImg: function (e) {
    var img = this.data.imagePath;
    wx.previewImage({
      current: img, // 当前显示图片的http链接
      urls: [img] // 需要预览的图片http链接列表
    })
  },
})