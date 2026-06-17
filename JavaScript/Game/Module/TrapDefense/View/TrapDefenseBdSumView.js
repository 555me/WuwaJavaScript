"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdSumView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    ShipTowerTeamTabItem_1 = require("../../ShipTower/View/ShipTowerTeamTabItem"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseBdSumBdDescPanel_1 = require("./TrapDefenseBdSumBdDescPanel"),
    TrapDefenseBdSumBdItem_1 = require("./TrapDefenseBdSumBdItem"),
    TrapDefenseBdSumBuffDescPanel_1 = require("./TrapDefenseBdSumBuffDescPanel"),
    TrapDefenseBdSumBuffListItem_1 = require("./TrapDefenseBdSumBuffListItem");
class TrapDefenseBdSumView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PopupCaption = void 0, this.TabComponent = void 0, this.ScrollBd = void 0,
            this.ScrollBdBuff = void 0, this.PanelBdDesc = void 0, this.PanelBdBuffDesc = void 0, this
            .ViewModel = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBdSum, this.TabDataList = void 0,
            this.OnBtnHelp = () => {
                var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetHelpIdBdSum();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.OnBtnClose = () => {
                this.CloseMe()
            }, this.CreateTabItem = () => new ShipTowerTeamTabItem_1.ShipTowerTeamTabItem, this.OnClickTabItem =
            e => {
                switch (this.TabDataList[e].TabType) {
                    case 0:
                        this.ShowBdProgress();
                        break;
                    case 1:
                        this.ShowBdBuffSum()
                }
            }, this.CreateItemBdScrollItem = () => {
                var e = new TrapDefenseBdSumBdItem_1.TrapDefenseBdSumBdItem;
                return e.ClickCallBack = this.OnClickScrollBdItem, e
            }, this.OnClickScrollBdItem = e => {
                this.ViewModel.SetSelectBdData(e), this.PanelBdDesc.UpdateData(e)
            }, this.CreateItemBdBuffScrollItem = () => {
                var e = new TrapDefenseBdSumBuffListItem_1.TrapDefenseBdSumBuffListItem;
                return e.OnSelectBdBuffItemCallBack = this.OnSelectScrollBdBuffItem, e
                    .OnIsShowBdBuffLockStateCallback = this.OnIsShowBdBuffLockState, e.OnIsNewTagStateCallback =
                    this.IsBdBuffNewTagState, e.OnGetBdBuffConfig = this.OnGetBdBuffConfig, e
            }, this.OnSelectScrollBdBuffItem = (e, t) => {
                this.ViewModel.SetSelectBdBuffData(e), this.PanelBdBuffDesc.UpdateDataShowMode(e), this
                    .ViewModel.IsShowBuffLockState(e) && this.PanelBdBuffDesc.UpdateBuffLockShowState(), this
                    .ViewModel.Model.RougeModeData.CheckBdBuffUnlockRedDotState(e) && t.UpdateBuffInfo()
            }, this.o8u = (e, t) => {
                t.SetIsShowStrengthen(e), this.PanelBdBuffDesc.UpdateDataShowMode(t), this.ViewModel
                    .IsShowBuffLockState(t) && this.PanelBdBuffDesc.UpdateBuffLockShowState()
            }, this.OnIsShowBdBuffLockState = e => !this.ViewModel.IsInstance && !e.IsUnlock, this
            .IsBdBuffNewTagState = e => this.ViewModel.Model.RougeModeData.GetBdBuffNewTagState(e), this
            .OnGetBdBuffConfig = e => this.ViewModel.IsInstance ? e.BdBuffConfig : e.GetStrengthenBeforeConfig()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(2)), this.PopupCaption.SetCloseCallBack(this.OnBtnClose), this.PopupCaption
            .SetHelpBtnActive(!0), this.PopupCaption.SetHelpCallBack(this.OnBtnHelp), this.TabComponent =
            new TabComponent_1.TabComponent(this.GetItem(3), this.CreateTabItem, this.OnClickTabItem, void 0),
            this.TabDataList = this.ViewModel.GetTabList(), await this.TabComponent.RefreshTabItemByLengthAsync(
                this.TabDataList.length);
        var e = this.GetScrollViewWithScrollbar(5),
            t = this.GetItem(6)
            .GetOwner(),
            e = (this.ScrollBd = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.CreateItemBdScrollItem,
                t, !0), this.GetScrollViewWithScrollbar(8)),
            t = this.GetItem(9)
            .GetOwner(),
            e = (this.ScrollBdBuff = new GenericScrollViewNew_1.GenericScrollViewNew(e, this
                .CreateItemBdBuffScrollItem, t, !0), this.GetItem(11)),
            t = (this.PanelBdDesc = new TrapDefenseBdSumBdDescPanel_1.TrapDefenseBdSumBdDescPanel, await this
                .PanelBdDesc.Init(e), this.GetItem(10));
        this.PanelBdBuffDesc = new TrapDefenseBdSumBuffDescPanel_1.TrapDefenseBdSumBuffDescPanel, await this
            .PanelBdBuffDesc.Init(t), this.PanelBdBuffDesc.SwitchStrengthenCallback = this.o8u
    }
    OnStart() {
        this.InitTab()
    }
    OnAddEventListener() {}
    OnRemoveEventListener() {}
    OnBeforeShow() {}
    OnBeforeDestroy() {
        this.ViewModel.OnViewClose()
    }
    OnBeforeHide() {
        this.ViewModel.Model.RougeModeData.SaveCacheUnlockBdBuffs()
    }
    ShowBdProgress() {
        this.SetTabItemContentShow(4), this.PanelBdBuffDesc.SetActive(!1), this.PanelBdDesc.SetActive(!0);
        var e = this.ViewModel.GetBdListForProgress();
        const t = this.GetSelectBdProgressIndex(e);
        this.ScrollBd.RefreshByData(e, () => {
            this.ScrollBd.SelectGridProxy(Math.max(t, 0))
        }, !0), this.SetEmptyInfoVisible(e.length <= 0)
    }
    GetSelectBdProgressIndex(e) {
        var t = this.ScrollBd.GetSelectedIndex();
        if (t < 0) {
            const i = this.ViewModel.JumpBdId;
            if (i) return e.findIndex(e => e.Id === i)
        }
        return t
    }
    ShowBdBuffSum() {
        this.SetTabItemContentShow(7);
        const e = this.ScrollBdBuff.GetSelectedIndex();
        var t = this.ViewModel.GetBdListForBuffSum();
        this.ScrollBdBuff.RefreshByData(t, () => {
                this.ScrollBdBuff.SelectGridProxy(Math.max(e, 0))
            }, !0), this.PanelBdDesc.SetActive(!1), this.PanelBdBuffDesc.SetActive(0 < t.length), this
            .SetEmptyInfoVisible(t.length <= 0)
    }
    SetEmptyInfoVisible(e) {
        this.GetItem(12)
            ?.SetUIActive(e)
    }
    SetTabItemContentShow(e) {
        for (const t of [4, 7]) this.GetItem(t)
            ?.SetUIActive(e === t)
    }
    InitTab() {
        var e, t;
        for ([e, t] of this.TabComponent.GetTabItemMap()) t.UpdateName(this.TabDataList[e].TabNameKey), 1 !==
            this.TabDataList[e].TabType || this.ViewModel.IsInstance ? t.UpdateRedDotVisible(!1) : t.BindRedDot(
                "TrapDefenseBdBuffNewUnlock");
        this.TabComponent.SelectToggleByIndex(this.GetJumpTabIndex(), !0)
    }
    GetJumpTabIndex() {
        const t = this.ViewModel.JumpTabType;
        return t ? this.TabDataList.findIndex(e => e.TabType === t) : 0
    }
}
exports.TrapDefenseBdSumView = TrapDefenseBdSumView;
//# sourceMappingURL=TrapDefenseBdSumView.js.map
