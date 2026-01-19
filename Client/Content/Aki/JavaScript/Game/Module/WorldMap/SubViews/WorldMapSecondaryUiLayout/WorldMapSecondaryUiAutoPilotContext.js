"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapSecondaryUiAutoPilotContext = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MapController_1 = require("../../../Map/Controller/MapController"),
    MarkUiUtils_1 = require("../../../Map/Mark/Misc/MarkUiUtils"),
    TrackHelper_1 = require("../../../Track/TrackHelper"),
    AutoPilotTrackBtnGroup_1 = require("../AutoPilot/AutoPilotTrackBtnGroup"),
    AutoPilotTrackToggle_1 = require("../AutoPilot/AutoPilotTrackToggle"),
    WorldMapSecondaryUiLayoutHelper_1 = require("./WorldMapSecondaryUiLayoutHelper");
class WorldMapSecondaryUiAutoPilotContext {
    constructor(t) {
        this.LayoutContext = t, this.RefreshPanelCallback = void 0, this.o7m = void 0, this.n7m = void 0, this.s7m = void 0, this.a7m = void 0, this.h7m = void 0, this.v3o = void 0, this.Eqf = t => {
            this.OnHandleTrackAutoPilot(t)
        }, this.I4o = t => {
            var e;
            9 === t.MarkType && ((e = this.v3o?.GetMarkItem(9, t.MarkId)) ? ((e = e).IsCreated = !0, this.Iqf(e, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "获取不到创建的自定义标记", ["MarkId", t.MarkId]))
        }, this.HandleQuickGotoAutoPilot = () => {
            var t, e = this.LayoutContext.MarkItem;
            this.v3o && (t = MarkUiUtils_1.MarkUiUtils.FindNearbyValidGotoMark(this.v3o, e)) && MarkUiUtils_1.MarkUiUtils.QuickGotoTeleport(e, t, () => {
                this.h7m?.()
            }, !0)
        }
    }
    SetUiParent(t) {
        this.o7m = t
    }
    SetDownStateBtnRoot(t) {
        this.n7m = t
    }
    SetDownStateBtnRootActive(t) {
        this.n7m?.SetUIActive(t)
    }
    SetAutoPilotTrackToggleActive(t) {
        this.s7m?.GetOriginalItem()?.SetUIActive(t)
    }
    UpdateAutoPilotTrackToggle(t) {
        this.s7m?.SetTrackToggleState(t, !1)
    }
    RefreshAutoPilotTrackBtnGroup(t) {
        this.a7m?.GetOriginalItem()?.SetUIActive(t), t && (t = this.LayoutContext.MarkItem, t = MarkUiUtils_1.MarkUiUtils.FindNearbyValidGotoMark(this.v3o, t), this.SetBtnGoQuickEnable(ModelManager_1.ModelManager.TeleportModel.AllowTeleportByUi && void 0 !== t))
    }
    SetBtnGoQuickEnable(t) {
        this.a7m?.SetBtnGoQuickEnable(t)
    }
    SetCloseSecondaryUiFunction(t) {
        this.h7m = t
    }
    SetMap(t) {
        this.v3o = t
    }
    async InitAutoPilotUi() {
        this.s7m = new AutoPilotTrackToggle_1.AutoPilotTrackToggle(this), this.s7m?.SetTrackToggleCallback(this.Eqf), await this.s7m.CreateThenShowByResourceIdAsync("TogNavTrack", this.o7m), this.a7m = new AutoPilotTrackBtnGroup_1.AutoPilotTrackBtnGroup, this.a7m?.SetBtnGoQuickCallBack(this.HandleQuickGotoAutoPilot), await this.a7m.CreateThenShowByResourceIdAsync("PnlSetOutBtn", this.o7m)
    }
    async OnHandleTrackAutoPilot(t) {
        var e = this.LayoutContext.MarkItem;
        if (9 === e.MarkType) {
            var i = e;
            if (!i.IsCreated && t) {
                this.LayoutContext.TakeAction = !0, EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.CreateMapMark, this.I4o);
                const o = new CustomPromise_1.CustomPromise;
                MapController_1.MapController.RequestCreateCustomMark(i.TrackPosition, i.ConfigId, t => {
                    o.SetResult(t)
                }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveMapMark, 9, i.MarkId);
                i = await o.Promise;
                return this.LayoutContext.TakeAction = !1, void(i || (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CreateMapMark, this.I4o), this.h7m?.()))
            }
        }
        this.Iqf(e, t)
    }
    Iqf(t, e) {
        e ? TrackHelper_1.TrackHelper.SetMarkItemTrack(t, () => {
            this.RefreshPanelCallback?.(t), ModelManager_1.ModelManager.AutoPilotModel?.SetTrackingMarkItem(t)
        }) : ModelManager_1.ModelManager.AutoPilotModel?.SetTrackingMarkItem(void 0), this.SetDownStateBtnRootActive(!e), this.RefreshAutoPilotTrackBtnGroup(e)
    }
    UpdateAutoPilotState() {
        WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAutoPilotState(this)
    }
    IsNeedCustomMarkCreate() {
        var t = this.LayoutContext.MarkItem;
        if (9 === t.MarkType && !t.IsCreated) return !0;
        return !1
    }
}
exports.WorldMapSecondaryUiAutoPilotContext = WorldMapSecondaryUiAutoPilotContext;
//# sourceMappingURL=WorldMapSecondaryUiAutoPilotContext.js.map