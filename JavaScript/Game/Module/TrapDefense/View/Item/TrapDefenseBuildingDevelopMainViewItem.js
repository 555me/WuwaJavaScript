"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopTypeItem = exports.TrapDefenseBuildingDevelopTypeGridItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseBuildingDevelopTypeGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.SXu = void 0, this.OnItemClickCallback = void 0, this.CanExecuteChangeCb =
            void 0, this.OnPointDownCb = void 0, this.OnPointUpCb = void 0, this.Vji = () => {
                this.OnPointDownCb?.(this, this.SXu)
            }, this.Hji = () => {
                this.OnPointUpCb?.(this, this.SXu)
            }
    }
    OnStart() {
        this.BindOnExtendTogglePress(this.Vji), this.BindOnExtendToggleRelease(this.Hji)
    }
    OnRefresh(e, t, i) {
        this.SXu = e, this.SetSelected(t, !0), this.UpdateInfo()
    }
    UpdateInfo() {
        var e = this.SXu.GetIsUnlock() ? "TowerDefense_Building_BdLv_Text" :
            "TowerDefense_Building_BdLock_Text",
            t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.CheckNeedOrganNew(this
                .SXu),
            i = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.CheckSlotEquipped(this
                .SXu),
            s = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(this.SXu.Id),
            h = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ItemQualityNormal"),
            r = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetIsRecommendOrgan(this
                .SXu),
            e = {
                Type: 4,
                Data: this.SXu,
                IsRecommendVisible: r,
                BottomTextId: e,
                BottomTextParameter: [this.SXu?.GetIsUnlock ? this.SXu?.GetLevel() : ""],
                IsLockVisible: !this.SXu?.GetIsUnlock(),
                IsRedDotVisible: !this.SXu.IsInDungeon && this.SXu?.GetIsUnlock() && this.SXu
                ?.CheckNeedRedDot(),
                IconPath: this.SXu?.GetIconPath(),
                IsDisable: !this.SXu?.GetIsUnlock(),
                IsNewVisible: void 0 === r && t,
                IsReceivedFlagVisible: i ?? void 0,
                IsBranchUpgrade: 0 < s.Branch || void 0,
                QualityIcon: h
            };
        this.Apply(e)
    }
    OnForceSelected() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.SetOrganClicked(this.SXu) && this
            .UpdateState(), this.SetSelected(!0, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0), ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .SetOrganClicked(this.SXu) && this.UpdateState(), e && this.OnItemClickCallback?.(this.SXu)
    }
    OnCanExecuteChange() {
        return !this.CanExecuteChangeCb || this.CanExecuteChangeCb(this.SXu)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    OnBeforeDestroy() {}
    OnExtendToggleStateChanged(e) {
        1 === e && this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !0)
    }
    UpdateState() {
        this.UpdateInfo()
    }
}
exports.TrapDefenseBuildingDevelopTypeGridItem = TrapDefenseBuildingDevelopTypeGridItem;
class TrapDefenseBuildingDevelopTypeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.ypt = [], this.lFd = void 0, this._Fd = !1, this
            .OnPointerDownCb = void 0, this.OnPointerUpCb = void 0, this.Layout = void 0, this.W2e = () => {
                var e = new TrapDefenseBuildingDevelopTypeGridItem;
                return e.OnItemClickCallback = this.jbe, e.CanExecuteChangeCb = this.Lke, e.OnPointDownCb = this
                    .Ngo, e.OnPointUpCb = this.GFo, e
            }, this.jbe = e => {
                var t = this.Pe.CurSelectedData;
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseBuildingDevelopSelectUpdate,
                    e), t && (e = this.ypt.indexOf(t), this.Layout.GetLayoutItemByIndex(e)
                    ?.OnDeselected(!1))
            }, this.Lke = e => e !== this.Pe.CurSelectedData, this.Ngo = (e, t) => {
                this.OnPointerDownCb && this.OnPointerDownCb(e, t)
            }, this.GFo = (e, t) => {
                this.OnPointerUpCb && this.OnPointerUpCb(e, t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIGridLayout],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(4)
            ?.SetUIActive(!1), this.Layout = new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.W2e)
    }
    SetScrollParent(e) {
        this.lFd = e
    }
    GetChildRefreshed() {
        return this._Fd
    }
    Refresh(e, t, i) {
        this.Pe = e, this.ypt = e.GetDataList(), e.IsInDungeon && 2 === e.Type ? this.mfd() : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(1), e.GetTitleId()), this._Fd = !1, this.Layout
            .RefreshByData(this.ypt, () => {
                this.SetInitSelect(), this._Fd = !0, this.lFd && TimerSystem_1.TimerSystem.Next(() => {
                    TimerSystem_1.TimerSystem.Next(() => {
                        this.lFd?.ScrollToTop(void 0, this.RootItem), this.lFd = void 0
                    })
                })
            }, !0)
    }
    mfd() {
        let e = 0;
        for (const s of ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData()) {
            var t = s.GetSlotData();
            t && (e += t?.IsBuilding ? 0 : 1)
        }
        var i = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetAuxiliaryLimit();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), this.Pe.GetTitleId(), e, i)
    }
    UpdateEquipped() {
        this.Pe.IsInDungeon && 2 === this.Pe.Type && this.mfd();
        for (const e of this.Layout.GetLayoutItemList()) e.UpdateState()
    }
    SetInitSelect() {
        var e;
        this.Pe.CurSelectedData ? (e = this.ypt.indexOf(this.Pe.CurSelectedData), this.Layout.SelectGridProxy(e,
                    !1), this.Layout.GetLayoutItemByIndex(e)
                ?.OnForceSelected(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .TrapDefenseBuildingDevelopSelectUpdate, this.Pe.CurSelectedData)) : this.Layout
            .DeselectCurrentGridProxy()
    }
    CheckSelectedIsInTypeItem(e) {
        this.Layout.DeselectCurrentGridProxy(), this.Pe.PlacementType === e.GetPlacementType() && (e = this.ypt
            .indexOf(e), this.Layout?.SelectGridProxy(e))
    }
    CheckBottomItemIsInTypeItem(e) {
        return this.Layout.DeselectCurrentGridProxy(), this.Pe.PlacementType === e.GetPlacementType() && (e =
            this.ypt.indexOf(e), this.Layout?.SelectGridProxy(e), this.Layout.GetLayoutItemByIndex(e)
            ?.OnForceSelected(), !0)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (!(e.length <= 0)) {
            var t = e[0];
            if ("MachineGrid" === t) return !(e.length < 3) && (e = parseInt(e[2]), !(isNaN(e) || e < 0 || e >=
                this.ypt.length)) && (e = this.Layout.GetItemByIndex(e)) ? [e, e] : void 0;
            if ("FirstLevelTwoGrid" === t) {
                e = this.ypt.findIndex(e => 2 === e.GetLevel());
                if (0 <= e) return (t = this.Layout?.GetItemByIndex(e)) ? [t, t] : void 0
            }
        }
    }
}
exports.TrapDefenseBuildingDevelopTypeItem = TrapDefenseBuildingDevelopTypeItem;
//# sourceMappingURL=TrapDefenseBuildingDevelopMainViewItem.js.map
