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
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyEditFrameItem_1 = require("../../Item/MotorcycleDiyEditFrameItem"),
    MotorcycleDiyEditPresetPanel_1 = require("../../Item/MotorcycleDiyEditPresetPanel"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyEditFrameTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this
            .GetLocalPresetData = () => {}, this.OnEditPresetChanged = () => {}, this.kyf = void 0, this
            .VEg = [], this.ebl = void 0, this.MDp = void 0, this.qyf = () => {
                var e = new MotorcycleDiyEditFrameItem_1.MotorcycleDiyEditFrameItem;
                return e.OnClickToggleBack = this.HEg, e
            }, this.jEg = (e, t) => {
                var i = e.IsDefault ? 0 : 1,
                    r = t.IsDefault ? 0 : 1;
                return i != r || (i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e
                    .ItemId)) !== (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(t.ItemId)) ?
                    i - r : (i = e.QualityId) !== (r = t.QualityId) ? r - i : (r = e.SortIndex, t.SortIndex - r)
            }, this.$Eg = () => {
                this.kfo(!1)
            }, this.HEg = (e, t, i) => {
                var r, o, s, a, n = ModelManager_1.ModelManager.MotorcycleDiyModel;
                4 === n.GetFrameState(e) ? (t.SetToggleState(0), (a = n.GetBanTips(1, e)) && ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", a[0], a[
                        1])) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl
                    .SetToggleState(1), a = {
                        FrameId: e,
                        StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel
                        .GetSelectedStickerIdList(),
                        DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel
                            .GetSelectedDecorationIdList()
                    }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(a), n.SetSelectFrame(
                        e), t = this.GetLocalPresetData(), this.OnEditPresetChanged?.(1, void 0 !== t &&
                        e !== (t.FrameId ?? 0)), this.OnSelectItemClick?.(1, 0, e), this.kfo(!1), a = this
                    .GetItem(5), n = this.GetItem(9), t = this.GetItem(7), r = this.GetButton(8), o = this
                    .GetText(4), s = this.GetText(6), a.SetUIActive(!1), n.SetUIActive(!1), t.SetUIActive(!
                        1), r.RootUIComp.SetUIActive(!1), a = ConfigManager_1.ConfigManager.MotorDiyConfig
                    .GetMotorFrameConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(s, a.SubTitle), LguiUtil_1
                    .LguiUtil.SetLocalTextNew(o, a.Title))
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
        this.MDp = new MotorcycleDiyEditPresetPanel_1.MotorcycleDiyEditPresetPanel, await this.MDp
            .CreateThenShowByActorAsync(this.GetItem(13)
                .GetOwner())
    }
    OnStart() {
        this.kyf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(2)
                .GetOwner(), this.qyf, !0), this.GetButton(3)
            .RootUIComp.SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!0), this.MDp.SetUiActive(!1)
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
        for (const o of ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseFrameIdsInRegion()) {
            var t, i, r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(o);
            r && (t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(o), i = ModelManager_1
                .ModelManager.MotorcycleDiyModel.HasFrame(o), 0 !== t) && i && ((t =
                    new MotorcycleDiyDefine_1.MotorcycleDiyEditFrameItemData)
                .ItemId = o, t.QualityId = r.QualityId, t.SortIndex = r.SortIndex, i = o === ModelManager_1
                .ModelManager.MotorcycleDiyModel.GetDefaultFrameId(), t.IsDefault = i, e.push(t))
        }
        return e
    }
    kfo(e) {
        if (e) {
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
        0 <= r && (t = r), this.kyf.IsGridDisplaying(t) || this.kyf.ScrollToGridIndex(t, !1), this.kyf
            .DeselectCurrentGridProxy(), this.kyf.SelectGridProxy(t)
    }
}
exports.MotorcycleDiyEditFrameTabView = MotorcycleDiyEditFrameTabView;
//# sourceMappingURL=MotorcycleDiyEditFrameTabView.js.map
