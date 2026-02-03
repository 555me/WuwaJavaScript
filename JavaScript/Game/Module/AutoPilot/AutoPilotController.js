"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotController = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    AutoPilotAreaCheck_1 = require("./AutoPilotAreaCheck"),
    AutoPilotDefine_1 = require("./AutoPilotDefine"),
    AutoPilotMobileView_1 = require("./AutoPilotMobileView"),
    AutoPilotPcView_1 = require("./AutoPilotPcView"),
    AutoPilotSkillHighLightLogic_1 = require("./AutoPilotSkillHighLightLogic"),
    AutoPilotUtil_1 = require("./AutoPilotUtil");
class AutoPilotController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.sCe(), this.PauseTick(), this.AreaCheck.Init(), this.e$g = new AutoPilotSkillHighLightLogic_1.AutoPilotSkillHighLightLogic, !0
    }
    static OnClear() {
        return this.aCe(), this.AreaCheck.Clear(), this.bgf(), this.XAg(), this.e$g?.Dispose(), !(this.e$g = void 0)
    }
    static sCe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, this.SYi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.AEa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCircleStateChange, this.Hwf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.tRf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.zNf)
    }
    static aCe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, this.SYi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.AEa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCircleStateChange, this.Hwf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.tRf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.zNf)
    }
    static async EnterAutoPilot() {
        if (ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败，已处于自动巡航中"), !1;
        this.Rgf();
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot();
        return 0 === t?.Value ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(AutoPilotDefine_1.failReasonTxt[t.DisableReason]), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败，当前状态不可自动巡航", ["reason", t.DisableReason]), !1) : (t = this.wgf()) ? this.Lgf(t) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败，获取合成样条线为空"), !1)
    }
    static Rgf() {
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        t ? t.CheckFindPathAutoPilotConditions() : ModelManager_1.ModelManager.AutoPilotModel?.CheckCircleAutoPilotConditions()
    }
    static wgf() {
        var t = ModelManager_1.ModelManager.AutoPilotModel,
            e = t?.GetFindPathResult();
        return e ? e.GenerateAutopilotRoute() : (t?.GetCirclePathResult())?.GenerateAutopilotRoute()
    }
    static async Lgf(t) {
        var e = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity?.GetComponent(121);
        if (!e) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败,获取不到MotorcycleSplineMoveComponent"), !1;
        ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp = e;
        var o = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        return o ? (ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航", ["目标点位置", o.TargetPoint])) : (ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(2), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航", ["环线Id", ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult()?.CircleId])), await this.OpenAutoPilotView(), e.StartSplineMoveWithAutoPilotRoute(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航成功", ["EnterLocation", ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy]), this.AddTick(this.pvg), this.AddTick(this.u8m), !0
    }
    static g3f() {
        ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp?.EndSplineMoveForAutoPilot()
    }
    static async ExitAutoPilot(t) {
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "退出自动巡航", ["reason", t], ["ExitLocation", ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoPilot_QuitTips"), this.g3f(), ModelManager_1.ModelManager.AutoPilotModel?.ClearCirclePathResult(), ModelManager_1.ModelManager.AutoPilotModel?.ResetAutoPilotTime(), ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(0), this.RemoveTick(this.pvg), this.RemoveTick(this.u8m), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "关闭自动巡航界面,开始退出电影模式"), await this.s8m?.ExitMovieMode(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "关闭自动巡航界面,退出电影模式完成"), this.bgf(), this.RefreshHighLightExploreSkill())
    }
    static async OpenAutoPilotView() {
        var t, e;
        this.s8m || (ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(15, [4, 17, 37, 40, 26]), (t = UiManager_1.UiManager.GetViewByName("BattleView")) ? (e = Info_1.Info.IsInTouch(), this.s8m = new(e ? AutoPilotMobileView_1.AutoPilotMobileView : AutoPilotPcView_1.AutoPilotPcView), await this.s8m.CreateThenShowByResourceIdAsync("UiView_MotorcycleAutoCruise", t.GetRootItem()), t.AddChild(this.s8m), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "打开自动巡航界面完成")) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "BattleView is null"))
    }
    static bgf() {
        this.s8m?.Destroy(() => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "关闭自动巡航界面完成"), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(15)
        }), this.s8m = void 0
    }
    static SkipToTarget() {
        var t, e, o, i = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        i ? (t = i.GetLastRoadWay()) ? (o = t.RoadSpline) ? (e = AutoPilotUtil_1.AutoPilotUtil.GetDistanceAlongSplineAtWorldLocation(o, i.EndPoint), o = o.GetRotationAtDistanceAlongSpline(e, 1), ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle({
            ClientReason: "AutoPilotController.SkipToTarget",
            TargetPosition: i.EndPoint.ToUeVector(),
            TargetRotation: o,
            TeleportMode: 0
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "最后一条公路的样条组件为空", ["Id", t.Id]) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "找不到寻路数据的最后一条公路") : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "找不到寻路数据")
    }
    static OnTick(t) {
        if (0 < this.PYi.size)
            for (const e of this.PYi) e(t)
    }
    static AddTick(t) {
        this.PYi.add(t)
    }
    static RemoveTick(t) {
        this.PYi.delete(t)
    }
    static RefreshHighLightExploreSkill() {
        this.r6d(!1), 1 === (ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot())?.Value && this.r6d(!0)
    }
    static r6d(t) {
        var e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity;
        this.wrg ? t ? this.e$g?.ShowHighlightExploreSkill() : this.e$g?.HideHighlightExploreSkill() : (e = e?.GetComponent(58), t ? e?.ShowHighlightExploreSkill(6006, ModelManager_1.ModelManager.AutoPilotModel?.GetSkillHighLightTime() ?? -1, !0, AutoPilotDefine_1.HIGHLIGHT_TAG_NAME) : 6006 === e?.GetHighlightExploreToolId() && e?.HideHighlightExploreSkill())
    }
    static hqg() {
        var t, e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
        e && (t = ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId, ModelManager_1.ModelManager.AutoPilotModel.AutoPilotAreaId = this.GetAutoPilotAreaId(e.ActorLocationProxy, t))
    }
    static GetAutoPilotAreaId(t, e) {
        return this.AreaCheck.BinTest(t, e)
    }
    static SummonMotorAndEnterAutoPilot() {
        ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !0
    }
    static async ygg() {
        await ((ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity)?.GetComponent(43))?.BeginSkillAsync(AutoPilotDefine_1.SUMMONMOTOR_SKILLID) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "释放召唤摩托技能失败"), ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !1)
    }
    static get AutoPilotViewInstance() {
        return this.s8m
    }
    static XAg() {
        TimerSystem_1.TimerSystem.Has(this.YAg) && (TimerSystem_1.TimerSystem.Remove(this.YAg), this.YAg = void 0)
    }
}
exports.AutoPilotController = AutoPilotController, (_a = AutoPilotController).s8m = void 0, AutoPilotController.AreaCheck = new AutoPilotAreaCheck_1.AutoPilotAreaCheck, AutoPilotController.Aae = Vector_1.Vector.Create(), AutoPilotController.OSg = Vector_1.Vector.Create(), AutoPilotController.qSg = Vector_1.Vector.Create(), AutoPilotController.PYi = new Set, AutoPilotController.YAg = void 0, AutoPilotController.wrg = !1, AutoPilotController.e$g = void 0, AutoPilotController.nye = () => {
    _a.ResumeTick(), _a.hqg()
}, AutoPilotController.SYi = () => {
    _a.PauseTick()
}, AutoPilotController.bpr = () => {
    _a.ExitAutoPilot("OnTeleportStart"), _a.PauseTick()
}, AutoPilotController.AEa = () => {
    _a.ResumeTick(), _a.hqg()
}, AutoPilotController.Hwf = t => {
    t && (_a.g3f(), (t = (ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult())?.GenerateAutopilotRoute()) ? _a.Lgf(t) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "进入真正环线巡航，合成样条数据为空"))
}, AutoPilotController.u8m = t => {
    t && ModelManager_1.ModelManager.AutoPilotModel?.AddAutoPilotTime(t)
}, AutoPilotController.zNf = () => {
    ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle && _a.ygg()
}, AutoPilotController.M6l = t => {
    t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (_a.YAg ? _a.XAg() : (_a.wrg = !0, ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity = t.VehicleEntity, ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle && (_a.EnterAutoPilot(), ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !1), _a.RefreshHighLightExploreSkill()))
}, AutoPilotController.E6l = t => {
    t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (_a.XAg(), _a.YAg = TimerSystem_1.TimerSystem.Next(() => {
        _a.YAg = void 0, _a.wrg = !1, _a.ExitAutoPilot("OnLeaveVehicle"), _a.RefreshHighLightExploreSkill()
    }))
}, AutoPilotController.pvg = () => {
    var t, e, o, i;
    ModelManager_1.ModelManager.AutoPilotModel.GetIsInAutoPilot() && !(ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity?.GetComponent(348))?.GetIsOnNearestRoadway() && (t = ModelManager_1.ModelManager.AutoPilotModel.ActorComp) && (e = ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp) && e.CurrentSplineMoveParams && (t.ActorLocationProxy.Subtraction(e.SplineLocation, _a.Aae), e.SplineDirection.Multiply(_a.Aae.DotProduct(e.SplineDirection), _a.qSg), _a.Aae.Subtraction(_a.qSg, _a.OSg), t = _a.OSg.SizeSquared(), e = Math.abs(_a.Aae.Z), o = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotExitHorizontalDistThreshold, i = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotExitVerticalDistThreshold, o < t || i < e) && _a.ExitAutoPilot("UnValidDistance")
}, AutoPilotController.tRf = () => {
    ModelManager_1.ModelManager.AutoPilotModel?.UpdateCirclePathData()
};
//# sourceMappingURL=AutoPilotController.js.map