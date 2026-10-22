"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AutoPilotController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
GravityUtils_1 = require("../../Utils/GravityUtils");
AutoPilotAreaCheck_1 = require("./AutoPilotAreaCheck");
AutoPilotDefine_1 = require("./AutoPilotDefine");
AutoPilotMobileView_1 = require("./AutoPilotMobileView");
AutoPilotPcView_1 = require("./AutoPilotPcView");
AutoPilotSkillHighLightLogic_1 = require("./AutoPilotSkillHighLightLogic");
AutoPilotUtil_1 = require("./AutoPilotUtil");
BLOCK_DETECT_RADIUS = 15;
BLOCK_DETECT_HEIGHT = 100;
BLOCK_DETECT_DIS = 4e3;
BLOCK_DETECT_MAXTIMES = 10;
PROFILE_KEY = "AutoPilotController CheckIsPositionBlock";
class AutoPilotController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.sCe();
        this.PauseTick();
        this.AreaCheck.Init();
        this.NhC = new AutoPilotSkillHighLightLogic_1.AutoPilotSkillHighLightLogic, !0
    }
    static OnClear()
    {
        return this.aCe();
        this.AreaCheck.Clear();
        this.Ngf();
        this.tDg();
        this.NhC?.Dispose();
        this.NhC = void 0;
        this.vuC(!1), !0
    }
    static sCe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap; this.SYi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.AEa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCircleStateChange; this.jwf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureRoadDataUpdate; this.iRf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.JNf)
    }
    static aCe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap; this.SYi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.AEa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCircleStateChange; this.jwf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadDataUpdate; this.iRf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.JNf)
    }
    static async EnterAutoPilot()
    {
        if (ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航失败，已处于自动巡航中"), !1;
        this.Vgf();
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot();
        return 0 === t?.Value ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(AutoPilotDefine_1.failReasonTxt[t.DisableReason]), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航失败，当前状态不可自动巡航", ["reason", t.DisableReason]), !1) : (t = this.Hgf()) ? this.jgf(t, !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航失败，获取合成样条线为空"), !1)
    }
    static Vgf()
    {
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        t ? t.CheckFindPathAutoPilotConditions() : ModelManager_1.ModelManager.AutoPilotModel?.CheckCircleAutoPilotConditions()
    }
    static Hgf()
    {
        var t = ModelManager_1.ModelManager.AutoPilotModel;
        e = t?.GetFindPathResult();
        return e ? e.GenerateAutopilotRoute() : (t?.GetCirclePathResult())?.GenerateAutopilotRoute()
    }
    static async jgf(t, e)
    {
        var o = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity?.GetComponent(128);
        if (!o) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航失败,获取不到MotorcycleSplineMoveComponent"), !1;
        ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp = o;
        var i = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        i = (i ? (ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航", ["目标点位置", i.TargetPoint])) : (ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(2), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航", ["环线Id", ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult()?.CircleId])), await this.OpenAutoPilotView(), o.StartSplineMoveWithAutoPilotRoute(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "进入自动巡航成功", ["EnterLocation", ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy]), e && this.vuC(!0); this.AddTick(this.vvg); this.AddTick(this.u8m); this.zhv = 0, ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(1));
        return this.Jhv.DeepCopy(i.ActorLocationProxy);
        this.AddTick(this.Zhv), !0
    }
    static C3f(t)
    {
        ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp?.EndSplineMoveForAutoPilot(), t && this.vuC(!1)
    }
    static async ExitAutoPilot(t; e = !1)
    {
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "退出自动巡航", ["reason", t], ["ExitLocation", ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoPilot_QuitTips"); this.C3f(!0), ModelManager_1.ModelManager.AutoPilotModel?.ClearCirclePathResult(), ModelManager_1.ModelManager.AutoPilotModel?.ResetAutoPilotTime(), ModelManager_1.ModelManager.AutoPilotModel?.SetAutoPilotState(0); this.RemoveTick(this.vvg); this.RemoveTick(this.u8m); this.RemoveTick(this.Zhv); this.zhv = 0, e && ModelManager_1.ModelManager.AutoPilotModel?.SetTrackingMarkItem(void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "关闭自动巡航界面,开始退出电影模式"), await this.s8m?.ExitMovieMode(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "关闭自动巡航界面,退出电影模式完成"); this.Ngf(); this.RefreshHighLightExploreSkill())
    }
    static async OpenAutoPilotView()
    {
        var t, e;
        this.s8m || (ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(17, [4, 38, 41, 27]), (t = UiManager_1.UiManager.GetViewByName("BattleView")) ? (e = Info_1.Info.IsInTouch(); this.s8m = new(e ? AutoPilotMobileView_1.AutoPilotMobileView : AutoPilotPcView_1.AutoPilotPcView), await this.s8m.CreateThenShowByResourceIdAsync("UiView_MotorcycleAutoCruise"; t.GetRootItem()), t.AddChild(this.s8m), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "打开自动巡航界面完成")) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "BattleView is null"))
    }
    static Ngf()
    {
        this.s8m?.Destroy(() =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "关闭自动巡航界面完成");
            this.s8m || ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(17)
        });
        this.s8m = void 0
    }
    static SkipToTarget()
    {
        var t, e, o;
        i = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        i ? (t = i.GetLastRoadWay()) ? (o = t.RoadSpline) ? (e = AutoPilotUtil_1.AutoPilotUtil.GetDistanceAlongSplineAtWorldLocation(o, i.EndPoint); o = o.GetRotationAtDistanceAlongSpline(e, 1), ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
        {
            ClientReason: "AutoPilotController.SkipToTarget",
            TargetPosition: i.EndPoint.ToUeVector(),
            TargetRotation: o,
            TeleportMode: 0
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "最后一条公路的样条组件为空", ["Id", t.Id]) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "找不到寻路数据的最后一条公路") : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "找不到寻路数据")
    }
    static OnTick(t)
    {
        if (0 < this.PYi.size)
            for (const e of this.PYi) e(t)
    }
    static AddTick(t)
    {
        this.PYi.add(t)
    }
    static RemoveTick(t)
    {
        this.PYi.delete(t)
    }
    static RefreshHighLightExploreSkill()
    {
        this.r6d(!1);
        1 === (ModelManager_1.ModelManager.AutoPilotModel?.GetEnableAutoPilot())?.Value && this.r6d(!0)
    }
    static r6d(t)
    {
        var e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity;
        this.Prg ? t ? this.NhC?.ShowHighlightExploreSkill() : this.NhC?.HideHighlightExploreSkill() : (e = e?.GetComponent(62), t ? e?.ShowHighlightExploreSkill(6006, ModelManager_1.ModelManager.AutoPilotModel?.GetSkillHighLightTime() ?? -1, !0, AutoPilotDefine_1.HIGHLIGHT_TAG_NAME) : 6006 === e?.GetHighlightExploreToolId() && e?.HideHighlightExploreSkill())
    }
    static Gqg()
    {
        var t;
        e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
        e && (t = ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId; ModelManager_1.ModelManager.AutoPilotModel.AutoPilotAreaId = this.GetAutoPilotAreaId(e.ActorLocationProxy, t))
    }
    static GetAutoPilotAreaId(t, e)
    {
        return this.AreaCheck.BinTest(t, e)
    }
    static SummonMotorAndEnterAutoPilot()
    {
        ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !0
    }
    static async lgg()
    {
        await ((ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity)?.GetComponent(46))?.BeginSkillAsync(AutoPilotDefine_1.SUMMONMOTOR_SKILLID) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "释放召唤摩托技能失败"); ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !1)
    }
    static get AutoPilotViewInstance()
    {
        return this.s8m
    }
    static tDg()
    {
        TimerSystem_1.TimerSystem.Has(this.iDg) && (TimerSystem_1.TimerSystem.Remove(this.iDg); this.iDg = void 0)
    }
    static vuC(t)
    {
        var e = new Protocol_1.Aki.Protocol.PnC;
        e.g9n = t, Net_1.Net.Send(28534, e)
    }
    static async elv()
    {
        var t = ModelManager_1.ModelManager.AutoPilotModel;
        e = t.SplineMoveComp.CurrentSplineMoveParams.Spline;
        o = t.ActorComp;
        let i = 0;
        var o = AutoPilotUtil_1.AutoPilotUtil.GetDistanceAlongSplineAtWorldLocation(e, o.ActorLocationProxy);
        r = t.AutoPilotStuckStepDistance;
        let _ = o + r;
        a = void 0;
        l = void 0;
        n = !1;
        switch (t.GetAutoPilotState())
        {
            case 1:
                var s = t.GetFindPathResult();
                i = AutoPilotUtil_1.AutoPilotUtil.GetDistanceAlongSplineAtWorldLocation(e, s.EndPoint);
                for (let t = 0; t < BLOCK_DETECT_MAXTIMES; t++)
                {
                    if (_ > i) return Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "卡死恢复,超过切出点,退出巡航"), void this.ExitAutoPilot("StuckRecovery_OverExitPoint");
                    if (a = e.D_GetLocationAtDistanceAlongSpline(_, 1); l = e.D_GetLocationAtDistanceAlongSpline(Math.min(_ + BLOCK_DETECT_DIS, i), 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "卡死恢复,检测位置", ["尝试次数", t + 1]), !this.tlv(a, l))
                    {
                        n = !0;
                        break
                    }
                    _ += r
                }
                break;
            case 2:
                i = e.GetSplineLength();
                var M = t.GetCirclePathResult();
                for (let t = 0; t < BLOCK_DETECT_MAXTIMES; t++)
                {
                    if (M.GetIsInCircle()) _ %= i;
                    a = e.D_GetLocationAtDistanceAlongSpline(_, 1);
                    l = e.D_GetLocationAtDistanceAlongSpline((_ + BLOCK_DETECT_DIS) % i, 1);
                    else
                    {
                        if (_ > i)
                        {
                            a = M.EnterCirclePoint.ToUeVector();
                            n = !0;
                            break
                        }
                        _ = i;
                        a = e.D_GetLocationAtDistanceAlongSpline(_, 1);
                        l = e.D_GetLocationAtDistanceAlongSpline(Math.min(_ + BLOCK_DETECT_DIS, i), 1)
                    }
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "卡死恢复,检测位置", ["尝试次数", t + 1]), !this.tlv(a, l))
                    {
                        n = !0;
                        break
                    }
                    _ += r
                }
                break;
            default:
                return
        }
        n ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "卡死恢复,传送到前方位置"); o = e.GetRotationAtDistanceAlongSpline(_, 1); this.C3f(!1), await AutoPilotUtil_1.AutoPilotUtil.TeleportToTarget("AutoPilot_StuckRecovery", a, o), (o = this.Hgf()) ? this.jgf(o, !1) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "卡死恢复，获取样条数据为空")) : this.ExitAutoPilot("StuckRecovery_NoForwardPosition")
    }
    static tlv(t, e)
    {
        var o = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(257);
        i = o.MoveComp?.GravityDirect ?? Vector_1.Vector.DownVectorProxy;
        t = (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(t), GravityUtils_1.GravityUtils.AddZnInGravity(i, MathUtils_1.MathUtils.CommonTempVector, BLOCK_DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Ljo(), MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector2.FromUeVector(e), GravityUtils_1.GravityUtils.AddZnInGravity(i, MathUtils_1.MathUtils.CommonTempVector2, BLOCK_DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Ljo(), MathUtils_1.MathUtils.CommonTempVector2), o.VehicleOwner.CapsuleComponent);
        return TraceElementCommon_1.TraceElementCommon.ShapeTrace(t; this.mWi, PROFILE_KEY, PROFILE_KEY)
    }
    static Ljo()
    {
        var t;
        return !this.mWi?.IsValid() && (this.mWi = new UE.TraceSphereElement; this.mWi.bIgnoreSelf = !1; this.mWi.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround); t = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(1); this.mWi.WorldContextObject = t.Owner; this.mWi.Radius = BLOCK_DETECT_RADIUS; this.mWi.ActorsToIgnore.Empty(); t = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(279)?.Driver?.GetComponent(1)?.Owner) && this.mWi.ActorsToIgnore.Add(t);
        this.mWi
    }
}
exports.AutoPilotController = AutoPilotController, (_a = AutoPilotController).s8m = void 0;
AutoPilotController.AreaCheck = new AutoPilotAreaCheck_1.AutoPilotAreaCheck;
AutoPilotController.Aae = Vector_1.Vector.Create();
AutoPilotController.qSg = Vector_1.Vector.Create();
AutoPilotController.kSg = Vector_1.Vector.Create();
AutoPilotController.PYi = new Set;
AutoPilotController.iDg = void 0;
AutoPilotController.Prg = !1;
AutoPilotController.NhC = void 0;
AutoPilotController.zhv = 0;
AutoPilotController.Jhv = Vector_1.Vector.Create();
AutoPilotController.ilv = !1;
AutoPilotController.mWi = void 0;
AutoPilotController.nye = () =>
{
    _a.ResumeTick(), _a.Gqg()
};
AutoPilotController.SYi = () =>
{
    _a.PauseTick()
};
AutoPilotController.bpr = () =>
{
    "AutoPilot_StuckRecovery" !== ModelManager_1.ModelManager.TeleportModel.TeleportContext?.ClientReason && (_a.ExitAutoPilot("OnTeleportStart"), _a.PauseTick())
};
AutoPilotController.AEa = () =>
{
    _a.ResumeTick(), _a.Gqg()
};
AutoPilotController.jwf = t =>
{
    t && (_a.C3f(!1), (t = (ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult())?.GenerateAutopilotRoute()) ? _a.jgf(t, !1) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "进入真正环线巡航，合成样条数据为空"))
};
AutoPilotController.u8m = t =>
{
    t && ModelManager_1.ModelManager.AutoPilotModel?.AddAutoPilotTime(t)
};
AutoPilotController.JNf = () =>
{
    ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle && _a.lgg()
};
AutoPilotController.M6l = t =>
{
    t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (_a.iDg ? _a.tDg() : (_a.Prg = !0; ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity = t.VehicleEntity, ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle && (_a.EnterAutoPilot(); ModelManager_1.ModelManager.AutoPilotModel.IsSummonWaitingEnterVehicle = !1), _a.RefreshHighLightExploreSkill()))
};
AutoPilotController.E6l = t =>
{
    t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (_a.tDg(); _a.iDg = TimerSystem_1.TimerSystem.Next(() =>
    {
        _a.iDg = void 0;
        _a.Prg = !1, _a.ExitAutoPilot("OnLeaveVehicle"), _a.RefreshHighLightExploreSkill()
    }))
};
AutoPilotController.vvg = () =>
{
    var t, e, o, i;
    ModelManager_1.ModelManager.AutoPilotModel.GetIsInAutoPilot() && !(ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity?.GetComponent(370))?.GetIsOnNearestRoadway() && (t = ModelManager_1.ModelManager.AutoPilotModel.ActorComp) && (e = ModelManager_1.ModelManager.AutoPilotModel.SplineMoveComp) && e.CurrentSplineMoveParams && (t.ActorLocationProxy.Subtraction(e.SplineLocation, _a.Aae), e.SplineDirection.Multiply(_a.Aae.DotProduct(e.SplineDirection), _a.kSg), _a.Aae.Subtraction(_a.kSg, _a.qSg); t = _a.qSg.SizeSquared(); e = Math.abs(_a.Aae.Z); o = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotExitHorizontalDistThreshold; i = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotExitVerticalDistThreshold, o < t || i < e) && _a.ExitAutoPilot("UnValidDistance")
};
AutoPilotController.iRf = () =>
{
    ModelManager_1.ModelManager.AutoPilotModel?.UpdateCirclePathData()
};
AutoPilotController.Zhv = t =>
{
    if (!_a.ilv)
        if (200 < t)
        {
            const i = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(1);
            void _a.Jhv.DeepCopy(i.ActorLocationProxy)
        }
    else
    {
        const i = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(1);
        var e = i.ActorLocationProxy;
        o = Vector_1.Vector.DistSquared(e, _a.Jhv);
        e = (_a.Jhv.DeepCopy(e), t * CommonDefine_1.SECOND_PER_MILLIONSECOND);
        ModelManager_1.ModelManager.AutoPilotModel.AutoPilotStuckSpeedThreshold * e * e <= o ? _a.zhv = Math.max(0, _a.zhv - t) : (_a.zhv += t; e = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotStuckTimeThreshold, _a.zhv < e || (_a.zhv = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "自动巡航卡住检测触发恢复"); _a.ilv = !0, _a.elv().finally(() =>
        {
            _a.ilv = !1
        })))
    }
};
//# sourceMappingURL=AutoPilotController.js.map
