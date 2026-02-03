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
        super(...arguments), this.OnTabCameraClick = void 0, this.Syf = void 0, this.NEg = [], this.ebl = void 0, this.Uou = 0, this.Myf = () => {
            var e = new MotorcycleDiyFrameItem_1.MotorcycleDiyFrameItem;
            return e.OnClickToggleBack = this.VEg, e
        }, this.HEg = (e, i) => {
            var t = e.IsDefault ? 0 : 1,
                r = i.IsDefault ? 0 : 1;
            return t != r || (t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e.ItemId)) !== (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(i.ItemId)) ? t - r : (t = e.QualityId) !== (r = i.QualityId) ? r - t : (r = e.SortIndex, i.SortIndex - r)
        }, this.jEg = () => {
            this.kfo(!1)
        }, this.VEg = (e, i, t) => {
            var r, o, a, s, n, l, M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e);
            4 === M ? (i.SetToggleState(0), (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(1, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", r[0], r[1])) : ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && 2 === M ? (i.SetToggleState(0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02")) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = i, this.ebl.SetToggleState(1), this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), r = {
                FrameId: e,
                StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(),
                DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList()
            }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(r), ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectFrame(e), 2 === M && ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorFrameRequest(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, 1, 0, e), ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e) && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateItemNewUnlocked(e, !1), t.SetUIActive(!1)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate), this.kfo(!1), i = this.GetItem(5), r = this.GetItem(9), t = this.GetItem(7), o = this.GetText(10), a = this.GetButton(8), s = this.GetText(11), l = this.GetText(4), n = this.GetText(6), i.SetUIActive(!1), r.SetUIActive(!1), t.SetUIActive(!1), a.RootUIComp.SetUIActive(!1), e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(n, e.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(l, e.Title), i.SetUIActive(3 === M), (n = e.ItemAccess[0]) && (l = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(n), this.Uou = n, i = l.SkipName, a.RootUIComp.SetUIActive(-1 !== i && 3 === M), t.SetUIActive(3 === M), r.SetUIActive(-1 === i && 3 === M), LguiUtil_1.LguiUtil.SetLocalTextNew(o, l.Description), LguiUtil_1.LguiUtil.SetLocalTextNew(s, l.Description)))
        }, this.rmf = () => {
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
            [8, this.rmf]
        ]
    }
    OnStart() {
        this.Syf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(2).GetOwner(), this.Myf, !0), this.GetButton(3).SetActive(!1)
    }
    OnBeforeShow() {
        this.kfo(!0), this.OnTabCameraClick?.(0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.jEg)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.jEg)
    }
    RefreshItemScrollView() {
        void 0 !== this.Syf && this.kfo(!0)
    }
    $Eg() {
        var e = [];
        for (const r of ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseFrameIdsInRegion()) {
            var i, t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(r);
            t && 0 !== ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(r) && ((i = new MotorcycleDiyDefine_1.MotorcycleDiyFrameItemData).ItemId = r, i.QualityId = t.QualityId, i.SortIndex = t.SortIndex, t = r === ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultFrameId(), i.IsDefault = t, e.push(i))
        }
        return e
    }
    kfo(e) {
        if (e) {
            const i = this.$Eg();
            i.sort(this.HEg), this.Syf.RefreshByData(i, !0, () => {
                this.xyf(i)
            }), void(this.NEg = i)
        } else this.Syf.RefreshByData(this.NEg, !0)
    }
    xyf(e) {
        let i = 0,
            t = 0;
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
            r = (t = 0 !== r ? r : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId(), e.findIndex(e => e.ItemId === t));
        0 <= r && (i = r), this.Syf.IsGridDisplaying(i) || this.Syf.ScrollToGridIndex(i, !1), this.Syf.DeselectCurrentGridProxy(), this.Syf.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyFrameTabView = MotorcycleDiyFrameTabView;
//# sourceMappingURL=MotorcycleDiyFrameTabView.js.map