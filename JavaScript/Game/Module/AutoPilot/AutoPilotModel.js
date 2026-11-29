"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AutoPilotModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
AutoPilotCirclesById_1 = require("../../../Core/Define/ConfigQuery/AutoPilotCirclesById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController");
TransportNetworkController_1 = require("../Transport/TransportNetworkController");
AutoPilotCirclePathResult_1 = require("./AutoPilotCirclePathResult");
AutoPilotDefine_1 = require("./AutoPilotDefine");
AutoPilotFindPathResult_1 = require("./AutoPilotFindPathResult");
AutoPilotUtil_1 = require("./AutoPilotUtil");
class AutoPilotModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.A8m = !1;
        this.D8m = !1;
        this.U8m = void 0;
        this.x8m = void 0;
        this.Xgf = void 0;
        this.k8m = 0;
        this.q8m = 0;
        this.O8m = -1;
        this.G8m = 0;
        this.F8m = 0;
        this.N8m = 0;
        this.V8m = 0;
        this.j8m = 0;
        this.Ygf = void 0;
        this.zgf = !1;
        this.IsDebugMode = !1;
        this.IsSkipConfirmBoxShow = !0;
        this.MapIdToCirclePathMap = new Map;
        this.EnterCircleRoadId = 0;
        this.n8m = {
            Value: 0
        };
        this.RideShareBtnProgress = 0;
        this.HideQuickTransferConfirmBox = !1;
        this.IsAllowExitByMove = !1;
        this.DebugRoadWayIds = [];
        this.DebugCircleId = 0;
        this.SplineMoveComp = void 0;
        this.IsSummonWaitingEnterVehicle = !1;
        this.ZZf = 0;
        this.VehicleEntity = void 0;
        this.ExitMovieModeWithRideShareQuitPromise = void 0;
        this.EnterRideSharePromise = void 0;
        this.HighLightSampleDist = 0;
        this.AutoPilotRoadWayWidthOffset = 0;
        this.AutoPilotExitHorizontalDistThreshold = 0;
        this.AutoPilotExitVerticalDistThreshold = 0;
        this.MovieModeCameraRowNameArray = [];
        this.AutoPilotStuckSpeedThreshold = 0;
        this.AutoPilotStuckTimeThreshold = 0;
        this.AutoPilotStuckStepDistance = 0;
        this.RefreshFindPath = () =>
        {
            if (this.ActorComp)
            {
                let t = !1;
                var e, i;
                this.x8m || (this.x8m = new AutoPilotFindPathResult_1.AutoPilotFindPathResult; t = !0);
                this.A8m ? this.x8m.RefreshDataInAutoPilot() : (t || this.x8m.IsNeedRefreshByFindPath(this.ActorComp.ActorLocationProxy)) && (this.CheckPlayerToTargetDistanceValid(this.Ygf.TargetPos) ? (e = this.Ygf.TargetPos, (i = TransportNetworkController_1.TransportNetworkController.FindPath(this.ActorComp.ActorLocationProxy, e, !0, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode)) ? this.x8m.RefreshData(this.Ygf.MapId; this.ActorComp.ActorLocationProxy, e, i) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 88, "TransportNetworkController.FindPath return null")) : (this.SetTrackingMarkItem(void 0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoPilot_OverCloseTips_2")))
            }
        };
        this.Hqg = 0;
        this.n21 = t =>
        {
            !this.U8m || ModelManager_1.ModelManager.TrackModel?.IsTracking(this.U8m.TrackSource; this.U8m.MarkId) || this.SetTrackingMarkItem(void 0)
        };
        this.s0f = (t, e) =>
        {
            (t ? this.EnterRideSharePromise : this.ExitMovieModeWithRideShareQuitPromise)?.SetResult(e)
        }
    }
    get ActorComp()
    {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(3)
    }
    OnInit()
    {
        return this.rRf();
        this.Ore(), !0
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UnTrackMark; this.n21), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse; this.s0f)
    }
    rRf()
    {
        this.k8m = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotPlayerToTargetDistanceThreshold") ?? 0, 2);
        this.q8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotSplineDistanceThreshold") ?? 0;
        this.O8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotSkillHighLightTime") ?? -1;
        this.G8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotEnterMovieModeTimeThreshold") ?? 0;
        this.F8m = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotEnterMovieModeDistanceThreshold") ?? 0, 2);
        this.N8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotCanSkipTimeThreshold") ?? 0;
        this.V8m = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotCanSkipDistanceThreshold") ?? 0, 2);
        this.IsAllowExitByMove = CommonParamById_1.configCommonParamById.GetBoolConfig("AutoPilotExitByMove") ?? !1;
        this.AutoPilotRoadWayWidthOffset = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotRoadWayWidthOffset") ?? 0;
        this.AutoPilotExitHorizontalDistThreshold = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotExitHorizontalDistanceThreshold") ?? 1800, 2);
        this.AutoPilotExitVerticalDistThreshold = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotExitVerticalDistanceThreshold") ?? 1200;
        this.HighLightSampleDist = AutoPilotDefine_1.HIGHLIGHTLINEDISTANCEINTERVAL;
        var t = CommonParamById_1.configCommonParamById.GetStringArrayConfig("AutoPilotMovieCameraRowName");
        if (t)
            for (const e of t) this.MovieModeCameraRowNameArray.push(e);
        t = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotStuckSpeedThreshold") ?? 0;
        this.AutoPilotStuckSpeedThreshold = t * t;
        this.AutoPilotStuckTimeThreshold = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotStuckTimeThreshold") ?? 0;
        this.AutoPilotStuckStepDistance = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotStuckStepDistance") ?? 0;
        this.UpdateCirclePathData()
    }
    UpdateCirclePathData()
    {
        this.MapIdToCirclePathMap.clear();
        this.MapIdToCirclePathMap.set(105,
        {
            RoadBuildIdArray: [0],
            CircleIds: [0]
        });
        var t, e, i;
        o = ConfigManager_1.ConfigManager.InfrastructureConfig?.GetAutoPilotCircle();
        if (o && !(o.length <= 0))
            for (const r of o) this.VDf(r.RoadBuildIdArray) && (t = r.MapId; e = r.AutoPilotCirclePathId; this.MapIdToCirclePathMap.has(t) ? (i = this.MapIdToCirclePathMap.get(t), r.RoadBuildIdArray.length > i.RoadBuildIdArray.length ? (i.RoadBuildIdArray = Array.from(r.RoadBuildIdArray); i.CircleIds.length = 0, i.CircleIds.push(e)) : r.RoadBuildIdArray.length === i.RoadBuildIdArray.length && i.CircleIds.push(e)) : this.MapIdToCirclePathMap.set(t,
            {
                RoadBuildIdArray: Array.from(r.RoadBuildIdArray),
                CircleIds: [e]
            }))
    }
    VDf(t)
    {
        for (const i of t)
        {
            var e = ModelManager_1.ModelManager.InfrastructureModel?.GetRoadDataByRoadId(i);
            if (!e || e.Status !== Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete) return !1
        }
        return !0
    }
    GetIsTracking(t)
    {
        return this.U8m?.MarkId === t
    }
    SetTrackingMarkItem(t)
    {
        var e;
        this.U8m?.MarkId !== t?.MarkId && (this.ClearTrackingData(); e = this.U8m; this.U8m = t; this.U8m && (this.SetTrackingData(
        {
            TargetPos: this.U8m.WorldPosition,
            MapId: this.U8m.MapId
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemAutoPilotTrackStateChange; this.U8m.MarkType; this.U8m.MarkId)), e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemAutoPilotTrackStateChange, e.MarkType, e.MarkId)
    }
    ClearData()
    {
        this.ClearTrackingData();
        this.ClearCirclePathResult()
    }
    ClearFindPathResult()
    {
        this.x8m?.Clear();
        this.x8m = void 0
    }
    ClearCirclePathResult()
    {
        this.Xgf = void 0
    }
    SetTrackingData(t)
    {
        this.Ygf = t;
        this.RefreshFindPath(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateAutoPilotLine), ControllerHolder_1.ControllerHolder.AutoPilotController.AddTick(this.RefreshFindPath)
    }
    ClearTrackingData()
    {
        ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("ClearTrackingData");
        this.Ygf = void 0;
        this.ClearFindPathResult(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateAutoPilotLine), ControllerHolder_1.ControllerHolder.AutoPilotController.RemoveTick(this.RefreshFindPath)
    }
    GetSplineDistanceThreshold()
    {
        return this.q8m
    }
    GetFindPathResult()
    {
        return this.x8m
    }
    GetCirclePathResult()
    {
        return this.Xgf
    }
    CheckPlayerToTargetDistanceValid(t)
    {
        return !!this.ActorComp && Vector_1.Vector.DistSquared2D(this.ActorComp.ActorLocationProxy, t) > this.k8m
    }
    RefreshCirclePath(t, e)
    {
        this.Xgf || (this.Xgf = new AutoPilotCirclePathResult_1.AutoPilotCirclePathResult(t, e));
        this.Xgf.RefreshPathToCircleData()
    }
    GetIsInAutoPilot()
    {
        return this.A8m
    }
    GetAutoPilotState()
    {
        return this.ZZf
    }
    SetAutoPilotState(t)
    {
        var e;
        t = 0 !== (this.ZZf = t);
        this.A8m !== t && (this.A8m = t; e = ((ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity)?.GetComponent(254))?.VehicleEntity?.GetComponent(229), t ? e?.HasTag(AutoPilotDefine_1.autoPilotTag) || e?.AddTag(AutoPilotDefine_1.autoPilotTag) : e?.HasTag(AutoPilotDefine_1.autoPilotTag) && e?.RemoveTag(AutoPilotDefine_1.autoPilotTag), AudioSystem_1.AudioSystem.PostEvent(t ? "play_ui_moto_autopilot_tips_enter" : "play_ui_moto_autopilot_tips_exit"), InputDistributeController_1.InputDistributeController.RefreshInputTag(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAutoPilotStateChange, t))
    }
    GetIsInMovieMode()
    {
        return this.D8m
    }
    SetIsInMovieMode(t)
    {
        this.D8m = t, InputDistributeController_1.InputDistributeController.RefreshInputTag(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorInMovieModeChange, t)
    }
    GetPlayerToTargetDistanceThreshold()
    {
        return this.k8m
    }
    GetEnterMovieModeTimeThreshold()
    {
        return this.G8m
    }
    GetEnterMovieModeDistanceThreshold()
    {
        return this.F8m
    }
    GetCanSkipTimeThreshold()
    {
        return this.N8m
    }
    GetCanSkipDistanceThreshold()
    {
        return this.V8m
    }
    GetSkillHighLightTime()
    {
        return this.O8m
    }
    GetAutoPilotTime()
    {
        return this.j8m
    }
    AddAutoPilotTime(t)
    {
        this.j8m += t
    }
    ResetAutoPilotTime()
    {
        this.j8m = 0
    }
    get AutoPilotAreaId()
    {
        return this.Hqg
    }
    set AutoPilotAreaId(t)
    {
        this.Hqg !== t && (this.Ygf && this.SetTrackingMarkItem(void 0); this.Hqg = t)
    }
    GetIsCanShowSkipBtn()
    {
        return this.zgf
    }
    SetIsCanShowSkipBtn(t)
    {
        this.zgf = t
    }
    GetEnableAutoPilot()
    {
        return this.n8m
    }
    SetEnableAutoPilot(t, e)
    {
        this.n8m?.Value === t && this.n8m?.DisableReason === e || (this.n8m.Value = t; this.n8m.DisableReason = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "设置可巡航的状态", ["value", t], ["reason", e]), ControllerHolder_1.ControllerHolder.AutoPilotController.RefreshHighLightExploreSkill(); 1 === t && ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoPilot_RoutePointTips"))
    }
    CheckCommonConditions()
    {
        var t;
        return this.A8m ? (this.SetEnableAutoPilot(0, 4), !1) : (t = this.ActorComp?.CreatureData.GetRoleId()) && !ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t)?.IsTrialRole() || (this.SetEnableAutoPilot(0, 3), !1)
    }
    CheckCircleAutoPilotConditions()
    {
        if (this.CheckCommonConditions())
        {
            var t = this.MapIdToCirclePathMap.get(ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId);
            if (t)
            {
                var e = this.VehicleEntity?.GetComponent(372);
                if (e?.GetIsOnNearestRoadway())
                {
                    var i = (e?.GetNearestRoadway())?.Roadway;
                    if (i)
                    {
                        for (const r of t.CircleIds)
                        {
                            var o = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(r)?.WaySplines;
                            if (o && o.includes(i.Id)) return this.RefreshCirclePath(r, !0), void this.SetEnableAutoPilot(2)
                        }
                        this.yAg(i.Id, t.CircleIds) || this.SAg(t.CircleIds) ? this.SetEnableAutoPilot(2) : this.SetEnableAutoPilot(0, 0)
                    }
                    else this.SetEnableAutoPilot(0, 0)
                }
                else this.SetEnableAutoPilot(0, 2)
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 88, "当前没有环路数据");
            this.SetEnableAutoPilot(0, 0)
        }
    }
    yAg(t, e)
    {
        var i = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem();
        t = i.GetIntersectionId(t);
        if (t)
        {
            var o = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinInt));
            r = (i.GetRoadwaysAtSameIntersection(t, o), (0, puerts_1.$unref)(o));
            s = r.Num();
            for (let t = 0; t < s; t++)
            {
                var h = i.GetRoadWay(r.Get(t));
                if (h)
                    for (const l of e)
                    {
                        var n = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(l)?.WaySplines;
                        if (n)
                        {
                            var a = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
                            if (n.includes(h.Id) && a && AutoPilotUtil_1.AutoPilotUtil.IsNearRoadWay(h, a.ActorLocationProxy)) return ModelManager_1.ModelManager.AutoPilotModel?.RefreshCirclePath(l, !0), !0
                        }
                    }
            }
        }
        return !1
    }
    SAg(t)
    {
        for (const o of t)
        {
            var e = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(o)?.WaySplines;
            if (e)
            {
                var i = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
                if (i && this.Zwf(i.ActorLocationProxy, e)) return ModelManager_1.ModelManager.AutoPilotModel?.RefreshCirclePath(o, !1), !0
            }
        }
        return !1
    }
    Zwf(t, e)
    {
        var i = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem().GetRoadWay(e[0]);
        if (i)
        {
            i = i?.RoadSpline?.D_GetLocationAtSplinePoint(1, 1);
            if (i)
            {
                MathUtils_1.MathUtils.CommonTempVector.DeepCopy(i);
                var o = ControllerHolder_1.ControllerHolder.TransportController.FindPath(t, MathUtils_1.MathUtils.CommonTempVector, !0, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode);
                if (o)
                {
                    var r = o.Roadways.Num();
                    for (let t = 0; t < r; t++)
                    {
                        var s = o.Roadways.Get(t);
                        if (ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AutoPilot", 88, "检查路径是否包含环路", ["RoadWayId", s.Id]), e.includes(s.Id)) return ModelManager_1.ModelManager.AutoPilotModel.EnterCircleRoadId = s.Id, !0
                    }
                }
            }
        }
        return !1
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UnTrackMark; this.n21), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse; this.s0f)
    }
    OnClear()
    {
        return this.ClearData();
        this.MapIdToCirclePathMap.clear();
        this.kre();
        this.EnterRideSharePromise = void 0;
        this.ExitMovieModeWithRideShareQuitPromise = void 0, !(this.MovieModeCameraRowNameArray.length = 0)
    }
}
exports.AutoPilotModel = AutoPilotModel;
//# sourceMappingURL=AutoPilotModel.js.map
