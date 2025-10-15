Page({
  data: {
    input: '',
    todos: [],
    leftCount: 0,
    allCompleted: false,
    logs: [],
    itemsData: [],
    startX: 0, // 开始坐标
    delIndex: -1, // 当前滑动的元素下标位置
    popUpShow: false,
    currentData: "",
    searchKey: "",
    goToCreateOn: true,
    buttons: [{
      text: '编辑',
      type: 'edit',
      background: '#465CFF'
    }, {
      text: '删除',
      type: 'delete',
      background: '#FF2B2B'
    }]
  },
  searchInputEvent: function (e) {
    const searchKey = e.detail.value;
    this.setData({ searchKey });
    this.searchClickEvent();
  },
  searchClickEvent: function (e) {
    if (!this.data.searchKey) {
      this.load();
    }

    let result = this.data.itemsData.filter(it => {
      return it.itemName.startsWith(this.data.searchKey)
    });
    this.setData({ itemsData: result })
  },
  showPopup: function (e) {
    var dataIndex = e.currentTarget.dataset.index;
    this.setData({ currentData: this.data.itemsData[dataIndex] });
    this.setData({
      popUpShow: true
    });
  },
  closePopup: function (type) {
    this.setData({
      popUpShow: false
    })
  },
  swipeActionClick: function (e) {
    const { item } = e.detail;
    const { index } = e.currentTarget.dataset;
    if (item.type === 'edit') {
      this.editItem(index)
    } else if (item.type === 'delete') {
      this.delItem(index)
    }
  },
  createQrcode:function(e){
   
    var id= e.currentTarget.dataset.value;
    console.log("current id:")
    wx.navigateTo({
      url: '../../pages/qrcode/qrcode?itemId='+id, 
    })

  },
  viewImag:function(e){
    var locationIndex= e.currentTarget.dataset.value;
    wx.navigateTo({
      url: '../../pages/location/location?locationIndex='+locationIndex,  
    })
  },
  viewItemImage:function(e){
    var itemImagePath= e.currentTarget.dataset.value;
    wx.navigateTo({
      url: '../../pages/itemImage/itemImage?itemImagePath='+itemImagePath, 
    })
  },
  editItem: function (index) {
    this.setData({ goToCreateOn: true })
    var toBeEdit = this.data.itemsData[index]
    wx.setStorageSync('editItem', toBeEdit);
    wx.navigateTo({
      url: '../../pages/edit/edit?id=' + toBeEdit.id,
    })

  },
  // 删除事件
  delItem: function (index) {
    var toBedeleted = this.data.itemsData[index]
    this.data.itemsData.splice(index, 1)
    this.setData({
      itemsData: this.data.itemsData
    })
    let itemsFromStore = wx.getStorageSync('itemsList');
    let result = itemsFromStore.findIndex(it => {
      console.log("current item's id :" + it.id)
      return it.id === toBedeleted.id
    })
    if (result != -1) {
      console.log("dleete from store" + result)
      itemsFromStore.splice(result, 1);
      wx.setStorageSync('itemsList', itemsFromStore)
    }
    this.setData({ goToCreateOn: true })
  },
  // 手指触摸动作开始 记录起点X坐标
  touchstart(e) {
    // 开始触摸时 重置所有删除
    this.setData({
      startX: e.changedTouches[0].clientX,
      delIndex: -1
    })
  },
  // 滑动事件处理
  touchmove: function (e) {
    let self = this,
      index = e.currentTarget.dataset.index, // 当前索引
      startX = self.data.startX, // 开始X坐标
      touchMoveX = e.changedTouches[0].clientX, // 滑动变化坐标
      delIndex = self.data.delIndex;
    if (touchMoveX > startX) {
      // 右滑
      delIndex = -1
      self.setData({ goToCreateOn: true })
    } else {
      // 左滑
      delIndex = index
      
      self.setData({ goToCreateOn: false })
      console.log("this.goTocreate:" + self.data.goToCreateOn)
    }
    self.setData({
      delIndex
    })
  },
  load: function () {
    var itemsFromStore = wx.getStorageSync('itemsList')
    if (itemsFromStore) {
      var filteredItems = itemsFromStore.filter(it => {
        const oneDay = 24 * 60 * 60 * 1000;
        const start = new Date();
        const end = new Date(it.endDateIndex);
        const diffTime = end - start;
        return (diffTime > Number(it.reminderTime) * oneDay)
      })
      this.setData({ itemsData: filteredItems });
    }
  },
  onShow: function(e) {
    this.load();
  },
  onLoad:function(e){
    this.setData({popUpShow: false})
  },
  inputChangeHandle: function (e) {
    this.setData({ input: e.detail.value })
  },
  toCreatePage: function (e) {
    wx.navigateTo({
      url: '../../pages/create/create',
    })
  },
})
