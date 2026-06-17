"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdBuffSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    ButtonAndCostItem_1 = require("../../Common/Button/ButtonAndCostItem"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    TrapDefenseBdBuffSelectBdItem_1 = require("./TrapDefenseBdBuffSelectBdItem"),
    TrapDefenseBdSumBuffDescPanel_1 = require("./TrapDefenseBdSumBuffDescPanel"),
    TrapDefenseBtnTagTips_1 = require("./TrapDefenseBtnTagTips"),
    TrapDefenseGoldCostItem_1 = require("./TrapDefenseGoldCostItem");
class TrapDefenseBdBuffSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PopupCaption = void 0, this.LayoutBd = void 0, this.BdBuffPanelList = [], this
            .BtnAndCostItem = void 0, this.BtnItem = void 0, this.BtnTagTips = void 0, this.ViewModel =
            ModelManager_1.ModelManager.TrapDefenseModel.ViewModeBdBuffSelect, this.RefreshBuffCostId = void 0,
            this.RefreshBuffCostNum = void 0, this.RefreshBuffMaxTimes = void 0, this.GoldCostItem = void 0,
            this.OnClickBtnBdSum = () => {
                this.ViewModel.Model.OpenViewBdSum(!0, 0)
            }, this.CreateItemBd = () => {
                var t = new TrapDefenseBdBuffSelectBdItem_1.TrapDefenseBdBuffSelectBdItem;
                return t.ClickCallBack = this.OnClickBdItem, t
            }, this.OnClickBdItem = t => {
                this.ViewModel.Model.OpenViewBdSum(!0, 0, t.Id)
            }, this.OnCanSelectBdBuff = () => !0, this.OnSelectBdBuff = t => {
                this.ViewModel.SetSelectBuff(t), this.UpdateCost(), this.UpdateBuffPanelSelectState(), this
                    .CheckBdActiveNewQuality(), this.UpdateSureBtnEnable(), this.LayoutBd
                    .RefreshWithoutDataSync()
            }, this.OnBtnClose = () => {
                this.ViewModel.BdBuffDataList.length <= 0 && this.CloseMe()
            }, this.OnBtnHelp = () => {
                var t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetHelpIdBdBuffSelect();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
            }, this.OnClickBtnSure = () => {
                this.ViewModel.BdBuffDataList.length <= 0 ? this.CloseMe() : this.SureBuffSelect()
            }, this.OnClickRefreshBuff = () => {
                this.ViewModel.RequestUpdateBdBuffList()
                    .then(t => {
                        t && (this.UpdateCostNum(), this.UpdateData(), this.PlaySequence("Start"))
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILayoutBase],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.OnClickBtnBdSum]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.RefreshBuffCostId = this.ViewModel.GetRefreshBuffCostId(), this
            .PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.PopupCaption
            .SetCloseCallBack(this.OnBtnClose), this.PopupCaption.SetHelpBtnActive(!0), this.PopupCaption
            .SetHelpCallBack(this.OnBtnHelp), await this.InitGoldCostItem();
        var t = this.GetLayoutBase(1),
            t = (this.LayoutBd = new GenericLayout_1.GenericLayout(t, this.CreateItemBd), await Promise.all([
                this.CreateBdBuffPanel(3), this.CreateBdBuffPanel(4), this.CreateBdBuffPanel(5)
            ]), this.GetItem(6)),
            t = (this.BtnAndCostItem = new ButtonAndCostItem_1.ButtonAndCostItem, await this.BtnAndCostItem
                .Init(t), this.BtnAndCostItem.SetFunction(this.OnClickRefreshBuff), this.GetItem(7)),
            t = (this.BtnItem = new ButtonItem_1.ButtonItem(t), this.BtnItem.SetFunction(this.OnClickBtnSure),
                this.GetItem(8));
        this.BtnTagTips = new TrapDefenseBtnTagTips_1.TrapDefenseBtnTagTips, await this.BtnTagTips.Init(t)
    }
    async InitGoldCostItem() {
        this.GoldCostItem = new TrapDefenseGoldCostItem_1.TrapDefenseGoldCostItem, await this.GoldCostItem.Init(
            this.PopupCaption.GetCostContent()), this.GoldCostItem.ShowWithoutText(this.RefreshBuffCostId)
    }
    async CreateBdBuffPanel(t) {
        var t = this.GetItem(t),
            e = new TrapDefenseBdSumBuffDescPanel_1.TrapDefenseBdSumBuffDescPanel;
        this.BdBuffPanelList.push(e), await e.Init(t), e.OnCanClickCallback = this.OnCanSelectBdBuff, e
            .OnSelectCallback = this.OnSelectBdBuff
    }
    OnStart() {
        this.BtnItem.SetActive(!0), this.BtnAndCostItem.SetActive(!0);
        var t = this.ViewModel.GetRefreshBuffCostIconPath(this.RefreshBuffCostId);
        this.BtnAndCostItem.UpdateCostIcon(t), this.UpdateCostNum()
    }
    UpdateCostNum() {
        this.RefreshBuffCostNum = this.ViewModel.RefreshBuffCostNum, this.BtnAndCostItem.UpdateCostNum(this
            .RefreshBuffCostNum)
    }
    OnAddEventListener() {}
    OnRemoveEventListener() {}
    OnBeforeShow() {
        this.UpdateData()
    }
    OnBeforeDestroy() {}
    OnAfterDestroy() {
        this.ViewModel.OnViewClose()
    }
    UpdateData() {
        this.LayoutBd.RefreshByData(this.ViewModel.GetShowBdDataList(), void 0, !0);
        const i = this.ViewModel.BdBuffDataList,
            s = this.ViewModel.CurSelectBdBuffData;
        this.BdBuffPanelList.forEach((t, e) => {
            e = i[e];
            t.SetActive(!!e), e && (t.UpdateDataSelectMode(e), t.SetSelect(e === s))
        }), this.UpdateCost(), this.CheckBdActiveNewQuality(), this.UpdateSureBtnEnable()
    }
    UpdateCost() {
        this.RefreshBuffMaxTimes = this.ViewModel.MaxRefreshCount;
        var t = this.ViewModel.RemainRefreshCount;
        this.BtnAndCostItem.SetLocalTextNew("TrapDefense_BdBuffSelect_RefreshDesc", t, this
            .RefreshBuffMaxTimes), this.BtnAndCostItem.UpdateCostColor(!this.ViewModel
            .RefreshBuffIsEnoughCost()), this.BtnAndCostItem.SetEnableClick(0 < t), this.BtnAndCostItem
            .SetActive(0 < this.RefreshBuffMaxTimes)
    }
    CheckBdActiveNewQuality() {
        this.BtnTagTips.SetActive(!1)
    }
    UpdateSureBtnEnable() {
        var t = !!this.ViewModel.CurSelectBdBuffData || this.ViewModel.BdBuffDataList.length <= 0;
        this.BtnItem?.SetEnableClick(t)
    }
    UpdateBuffPanelSelectState() {
        const e = this.ViewModel.CurSelectBdBuffData;
        this.BdBuffPanelList.forEach(t => {
            t.SetSelect(e === t.BdBuffData)
        })
    }
    async SureBuffSelect() {
        await this.ViewModel.RequestSureBuffSelect() && (await this.CheckPlayUpStageEffect(), this.CloseMe(),
            this.ViewModel.CurSelectBdBuffData?.IsStrengthenFinish() ? this.ViewModel.Model
            .OpenViewBdBuffStrengthen(this.ViewModel.CurSelectBdBuffData.Id, !1) : ControllerHolder_1
            .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TrapDefenseBdBuffSelectAfterTips"))
    }
    async CheckPlayUpStageEffect() {
        UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0);
        const e = [];
        this.LayoutBd.GetLayoutItemList()
            .forEach(t => {
                e.push(t.CheckPlayUpStageEffect())
            }), await Promise.all(e), UiLayer_1.UiLayer.SetShowNormalMaskLayer(!1)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return !(t.length <= 0) && "BdList" === t[0] && !(t.length < 2) && (t = parseInt(t[1]), !(isNaN(t) ||
            t < 0 || t >= this.LayoutBd.GetDatas()
            .length)) && (t = this.LayoutBd.GetItemByIndex(t)) ? [t, t] : void 0
    }
}
exports.TrapDefenseBdBuffSelectView = TrapDefenseBdBuffSelectView;
//# sourceMappingURL=TrapDefenseBdBuffSelectView.js.map
