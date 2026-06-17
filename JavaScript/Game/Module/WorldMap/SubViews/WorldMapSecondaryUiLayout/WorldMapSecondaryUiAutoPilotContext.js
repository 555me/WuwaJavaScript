"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapSecondaryUiAutoPilotContext = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    MapController_1 = require("../../../Map/Controller/MapController"),
    TrackHelper_1 = require("../../../Track/TrackHelper"),
    AutoPilotNavBtnView_1 = require("../AutoPilot/AutoPilotNavBtnView"),
    AutoPilotTrackBtnGroup_1 = require("../AutoPilot/AutoPilotTrackBtnGroup"),
    WorldMapSecondaryUiLayoutHelper_1 = require("./WorldMapSecondaryUiLayoutHelper");
class WorldMapSecondaryUiAutoPilotContext {
    constructor(t) {
        this.LayoutContext = t, this.RefreshPanelCallback = void 0, this.s9m = void 0, this.a9m = void 0, this.wwg =
            void 0, this.l9m = void 0, this._9m = void 0, this.v3o = void 0, this.Pwg = () => {
                this.OnHandleTrackAutoPilot(!0)
            }, this.Awg = () => {
                this.OnHandleTrackAutoPilot(!1)
            }, this.Dwg = () => {
                ModelManager_1.ModelManager.AutoPilotModel.HideQuickTransferConfirmBox ? this
                    .HandleQuickGotoAutoPilot() : this.UFf(this.HandleQuickGotoAutoPilot)
            }, this.I4o = t => {
                var e;
                9 === t.MarkType && ((e = this.v3o?.GetMarkItem(9, t.MarkId)) ? ((e = e)
                    .IsCreated = !0, this.U8f(e, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "AutoPilot", 87, "获取不到创建的自定义标记", ["MarkId", t.MarkId]))
            }, this.HandleQuickGotoAutoPilot = () => {
                var t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
                t ? ((ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)
                        ?.GetComponent(246)
                        ?.IsDriver ? ControllerHolder_1.ControllerHolder.TeleportController
                    .TeleportPlayerInVehicle({
                            ClientReason: "QuickGotoAutoPilot",
                            TargetPosition: t.StartPoint.ToUeVector(),
                            TargetRotation: t.GetStartRotator(),
                            TeleportMode: 0
                        }) : ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
                            ClientReason: "QuickGotoAutoPilot",
                            TargetPosition: t.StartPoint.ToUeVector(),
                            TargetRotation: t.GetStartRotator(),
                            TeleportMode: 0
                        }))
                    .finally(() => {
                        this._9m?.()
                    }) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "快速前往寻路起点失败，寻路结果为空")
            }
    }
    SetUiParent(t) {
        this.s9m = t
    }
    SetDownStateBtnRoot(t) {
        this.a9m = t
    }
    SetDownStateBtnRootActive(t) {
        this.a9m?.SetUIActive(t)
    }
    SetAutoPilotNavBtnActive(t) {
        this.wwg?.GetOriginalItem()
            ?.SetUIActive(t)
    }
    UpdateAutoPilotNavBtn(t, e) {
        this.wwg?.RefreshUi(t, e)
    }
    RefreshAutoPilotTrackBtnGroup(t) {
        this.l9m?.GetOriginalItem()
            ?.SetUIActive(t), t && (t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult(), this
                .SetBtnGoQuickEnable(ModelManager_1.ModelManager.TeleportModel.AllowTeleportByUi && !t
                    ?.GetIsShowPlayerToTargetLine()))
    }
    SetBtnGoQuickEnable(t) {
        this.l9m?.SetBtnGoQuickEnable(t)
    }
    SetCloseSecondaryUiFunction(t) {
        this._9m = t
    }
    SetMap(t) {
        this.v3o = t
    }
    async InitAutoPilotUi() {
        this.wwg = new AutoPilotNavBtnView_1.AutoPilotNavBtnView(this), this.wwg.OnBtnClickCallback = this.Pwg,
            await this.wwg.CreateThenShowByResourceIdAsync("UiItem_AutocruiseNavBtn", this.s9m), this.l9m =
            new AutoPilotTrackBtnGroup_1.AutoPilotTrackBtnGroup, this.l9m.BtnGoQuickCallback = this.Dwg, this.l9m
            .BtnCancelCallback = this.Awg, await this.l9m.CreateThenShowByResourceIdAsync("PnlSetOutBtn", this.s9m)
    }
    async OnHandleTrackAutoPilot(t) {
        var e = this.LayoutContext.MarkItem;
        if (9 === e.MarkType) {
            var o = e;
            if (!o.IsCreated && t) {
                this.LayoutContext.TakeAction = !0, EventSystem_1.EventSystem.Once(EventDefine_1.EEventName
                    .CreateMapMark, this.I4o);
                const i = new CustomPromise_1.CustomPromise;
                MapController_1.MapController.RequestCreateCustomMark(o.TrackPosition, o.ConfigId, t => {
                    i.SetResult(t)
                }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveMapMark, 9, o.MarkId);
                o = await i.Promise;
                return this.LayoutContext.TakeAction = !1, void(o || (EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.CreateMapMark, this.I4o), this._9m?.()))
            }
        }
        this.U8f(e, t)
    }
    async U8f(t, e) {
        if (e) {
            const o = new CustomPromise_1.CustomPromise;
            TrackHelper_1.TrackHelper.SetMarkItemTrack(t, () => {
                this.RefreshPanelCallback?.(t), ModelManager_1.ModelManager.AutoPilotModel
                    ?.SetTrackingMarkItem(t), o.SetResult()
            }), await o.Promise
        } else ModelManager_1.ModelManager.AutoPilotModel?.SetTrackingMarkItem(void 0);
        this.SetDownStateBtnRootActive(!e), this.RefreshAutoPilotTrackBtnGroup(e), this.wwg?.RefreshUi(e)
    }
    UFf(t) {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(427);
        e.HasToggle = !0, e.ToggleTextKey = "Text_FastTravelConfirmToggle_text", e.SetToggleFunction(t => {
            ModelManager_1.ModelManager.AutoPilotModel.HideQuickTransferConfirmBox = t
        });
        e.FunctionMap.set(1, () => {
            ModelManager_1.ModelManager.AutoPilotModel.HideQuickTransferConfirmBox = !1
        }), e.FunctionMap.set(2, t), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(
            e)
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
