"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    AutoPilotCirclesById_1 = require("../../../Core/Define/ConfigQuery/AutoPilotCirclesById"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    AutoPilotAreaCheck_1 = require("./AutoPilotAreaCheck"),
    AutoPilotDefine_1 = require("./AutoPilotDefine"),
    AutoPilotMobileView_1 = require("./AutoPilotMobileView"),
    AutoPilotPcView_1 = require("./AutoPilotPcView"),
    AutoPilotUtil_1 = require("./AutoPilotUtil");
class AutoPilotController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.sCe(), this.PauseTick(), this.AreaCheck.Init(), !0
    }
    static OnClear() {
        return this.aCe(), this.AreaCheck.Clear(), this.amf(), !0
    }
    static sCe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, this.SYi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.AEa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCircleStateChange, this.cIf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.IIf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.skf)
    }
    static aCe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, this.SYi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.AEa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCircleStateChange, this.cIf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadDataUpdate, this.IIf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.skf)
    }
    static async EnterAutoPilot() {
        if (ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败，已处于自动巡航中"), !1;
        this.hmf();
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot();
        if (0 === t?.Value) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(AutoPilotDefine_1.failReasonTxt[t.DisableReason]), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败，当前状态不可自动巡航", ["reason", t.DisableReason]), !1;
        this.wXf.Start();
        t = this.lmf();
        return this.wXf.Stop(), t ? this._mf(t) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败，获取合成样条线为空"), !1)
    }
    static hmf() {
        ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult() ? this.CheckFindPathAutoPilotConditions() : this.gIf()
    }
    static PYf() {
        var t;
        return ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() ? (this.CIf(0, 4), !1) : ModelManager_1.ModelManager.AutoPilotModel?.IsPlayerInAutoPilotArea ? (t = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.CreatureData.GetRoleId()) && !ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t)?.IsTrialRole() || (this.CIf(0, 3), !1) : (this.CIf(0, 1), !1)
    }
    static lmf() {
        var t = ModelManager_1.ModelManager.AutoPilotModel,
            e = t?.GetFindPathResult();
        return e ? e.GenerateAutopilotRoute() : (t?.GetCirclePathResult())?.GenerateAutopilotRoute()
    }
    static async _mf(t) {
        var e = (ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity)?.GetComponent(242);
        if ("Motorcycle" !== e?.VehicleType) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, `进入自动巡航失败,EVehicleType${e?.VehicleType}不是Motorcycle`), !1;
        ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity = e?.VehicleEntity;
        e = e?.VehicleEntity?.GetComponent(119);
        if (!e) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航失败,获取不到MotorcycleSplineMoveComponent"), !1;
        ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp = e;
        var o = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        return o ? (ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航", ["目标点位置", o.TargetPoint])) : (ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(2), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航", ["环线Id", ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult()?.CircleId])), this.PXf.Start(), await this.OpenAutoPilotView(), this.PXf.Stop(), e.StartSplineMoveWithAutoPilotRoute(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "进入自动巡航成功", ["EnterLocation", ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy]), !0
    }
    static Skf() {
        (ModelManager_1.ModelManager.AutoPilotModel?.VehicleEntity?.GetComponent(119))?.EndSplineMoveForAutoPilot()
    }
    static async ExitAutoPilot(t) {
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "退出自动巡航", ["reason", t], ["ExitLocation", ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoPilot_QuitTips"), this.Skf(), ModelManager_1.ModelManager.AutoPilotModel?.ClearCirclePathResult(), ModelManager_1.ModelManager.AutoPilotModel?.ResetAutoPilotTime(), ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "关闭自动巡航界面,开始退出电影模式"), await this.t8m?.ExitMovieMode(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "关闭自动巡航界面,退出电影模式完成"), this.amf(), this.l$f())
    }
    static async OpenAutoPilotView() {
        var t, e;
        this.t8m || (ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(15, [4, 17, 37, 40, 26]), (t = UiManager_1.UiManager.GetViewByName("BattleView")) ? (e = Info_1.Info.IsInTouch(), this.t8m = new(e ? AutoPilotMobileView_1.AutoPilotMobileView : AutoPilotPcView_1.AutoPilotPcView), await this.t8m.CreateThenShowByResourceIdAsync("UiView_MotorcycleAutoCruise", t.GetRootItem()), t.AddChild(this.t8m), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "打开自动巡航界面完成")) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "BattleView is null"))
    }
    static amf() {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(15), this.t8m?.Destroy(() => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "关闭自动巡航界面完成")
        }), this.t8m = void 0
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
        this._7f(), this.iWf(), this.u7f(), this.c7f(), this.s8m(t), this.i8m(), this.dIf(), this.rZf()
    }
    static u7f() {
        var t, e, o, i, r = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
        r && !ModelManager_1.ModelManager.AutoPilotModel?.LastActorLocation.Equals(r.ActorLocationProxy, 1) && (ModelManager_1.ModelManager.AutoPilotModel?.LastActorLocation.DeepCopy(r.ActorLocationProxy), o = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem(), t = (0, puerts_1.$ref)(void 0), i = (0, puerts_1.$ref)(void 0), e = (0, puerts_1.$ref)(void 0), o = o.D_GetNearestRoadwayAtWorldPosition(r.ActorLocation, t, i, e), r = (0, puerts_1.$unref)(t), this.AXf.Start(), ModelManager_1.ModelManager.AutoPilotModel?.SetNearestRoadway(r, o), this.AXf.Stop(), ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode) && (i = new UE.LinearColor(1, 1, 0, 0), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, r, 30, 30, i, 30))
    }
    static i8m() {
        ModelManager_1.ModelManager.AutoPilotModel?.RefreshFindPath()
    }
    static dIf() {
        var t;
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && (t = ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult()) && t.RefreshPathToCircleDataInAutoPilot()
    }
    static c7f() {
        this.CheckFindPathAutoPilotConditions()
    }
    static CheckFindPathAutoPilotConditions() {
        var t;
        this.PYf() && ((t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult()) ? t.GetIsShowPlayerToTargetLine() ? this.CIf(0, 6) : (t.RefreshHasArriveStartPoint(), t.GetHasArriveStartPoint() ? this.CIf(1) : this.CIf(0, 2)) : this.CIf(0, 5))
    }
    static gIf() {
        if (this.PYf()) {
            var t = ModelManager_1.ModelManager.AutoPilotModel?.MapIdToCirclePathMap.get(ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId);
            if (t) {
                var e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
                if (e) {
                    var o = ModelManager_1.ModelManager.AutoPilotModel?.GetIsOnNearestRoadway();
                    if (ModelManager_1.ModelManager.AutoPilotModel.IsDebugMode && Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "判断是否在路上", ["isOnNearestRoadway", o]), o) {
                        var i = (ModelManager_1.ModelManager.AutoPilotModel?.GetNearestRoadway())?.Roadway;
                        if (i) {
                            for (const a of t.CircleIds) {
                                var r = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(a)?.WaySplines;
                                if (r && r.includes(i.Id)) return ModelManager_1.ModelManager.AutoPilotModel?.RefreshCirclePath(a, !0), void this.CIf(2)
                            }
                            this.itg(i.Id, t.CircleIds, e.ActorLocationProxy) || this.rtg(t.CircleIds, e.ActorLocationProxy) ? this.CIf(2) : this.CIf(0, 0)
                        } else this.CIf(0, 0)
                    } else this.CIf(0, 2)
                } else this.CIf(0, 0)
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "当前没有环路数据"), this.CIf(0, 0)
        }
    }
    static itg(t, e, o) {
        var i = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem(),
            t = i.GetIntersectionId(t);
        if (t) {
            var r = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinInt)),
                a = (i.GetRoadwaysAtSameIntersection(t, r), (0, puerts_1.$unref)(r)),
                l = a.Num();
            for (let t = 0; t < l; t++) {
                var n = i.GetRoadWay(a.Get(t));
                if (n)
                    for (const s of e) {
                        var _ = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(s)?.WaySplines;
                        if (_ && (_.includes(n.Id) && AutoPilotUtil_1.AutoPilotUtil.IsNearRoadWay(n, o))) return ModelManager_1.ModelManager.AutoPilotModel?.RefreshCirclePath(s, !0), !0
                    }
            }
        }
        return !1
    }
    static rtg(t, e) {
        for (const i of t) {
            var o = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(i)?.WaySplines;
            if (o && this.SIf(e, o)) return ModelManager_1.ModelManager.AutoPilotModel?.RefreshCirclePath(i, !1), !0
        }
        return !1
    }
    static SIf(t, e) {
        var o = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem().GetRoadWay(e[0]);
        if (o) {
            o = o?.RoadSpline?.D_GetLocationAtSplinePoint(1, 1);
            if (o) {
                MathUtils_1.MathUtils.CommonTempVector.DeepCopy(o);
                var i = ControllerHolder_1.ControllerHolder.TransportController.FindPath(t, MathUtils_1.MathUtils.CommonTempVector, !0, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode);
                if (i) {
                    var r = i.Roadways.Num();
                    for (let t = 0; t < r; t++) {
                        var a = i.Roadways.Get(t);
                        if (ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AutoPilot", 87, "检查路径是否包含环路", ["RoadWayId", a.Id]), e.includes(a.Id)) return ModelManager_1.ModelManager.AutoPilotModel.EnterCircleRoadId = a.Id, !0
                    }
                }
            }
        }
        return !1
    }
    static CIf(t, e) {
        var o = ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot();
        o?.Value === t && o?.DisableReason === e || (ModelManager_1.ModelManager.AutoPilotModel?.SetEnableAutoPilot(t, e), this.l$f(), 1 === t && ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoPilot_RoutePointTips"))
    }
    static l$f() {
        this.r6d(!1), 1 === (ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot())?.Value && this.r6d(!0)
    }
    static r6d(t) {
        var e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity;
        let o = void 0,
            i = 6001;
        var r = ModelManager_1.ModelManager.AutoPilotModel?.IsOnMotor;
        o = r ? (e?.GetComponent(242))?.VehicleEntity?.GetComponent(57) : (i = 6006, e?.GetComponent(56)), t ? o?.ShowHighlightExploreSkill(i, ModelManager_1.ModelManager.AutoPilotModel?.GetSkillHighLightTime() ?? -1, !0, AutoPilotDefine_1.HIGHLIGHT_TAG_NAME) : o?.GetHighlightExploreToolId() === i && o?.HideHighlightExploreSkill()
    }
    static _7f() {
        var t, e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
        e && (this._zf.Start(), t = ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId, e = this.CheckIsInAutoPilotArea(e.ActorLocationProxy, t), ModelManager_1.ModelManager.AutoPilotModel.IsPlayerInAutoPilotArea = e, this._zf.Stop())
    }
    static CheckIsInAutoPilotArea(t, e) {
        return this.AreaCheck.BinTest(t, e)
    }
    static s8m(t) {
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && ModelManager_1.ModelManager.AutoPilotModel?.AddAutoPilotTime(t)
    }
    static SummonMotorAndEnterAutoPilot() {
        ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !0
    }
    static async hzf() {
        await ((ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity)?.GetComponent(41))?.BeginSkillAsync(AutoPilotDefine_1.SUMMONMOTOR_SKILLID) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "释放召唤摩托技能失败"), ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !1)
    }
    static iWf() {
        ModelManager_1.ModelManager.AutoPilotModel?.IsOnMotor !== this._$f && (ModelManager_1.ModelManager.AutoPilotModel.IsOnMotor = this._$f, ModelManager_1.ModelManager.AutoPilotModel.IsOnMotor ? ModelManager_1.ModelManager.AutoPilotModel?.IsSummonWaitingEnterVehicle && (this.EnterAutoPilot(), ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !1) : ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && this.ExitAutoPilot("OnLeaveVehicle"), this.l$f())
    }
    static rZf() {
        var t, e, o, i;
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && !ModelManager_1.ModelManager.AutoPilotModel?.GetIsOnNearestRoadway() && (t = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp) && (e = ModelManager_1.ModelManager.AutoPilotModel?.SplineMoveComp) && e.CurrentSplineMoveParams && (t.ActorLocationProxy.Subtraction(e.SplineLocation, this.Aae), e.SplineDirection.Multiply(this.Aae.DotProduct(e.SplineDirection), this.DZf), this.Aae.Subtraction(this.DZf, this.UZf), t = this.UZf.SizeSquared(), e = Math.abs(this.Aae.Z), o = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotExitHorizontalDistThreshold, i = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotExitVerticalDistThreshold, o < t || i < e) && this.ExitAutoPilot("UnValidDistance")
    }
    static get AutoPilotViewInstance() {
        return this.t8m
    }
}
exports.AutoPilotController = AutoPilotController, (_a = AutoPilotController).t8m = void 0, AutoPilotController.AreaCheck = new AutoPilotAreaCheck_1.AutoPilotAreaCheck, AutoPilotController._$f = !1, AutoPilotController.wXf = Stats_1.Stat.Create("GetAutoPilotRoute"), AutoPilotController.AXf = Stats_1.Stat.Create("SetNearestRoadway"), AutoPilotController.PXf = Stats_1.Stat.Create("OpenAutoPilotView"), AutoPilotController._zf = Stats_1.Stat.Create("CheckIsInAutoPilotArea"), AutoPilotController.Aae = Vector_1.Vector.Create(), AutoPilotController.UZf = Vector_1.Vector.Create(), AutoPilotController.DZf = Vector_1.Vector.Create(), AutoPilotController.nye = () => {
    _a.ResumeTick()
}, AutoPilotController.SYi = () => {
    _a.PauseTick()
}, AutoPilotController.bpr = () => {
    _a.ExitAutoPilot("OnTeleportStart"), _a.PauseTick()
}, AutoPilotController.AEa = () => {
    _a.ResumeTick()
}, AutoPilotController.cIf = t => {
    t && (_a.Skf(), (t = (ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult())?.GenerateAutopilotRoute()) ? _a._mf(t) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "进入真正环线巡航，合成样条数据为空"))
}, AutoPilotController.skf = () => {
    ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle && _a.hzf()
}, AutoPilotController.M6l = t => {
    t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (_a._$f = !0)
}, AutoPilotController.E6l = t => {
    t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (_a._$f = !1)
}, AutoPilotController.IIf = () => {
    ModelManager_1.ModelManager.AutoPilotModel?.UpdateCirclePathData()
};
//# sourceMappingURL=AutoPilotController.js.map