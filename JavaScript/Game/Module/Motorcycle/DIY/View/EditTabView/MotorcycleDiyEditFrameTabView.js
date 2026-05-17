"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditFrameTabView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyEditPresetPanel_1 = require("../../Item/MotorcycleDiyEditPresetPanel"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyEditFrameItem_1 = require("../../Item/MotorcycleDiyEditFrameItem"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class MotorcycleDiyEditFrameTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this.GetLocalPresetData = () => {}, this.kyf = void 0, this.VEg = [], this.ebl = void 0, this.mwp = void 0, this.qyf = () => {
            var e = new MotorcycleDiyEditFrameItem_1.MotorcycleDiyEditFrameItem;
            return e.OnClickToggleBack = this.HEg, e
        }, this.jEg = (e, t) => {
            var i = e.IsDefault ? 0 : 1,
                r = t.IsDefault ? 0 : 1;
            return i != r || (i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e.ItemId)) !== (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(t.ItemId)) ? i - r : (i = e.QualityId) !== (r = t.QualityId) ? r - i : (r = e.SortIndex, t.SortIndex - r)
        }, this.$Eg = () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(1), this.kfo(!1)
        }, this.HEg = (e, t, i) => {
            var r, o, s, a = ModelManager_1.ModelManager.MotorcycleDiyModel,
                n = a.GetFrameState(e);
            4 === n ? (t.SetToggleState(0), (r = a.GetBanTips(1, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", r[0], r[1])) : ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && 2 === n ? (t.SetToggleState(0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02")) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), r = {
                FrameId: e,
                StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(),
                DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList()
            }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(r), a.SetSelectFrame(e), n = this.GetLocalPresetData(), this.OnEditPresetChanged?.(1, void 0 !== n && e !== (n.FrameId ?? 0)), this.OnSelectItemClick?.(1, 0, e), this.kfo(!1), t = this.GetItem(5), r = this.GetItem(9), a = this.GetItem(7), n = this.GetButton(8), o = this.GetText(4), s = this.GetText(6), t.SetUIActive(!1), r.SetUIActive(!1), a.SetUIActive(!1), n.RootUIComp.SetUIActive(!1), t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(s, t.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(o, t.Title))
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
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.mwp = new MotorcycleDiyEditPresetPanel_1.MotorcycleDiyEditPresetPanel, await this.mwp.CreateThenShowByActorAsync(this.GetItem(13).GetOwner())
    }
    OnStart() {
        this.kyf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(2).GetOwner(), this.qyf, !0), this.GetButton(3).RootUIComp.SetUIActive(!1), this.GetItem(12).SetUIActive(!0), this.mwp.SetUiActive(!1)
    }
    OnBeforeShow() {
        this.kfo(!0), this.OnTabCameraClick?.(0)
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
    WEg() {
        var e = [];
        for (const r of ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseFrameIdsInRegion()) {
            var t, i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(r);
            i && 0 !== (t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(r)) && 3 !== t && ((t = new MotorcycleDiyDefine_1.MotorcycleDiyEditFrameItemData).ItemId = r, t.QualityId = i.QualityId, t.SortIndex = i.SortIndex, i = r === ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultFrameId(), t.IsDefault = i, e.push(t))
        }
        return e
    }
    kfo(e) {
        if (e) {
            ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(1);
            const t = this.WEg();
            t.sort(this.jEg), this.kyf.RefreshByData(t, !0, () => {
                this.Xyf(t)
            }), void(this.VEg = t)
        } else this.kyf.RefreshByData(this.VEg, !0)
    }
    Xyf(e) {
        let t = 0,
            i = 0;
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
            r = (0 !== r && (i = r), e.findIndex(e => e.ItemId === i));
        0 <= r && (t = r), this.kyf.IsGridDisplaying(t) || this.kyf.ScrollToGridIndex(t, !1), this.kyf.DeselectCurrentGridProxy(), this.kyf.SelectGridProxy(t)
    }
}
exports.MotorcycleDiyEditFrameTabView = MotorcycleDiyEditFrameTabView;
//# sourceMappingURL=MotorcycleDiyEditFrameTabView.js.map