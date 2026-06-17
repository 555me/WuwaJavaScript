"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyFrameTabView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyFrameItem_1 = require("../../Item/MotorcycleDiyFrameItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyFrameTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this.kyf =
            void 0, this.VEg = [], this.ebl = void 0, this.Uou = 0, this.qyf = () => {
                var e = new MotorcycleDiyFrameItem_1.MotorcycleDiyFrameItem;
                return e.OnClickToggleBack = this.HEg, e
            }, this.jEg = (e, i) => {
                var t = e.IsDefault ? 0 : 1,
                    r = i.IsDefault ? 0 : 1;
                return t != r || (t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e
                    .ItemId)) !== (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(i.ItemId)) ?
                    t - r : (t = ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotInViewOpenCache(e
                        .ItemId) ? 1 : 0) != (r = ModelManager_1.ModelManager.MotorcycleDiyModel
                        .CheckRedDotInViewOpenCache(i.ItemId) ? 1 : 0) ? r - t : (r = e.QualityId) !== (t = i
                        .QualityId) ? t - r : (t = e.SortIndex, i.SortIndex - t)
            }, this.$Eg = () => {
                ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(1), this.kfo(!1)
            }, this.HEg = (e, i, t) => {
                var r, o, a, n, s, l, M, _ = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e);
                4 === _ ? (i.SetToggleState(0), (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(
                            1, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsByTextId("MotorDIYWarning01", r[0], r[1])) : ModelManager_1.ModelManager
                    .MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && 2 === _ ? (i.SetToggleState(0),
                        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "MotorDIYWarning02")) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = i, this
                        .ebl.SetToggleState(1), this.UiViewSequence.StopSequenceByKey("Switch"), this
                        .UiViewSequence.PlaySequencePurely("Switch"), r = {
                            FrameId: e,
                            StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel
                            .GetSelectedStickerIdList(),
                            DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel
                                .GetSelectedDecorationIdList()
                        }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(r), ModelManager_1
                        .ModelManager.MotorcycleDiyModel.SetSelectFrame(e), 2 === _ && ControllerHolder_1
                        .ControllerHolder.MotorcycleDiyController.EquipMotorFrameRequest(e), this
                        .OnSelectItemClick?.(1, 0, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .MotorDiyInfoRedDotUpdate), this.kfo(!1), i = this.GetItem(5), r = this.GetItem(9),
                        o = this.GetItem(7), a = this.GetText(10), n = this.GetButton(8), s = this.GetText(11),
                        M = this.GetText(4), l = this.GetText(6), i.SetUIActive(!1), r.SetUIActive(!1), o
                        .SetUIActive(!1), n.RootUIComp.SetUIActive(!1), e = ConfigManager_1.ConfigManager
                        .MotorDiyConfig.GetMotorFrameConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(l, e
                            .SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(M, e.Title), i.SetUIActive(3 === _),
                        (l = e.ItemAccess[0]) && (M = ConfigManager_1.ConfigManager.SkipInterfaceConfig
                            .GetAccessPathConfig(l), this.Uou = l, i = M.SkipName, n.RootUIComp.SetUIActive(-
                                1 !== i && 3 === _), o.SetUIActive(3 === _), r.SetUIActive(-1 === i && 3 === _),
                            LguiUtil_1.LguiUtil.SetLocalTextNew(a, M.Description), LguiUtil_1.LguiUtil
                            .SetLocalTextNew(s, M.Description)))
            }, this.pmf = () => {
                this.Uou <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [8, this.pmf]
        ]
    }
    OnStart() {
        this.kyf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(2)
                .GetOwner(), this.qyf, !0), this.GetButton(3)
            .SetActive(!1)
    }
    OnBeforeShow() {
        this.kfo(!0), this.OnTabCameraClick?.(0), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil
            .SetSoarWingEnabled(!0)
    }
    OnBeforeHide() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!1)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.$Eg)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.$Eg)
    }
    RefreshItemScrollView() {
        void 0 !== this.kyf && this.kfo(!0)
    }
    EO0(e, i) {
        for (const t of ConfigManager_1.ConfigManager.MotorDiyConfig.GetAllMotorSkinList())
            if (t.BindFrame === e && e !== i) return !0;
        return !1
    }
    WEg() {
        var e = [],
            i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseFrameIdsInRegion(),
            t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultFrameId();
        for (const a of i) {
            var r, o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(a);
            !o || 0 === ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(a) || this.EO0(a, t) || ((
                    r = new MotorcycleDiyDefine_1.MotorcycleDiyFrameItemData)
                .ItemId = a, r.QualityId = o.QualityId, r.SortIndex = o.SortIndex, r.IsDefault = a === t, e
                .push(r))
        }
        return e
    }
    kfo(e) {
        if (e) {
            ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(1);
            const i = this.WEg();
            i.sort(this.jEg), this.kyf.RefreshByData(i, !0, () => {
                this.Xyf(i)
            }), void(this.VEg = i)
        } else this.kyf.RefreshByData(this.VEg, !0)
    }
    Xyf(e) {
        let i = 0,
            t = 0;
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
            r = (t = 0 !== r ? r : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId(), e
                .findIndex(e => e.ItemId === t));
        0 <= r && (i = r), this.kyf.IsGridDisplaying(i) || this.kyf.ScrollToGridIndex(i, !1), this.kyf
            .DeselectCurrentGridProxy(), this.kyf.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyFrameTabView = MotorcycleDiyFrameTabView;
//# sourceMappingURL=MotorcycleDiyFrameTabView.js.map
