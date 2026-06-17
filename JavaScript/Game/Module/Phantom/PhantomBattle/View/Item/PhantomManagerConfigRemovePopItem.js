"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManagerConfigRemovePopItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LoopScrollMediumItemGrid_1 = require("../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
class PhantomManagerConfigRemovePopItem extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CurrentSelected = 0, this.LoopScrollView = void 0, this.CurData = void 0, this
            .FgC = () => {
                -1 !== this.CurrentSelected && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                        "PhantomProject_Reorganize_Des_3", this.CurData.DiscardList.length), this
                    .CurrentSelected = -1, this.LoopScrollView.RefreshByData(this.CurData.DiscardList, !1,
                        void 0, !0), this.GetExtendToggle(2)
                    ?.SetToggleState(0), this.GetItem(9)
                    ?.SetUIActive(0 === this.CurData.DiscardList.length))
            }, this.NgC = () => {
                1 !== this.CurrentSelected && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                        "PhantomProject_Reorganize_Des_4", this.CurData.LockList.length), this
                    .GetExtendToggle(0)
                    ?.SetToggleState(0), this.CurrentSelected = 1, this.LoopScrollView.RefreshByData(this
                        .CurData.LockList, !1, void 0, !0), this.GetItem(9)
                    ?.SetUIActive(0 === this.CurData.LockList.length))
            }, this.J2i = () => {
                this.CloseMe()
            }, this.iGu = () => {
                ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
                    .DoApplyOpera(this.CurData)
                    .then(i => {
                        i && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "PhantomProject_Reorganize_Des_6"), this.CloseMe())
                    })
            }, this.oWi = () => {
                return new PhantomConfigRemoveItemGrid
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIExtendToggle],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UILoopScrollViewComponent],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.FgC],
            [2, this.NgC],
            [7, this.J2i],
            [8, this.iGu]
        ]
    }
    OnStart() {
        this.CurData = this.OpenParam, this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(5), this.GetItem(6)
                .GetOwner(), this.oWi), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "PhantomProject_Reorganize_Des_1", this.CurData.DiscardList.length), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(3), "PhantomProject_Reorganize_Des_2", this.CurData.LockList.length),
            0 !== this.CurData.DiscardList.length ? (this.GetExtendToggle(0)
                ?.SetToggleState(1), this.FgC()) : (this.GetExtendToggle(2)
                ?.SetToggleState(1), this.NgC())
    }
}
exports.PhantomManagerConfigRemovePopItem = PhantomManagerConfigRemovePopItem;
class PhantomConfigRemoveItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.CurData = void 0, this.OZt = () => {
            this.SetSelected(!1), ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(
                this.CurData.GetUniqueId(), this.CurData.GetConfigId())
        }
    }
    OnStart() {
        this.GetItemGridExtendToggle()
            .OnStateChange.Add(this.OZt)
    }
    OnBeforeDestroy() {
        this.GetItemGridExtendToggle()
            .OnStateChange.Remove(this.OZt)
    }
    OnRefresh(i, e, t) {
        this.CurData = i, this.MRu(i)
    }
    MRu(i) {
        var e, t, s = i.GetUniqueId(),
            s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s);
        s && (t = i.GetItemDataType(), e = {
                Type: 4,
                Data: i,
                ItemConfigId: i.GetConfigId(),
                IsLockVisible: i.GetIsLock(),
                IsDeprecate: i.GetIsDeprecated(),
                StarLevel: i.GetQuality()
            }, 3 === t ? ((t = e)
                .ItemConfigId = s.GetConfigId(!0), t.QualityId = s.GetQuality(), t.Level = s.GetCost(), t
                .IsLevelTextUseChangeColor = !0, t.BottomTextId = "VisionLevel", t.BottomTextParameter = [s
                    .GetPhantomLevel()
                ], t.VisionFetterGroupId = s.GetFetterGroupId(), t.IsOmitBottomText = !0, this.SetSelected(!
                    1, !1)) : e.BottomText = i.GetCount()
            .toString(), this.Apply(e))
    }
}
//# sourceMappingURL=PhantomManagerConfigRemovePopItem.js.map
