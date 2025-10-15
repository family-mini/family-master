// pages/create/create.js
Page({
  data: {
    id: '',
    itemName: "",
    avatarUrl: "",
    locationArray: [],
    locationIndex: 0,
    tagArray: [],
    tagIndex: 0,
    userName: 'avx',
    mobile: '',
    Gender: 'female',
    startDateIndex: '',
    endDateIndex: '',
    dueDuration: '',
    timeUnit: '',
    reminderTime: 3,
    totalNumber: 1,
    imagePath: '',
  },

  /**
  * 生命周期函数--监听页面加载
   */
  handleChooseImage: function (e) {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ["album", "camera"],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        this.setData({ imagePath: tempFilePaths[0] })
      }
    });
  },
  handleRemoveImage: function (e) {
    this.setData({ imagePath: '' })
  },
  bindCasPickerChange: function (e) {
    //   console.log('物品位置选的是',this.data.casArray[e.detail.value])
    if (this.data.locationArray[e.detail.value] == "手动输入") {
      this.setData({ replyLocation: true })
    } else {
      this.setData({ replyLocation: false })
    }
    this.setData({
      locationIndex: e.detail.value
    })
  },
  bindTagPickerChange: function (e) {

    if (this.data.tagArray[e.detail.value] == "手动输入") {
      this.setData({ replyTag: true })
    } else {
      this.setData({ replyTag: false })
    }
    this.setData({
      tagIndex: e.detail.value
    })
  },
  changeDuration: function (e) {
    this.setData({ dueDuration: e.detail.value })
  },
  changeReminder: function (e) {
    this.setData({ reminderTime: Number(e.detail.value) })
  },
  changeTotalNumber(e) {
    this.setData({
      totalNumber: e.detail.value
    })
  },
  bindStartDateChange: function (e) {
    const checkinDate = e.detail.value;
    const todayStr = new Date(checkinDate);
    const td = new Date(todayStr);
    td.setDate(td.getDate() + 1);
    // const td = td.toISOString().substring(0, 10);
    // const  new Date(checkinDate).getTime() + 24 * 60 * 60 * 1000
    this.setData({
      startDateIndex: checkinDate
    });
  },
  bindCheckinDateChange: function (e) {
    const checkinDate = e.detail.value;
    const todayStr = new Date(checkinDate);
    const td = new Date(todayStr);
    td.setDate(td.getDate() + 1);
    // const td = td.toISOString().substring(0, 10);
    // const  new Date(checkinDate).getTime() + 24 * 60 * 60 * 1000
    this.setData({
      endDateIndex: checkinDate
    });
  },
  /**
   * Page initial data
   */
  data: {

  },

  saveItem: function (e) {
    let items = wx.getStorageSync('itemsList');
    this.data.id = new Date().getTime();
    if (!items) {
      items = new Array();
    }
    var pageData = e.detail.value;
    pageData.id = this.data.id;
    if (!pageData.itemName) {
      wx.showToast({
        title: '物品名称为空',
      });
      return;
    }

    var startDate = new Date(pageData.startDateIndex);
    var today = new Date();
    const diffTime = today - startDate;
    if (diffTime <= 0) {
      wx.showToast({
        title: '生产日期错误',
      });
      return;
    }
    if (!this.data.imagePath) {
      wx.showToast({
        title: '请选择图片',
      });
      return;
    }


    console.log("itemName:" + pageData.itemName)
    pageData.locationArray = this.data.locationArray;
    pageData.locationIndex = this.data.locationIndex;
    console.log("other location :" + pageData.otherLocation)
    if (pageData.otherLocation) {
      pageData.locationArray.unshift(pageData.otherLocation);
      pageData.locationIndex = 0;
    }

    console.log("location:" + pageData.locationArray[pageData.locationIndex]);
    pageData.tagArray = this.data.tagArray;
    pageData.tagIndex = this.data.tagIndex;
    if (pageData.otherTag) {
      pageData.tagArray.unshift(pageData.otherTag);
      pageData.tagIndex = 0;
    }
    pageData.totalNumber = this.data.totalNumber;
    pageData.reminderTime = this.data.reminderTime;
    pageData.imagePath = this.data.imagePath;
    items.push(pageData);
    wx.setStorageSync('itemsList', items);
    wx.navigateBack({ delta: 1 })
  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    const today = new Date();
    let endDate = new Date();
    endDate.setDate(endDate.getDate() + 7)
    this.setData({ itemName: "" })
    this.setData({ locationArray: ['冰箱','茶几','主卧床头柜','次卧电视柜','餐边柜'] })
    this.setData({ locationIndex: 0 })
    this.setData({ tagIndex: 0 })
    this.setData({ tagArray: ['食品', '药品', '生活用品', '手动输入'] })
    this.setData({ startDateIndex: today.toISOString().substring(0, 10) })
    this.setData({ dueDuration: 30 })
    this.setData({ timeUnit: 1 })
    this.setData({ startDateIndex: today.toISOString().substring(0, 10) })
    this.setData({ endDateIndex: endDate.toISOString().substring(0, 10) })
    this.setData({ reminderTime: Number(3) })
    this.setData({ totalNumber: 1 })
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

  }
})
