"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    TabComponent_1 = require("../../../Common/TabComponent/TabComponent"),
    ShipTowerTeamTabItem_1 = require("../../../ShipTower/View/ShipTowerTeamTabItem"),
    DynScrollView_1 = require("../../../Util/ScrollView/DynScrollView"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseMonsterDescPanel_1 = require("./TrapDefenseMonsterDescPanel"),
    TrapDefenseMonsterTypeItem_1 = require("./TrapDefenseMonsterTypeItem"),
    TrapDefenseMonsterWaveDynamicItem_1 = require("./TrapDefenseMonsterWaveDynamicItem"),
    TrapDefenseMonsterWaveItem_1 = require("./TrapDefenseMonsterWaveItem");
class TrapDefenseMonsterView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ORd = !0, this.PopupCaption = void 0, this.TabComponent = void 0, this
            .TabDataList = void 0, this.ScrollMonsterType = void 0, this.ScrollMonsterWaveDynamic = void 0, this
            .PanelMonsterDesc = void 0, this.ViewModel = ModelManager_1.ModelManager.TrapDefenseModel
            .ViewModelMonster, this.OnBtnHelp = () => {
                var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetHelpIdMonster();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.OnBtnClose = () => {
                this.CloseMe()
            }, this.CreateTabItem = () => new ShipTowerTeamTabItem_1.ShipTowerTeamTabItem, this.OnClickTabItem =
            e => {
                switch (this.TabDataList[e].TabType) {
                    case 0:
                        this.ShowMonsterType();
                        break;
                    case 1:
                        this.ShowMonsterWaveDynamic()
                }
            }, this.CreateItemMonsterType = () => {
                var e = new TrapDefenseMonsterTypeItem_1.TrapDefenseMonsterTypeItem;
                return e.OnSelectMonsterCallBack = this.OnSelectMonsterTypeMonster, e
            }, this.CreateItemMonsterWave = () => {
                var e = new TrapDefenseMonsterWaveItem_1.TrapDefenseMonsterWaveItem;
                return e.OnSelectMonsterCallBack = this.OnSelectMonsterWaveMonster, e
            }, this.OnSelectMonsterTypeMonster = e => {
                this.PanelMonsterDesc.UpdateData(e)
            }, this.OnSelectMonsterWaveMonster = (e, t) => {
                this.SetWaveSelectMonsterData(t, e), this.UpdateWaveSelectState()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIDynScrollViewComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(0)), this.PopupCaption.SetCloseCallBack(this.OnBtnClose), this.PopupCaption
            .SetHelpBtnActive(!0), this.PopupCaption.SetHelpCallBack(this.OnBtnHelp), this.TabComponent =
            new TabComponent_1.TabComponent(this.GetItem(1), this.CreateTabItem, this.OnClickTabItem, void 0),
            this.TabDataList = this.ViewModel.GetTabList(), await this.TabComponent.RefreshTabItemByLengthAsync(
                this.TabDataList.length);
        var e = this.GetScrollViewWithScrollbar(3),
            t = this.GetItem(4)
            .GetOwner(),
            e = (this.ScrollMonsterType = new GenericScrollViewNew_1.GenericScrollViewNew(e, this
                .CreateItemMonsterType, t, !0), this.GetUIDynScrollViewComponent(6)),
            t = this.GetItem(7),
            e = (this.ScrollMonsterWaveDynamic = new DynScrollView_1.DynamicScrollView(e, t,
                new TrapDefenseMonsterWaveDynamicItem_1.TrapDefenseMonsterWaveDynamicItem, this
                .CreateItemMonsterWave), await this.ScrollMonsterWaveDynamic.Init(), this.GetItem(9));
        this.PanelMonsterDesc = new TrapDefenseMonsterDescPanel_1.TrapDefenseMonsterDescPanel, await this
            .PanelMonsterDesc.Init(e)
    }
    OnStart() {
        this.InitTab()
    }
    InitTab() {
        var e, t;
        for ([e, t] of this.TabComponent.GetTabItemMap()) t.UpdateName(this.TabDataList[e].TabNameKey), t
            .UpdateRedDotVisible(!1);
        this.TabComponent.SelectToggleByIndex(this.GetJumpTabIndex(), !0)
    }
    GetJumpTabIndex() {
        const t = this.ViewModel.JumpTabType;
        return t ? this.TabDataList.findIndex(e => e.TabType === t) : 0
    }
    OnAddEventListener() {}
    OnRemoveEventListener() {}
    OnBeforeShow() {}
    OnBeforeDestroy() {
        this.ViewModel.OnViewClose()
    }
    OnAfterDestroy() {}
    SetTabItemContentShow(e) {
        for (const t of [2, 5]) this.GetItem(t)
            ?.SetUIActive(e === t)
    }
    ShowMonsterType() {
        this.SetTabItemContentShow(2);
        const e = this.ScrollMonsterType.GetSelectedIndex();
        var t = this.ViewModel.GetMonsterTypeDataList(),
            t = (this.ScrollMonsterType.RefreshByData(t, () => {
                this.ScrollMonsterType.SelectGridProxy(Math.max(e, 0))
            }, !0), 0 < t.length);
        this.SetEmptyInfoVisible(!t), this.PanelMonsterDesc.SetActive(t)
    }
    ShowMonsterWaveDynamic() {
        this.ViewModel.GetMonsterTypeDataList(!1), this.SetTabItemContentShow(5);
        var e = this.ViewModel.GetMonsterWaveDataList(),
            e = (this.ScrollMonsterWaveDynamic.RefreshByData(e, !0), this.ScrollToCheckDynamic(e), 0 < e
            .length);
        this.SetEmptyInfoVisible(!e), this.PanelMonsterDesc.SetActive(e)
    }
    ScrollToCheckDynamic(e) {
        if (this.ORd) {
            this.ORd = !1;
            const i = e.find(e => e.IsInTheCurrentWave());
            if (i) return t = e.findIndex(e => e === i), this.LateScrollToDynamic(t), void this
                .SetWaveSelectMonsterData(i, i.GetMonsterDataList()[0])
        }
        var t;
        this.ViewModel.IsSameLevel() && this.ViewModel.Model.BattleData.GetBatch() > e.length && (t = e.length -
            1, this.LateScrollToDynamic(t), this.SetWaveSelectMonsterData(e[t], e[t].GetMonsterDataList()[
                0])), this.ViewModel.WaveSelectMonsterData ? this.PanelMonsterDesc.UpdateData(this.ViewModel
            .WaveSelectMonsterData) : this.SetWaveSelectMonsterData(e[0], e[0].GetMonsterDataList()[0])
    }
    LateScrollToDynamic(e) {
        this.ScrollMonsterWaveDynamic?.BindLateUpdate(() => {
            this.ScrollMonsterWaveDynamic?.ScrollToItemIndex(e), this.ScrollMonsterWaveDynamic
                ?.UnBindLateUpdate()
        })
    }
    SetEmptyInfoVisible(e) {
        this.GetItem(8)
            ?.SetUIActive(e)
    }
    SetWaveSelectMonsterData(e, t) {
        this.ViewModel.SetWaveSelectMonsterData(e, t), this.PanelMonsterDesc.UpdateData(t)
    }
    UpdateWaveSelectState() {
        this.ScrollMonsterWaveDynamic.GetScrollItemItems()
            .forEach(e => {
                e.UpdateSelectState()
            })
    }
}
exports.TrapDefenseMonsterView = TrapDefenseMonsterView;
//# sourceMappingURL=TrapDefenseMonsterView.js.map
