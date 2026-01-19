"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    TransportDefine_1 = require("../Transport/TransportDefine"),
    TransportNetworkController_1 = require("../Transport/TransportNetworkController"),
    AutoPilotCirclePathResult_1 = require("./AutoPilotCirclePathResult"),
    AutoPilotDefine_1 = require("./AutoPilotDefine"),
    AutoPilotFindPathResult_1 = require("./AutoPilotFindPathResult");
class AutoPilotModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.b8m = !1, this.R8m = !1, this.w8m = void 0, this.L8m = void 0, this.fmf = void 0, this.A8m = 0, this.D8m = 0, this.U8m = -1, this.x8m = 0, this.B8m = 0, this.k8m = 0, this.q8m = 0, this.O8m = 0, this.gmf = void 0, this.Cmf = !1, this.IsDebugMode = !1, this.IsSkipConfirmBoxShow = !0, this.MapIdToCirclePathMap = new Map, this.AutoPilotMovieCameraRowName = "", this.AutoPilotMovieCameraInitialIndex = 0, this.EnterCircleRoadId = 0, this.e8m = {
            Value: 0
        }, this.yIf = {
            NearestPos: Vector_1.Vector.Create()
        }, this.RideShareBtnProgress = 0, this.HideQuickTransferConfirmBox = !1, this.IsAllowExitByMove = !1, this.DebugRoadWayIds = [], this.DebugCircleId = 0, this.IsOnMotor = !1, this.LastActorLocation = Vector_1.Vector.Create(), this.SplineMoveComp = void 0, this.IsSummonWaitingEnterVehicle = !1, this.U9f = 0, this.VehicleEntity = void 0, this.ExitMovieModeWithRideShareQuitPromise = void 0, this.EnterRideSharePromise = void 0, this.HighLightSampleDist = 0, this.AutoPilotRoadWayWidthOffset = 0, this.AutoPilotExitHorizontalDistThreshold = 0, this.AutoPilotExitVerticalDistThreshold = 0, this.yeg = !1, this.N8m = !1, this.n21 = t => {
            !this.w8m || ModelManager_1.ModelManager.TrackModel?.IsTracking(this.w8m.TrackSource, this.w8m.MarkId) || this.SetTrackingMarkItem(void 0)
        }, this.bmf = (t, e) => {
            (t ? this.EnterRideSharePromise : this.ExitMovieModeWithRideShareQuitPromise)?.SetResult(e)
        }
    }
    get ActorComp() {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(3)
    }
    OnInit() {
        return this.TIf(), this.Ore(), !0
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UnTrackMark, this.n21), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse, this.bmf)
    }
    TIf() {
        this.A8m = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotPlayerToTargetDistanceThreshold") ?? 0, 2), this.D8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotSplineDistanceThreshold") ?? 0, this.U8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotSkillHighLightTime") ?? -1, this.x8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotEnterMovieModeTimeThreshold") ?? 0, this.B8m = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotEnterMovieModeDistanceThreshold") ?? 0, 2), this.k8m = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotCanSkipTimeThreshold") ?? 0, this.q8m = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotCanSkipDistanceThreshold") ?? 0, 2), this.AutoPilotMovieCameraRowName = CommonParamById_1.configCommonParamById.GetStringConfig("AutoPilotMovieCameraRowName") ?? "3.0大世界电影镜头", this.AutoPilotMovieCameraInitialIndex = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotMovieCameraInitialIndex") ?? 0, this.IsAllowExitByMove = CommonParamById_1.configCommonParamById.GetBoolConfig("AutoPilotExitByMove") ?? !1, this.AutoPilotRoadWayWidthOffset = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotRoadWayWidthOffset") ?? 0, this.AutoPilotExitHorizontalDistThreshold = Math.pow(CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotExitHorizontalDistanceThreshold") ?? 1800, 2), this.AutoPilotExitVerticalDistThreshold = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotExitVerticalDistanceThreshold") ?? 1200, this.HighLightSampleDist = AutoPilotDefine_1.HIGHLIGHTLINEDISTANCEINTERVAL, this.UpdateCirclePathData()
    }
    UpdateCirclePathData() {
        this.MapIdToCirclePathMap.clear(), this.MapIdToCirclePathMap.set(105, {
            RoadBuildIdArray: [0],
            CircleIds: [0]
        });
        var t, e, i, o = ConfigManager_1.ConfigManager.InfrastructureConfig?.GetAutoPilotCircle();
        if (o && !(o.length <= 0))
            for (const r of o) this.gwf(r.RoadBuildIdArray) && (t = r.MapId, e = r.AutoPilotCirclePathId, this.MapIdToCirclePathMap.has(t) ? (i = this.MapIdToCirclePathMap.get(t), r.RoadBuildIdArray.length > i.RoadBuildIdArray.length ? (i.RoadBuildIdArray = Array.from(r.RoadBuildIdArray), i.CircleIds.length = 0, i.CircleIds.push(e)) : r.RoadBuildIdArray.length === i.RoadBuildIdArray.length && i.CircleIds.push(e)) : this.MapIdToCirclePathMap.set(t, {
                RoadBuildIdArray: Array.from(r.RoadBuildIdArray),
                CircleIds: [e]
            }))
    }
    gwf(t) {
        for (const i of t) {
            var e = ModelManager_1.ModelManager.InfrastructureModel?.GetRoadDataByRoadId(i);
            if (!e || e.Status !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete) return !1
        }
        return !0
    }
    GetIsTracking(t) {
        return this.w8m?.MarkId === t
    }
    SetTrackingMarkItem(t) {
        var e;
        this.w8m?.MarkId !== t?.MarkId && (this.ClearTrackingData(), e = this.w8m, this.w8m = t, this.w8m && (this.SetTrackingData({
            TargetPos: this.w8m.WorldPosition,
            MapId: this.w8m.MapId
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemAutoPilotTrackStateChange, this.w8m.MarkType, this.w8m.MarkId)), e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemAutoPilotTrackStateChange, e.MarkType, e.MarkId)
    }
    ClearData() {
        this.ClearTrackingData(), this.ClearCirclePathResult()
    }
    ClearFindPathResult() {
        this.L8m = void 0
    }
    ClearCirclePathResult() {
        this.fmf = void 0
    }
    SetTrackingData(t) {
        this.gmf = t, this.RefreshFindPath(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateAutoPilotLine)
    }
    ClearTrackingData() {
        ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("ClearTrackingData"), this.gmf = void 0, this.ClearFindPathResult(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateAutoPilotLine)
    }
    GetSplineDistanceThreshold() {
        return this.D8m
    }
    GetFindPathResult() {
        return this.L8m
    }
    GetCirclePathResult() {
        return this.fmf
    }
    RefreshFindPath() {
        if (this.gmf && this.ActorComp) {
            let t = !1;
            if (this.L8m || (this.L8m = new AutoPilotFindPathResult_1.AutoPilotFindPathResult, t = !0), this.b8m) this.L8m.RefreshDataInAutoPilot();
            else if (t || this.L8m.IsNeedRefreshByFindPath(this.ActorComp.ActorLocationProxy)) {
                var e = this.gmf.TargetPos;
                let t = void 0;
                Vector_1.Vector.DistSquared2D(this.ActorComp.ActorLocationProxy, e) > this.A8m && !(t = TransportNetworkController_1.TransportNetworkController.FindPath(this.ActorComp.ActorLocationProxy, e, !0, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode)) ? Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "TransportNetworkController.FindPath return null") : this.L8m.RefreshData(this.gmf.MapId, this.ActorComp.ActorLocationProxy, e, t)
            }
        }
    }
    RefreshCirclePath(t, e) {
        this.fmf || (this.fmf = new AutoPilotCirclePathResult_1.AutoPilotCirclePathResult(t, e)), this.fmf.RefreshPathToCircleData()
    }
    GetIsInAutoPilot() {
        return this.b8m
    }
    GetAutoPilotState() {
        return this.U9f
    }
    SetAutoPilotState(t) {
        var e, t = 0 !== (this.U9f = t);
        this.b8m !== t && (this.b8m = t, e = ((ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.Entity)?.GetComponent(242))?.VehicleEntity?.GetComponent(215), t ? e?.HasTag(AutoPilotDefine_1.autoPilotTag) || e?.AddTag(AutoPilotDefine_1.autoPilotTag) : e?.HasTag(AutoPilotDefine_1.autoPilotTag) && e?.RemoveTag(AutoPilotDefine_1.autoPilotTag), AudioSystem_1.AudioSystem.PostEvent(t ? "play_ui_moto_autopilot_tips_enter" : "play_ui_moto_autopilot_tips_exit"), InputDistributeController_1.InputDistributeController.RefreshInputTag(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAutoPilotStateChange, t))
    }
    GetIsInMovieMode() {
        return this.R8m
    }
    SetIsInMovieMode(t) {
        this.R8m = t, InputDistributeController_1.InputDistributeController.RefreshInputTag(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorInMovieModeChange, t)
    }
    GetPlayerToTargetDistanceThreshold() {
        return this.A8m
    }
    GetEnterMovieModeTimeThreshold() {
        return this.x8m
    }
    GetEnterMovieModeDistanceThreshold() {
        return this.B8m
    }
    GetCanSkipTimeThreshold() {
        return this.k8m
    }
    GetCanSkipDistanceThreshold() {
        return this.q8m
    }
    GetSkillHighLightTime() {
        return this.U8m
    }
    GetAutoPilotTime() {
        return this.O8m
    }
    AddAutoPilotTime(t) {
        this.O8m += t
    }
    ResetAutoPilotTime() {
        this.O8m = 0
    }
    get IsPlayerInAutoPilotArea() {
        return 105 === ModelManager_1.ModelManager.MapModel?.CurrentWorldMapConfigId || this.N8m
    }
    set IsPlayerInAutoPilotArea(t) {
        this.N8m !== t && (!t && this.gmf && this.SetTrackingMarkItem(void 0), this.N8m = t)
    }
    GetIsCanShowSkipBtn() {
        return this.Cmf
    }
    SetIsCanShowSkipBtn(t) {
        this.Cmf = t
    }
    GetEnableAutoPilot() {
        return this.e8m
    }
    SetEnableAutoPilot(t, e) {
        this.e8m.Value = t, this.e8m.DisableReason = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "设置可巡航的状态", ["value", t], ["reason", e])
    }
    GetNearestRoadway() {
        return this.yIf
    }
    SetNearestRoadway(t, e) {
        if (this.yIf.NearestPos.DeepCopy(t), this.yIf.Roadway = e, this.RefreshIsOnNearestRoadway(), e) {
            t = (0, TransportDefine_1.getRoadwayAutopilotSprintConfig)(e);
            if ((1 === t || 2 === t) && this.yeg) return void this.m7f(!0)
        }
        this.m7f(!1)
    }
    m7f(t) {
        var e;
        this.ActorComp && "Motorcycle" === (e = this.ActorComp.Entity.GetComponent(242))?.VehicleType && (e = e?.VehicleEntity?.GetComponent(254)) && (t ? e.HasTag(AutoPilotDefine_1.motorUnlimitedNitroTag) || e.AddTag(AutoPilotDefine_1.motorUnlimitedNitroTag) : e.HasTag(AutoPilotDefine_1.motorUnlimitedNitroTag) && e.RemoveTag(AutoPilotDefine_1.motorUnlimitedNitroTag))
    }
    RefreshIsOnNearestRoadway() {
        var t, e;
        this.ActorComp && (e = this.yIf.Roadway) ? (t = Vector_1.Vector.DistSquared(this.yIf.NearestPos, this.ActorComp.ActorLocationProxy), e = e.Width / 2 + this.AutoPilotRoadWayWidthOffset, e = Math.pow(e, 2), this.yeg = !(e < t)) : this.yeg = !1
    }
    GetIsOnNearestRoadway() {
        return this.yeg
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UnTrackMark, this.n21), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse, this.bmf)
    }
    OnClear() {
        return this.ClearData(), this.MapIdToCirclePathMap.clear(), this.kre(), this.EnterRideSharePromise = void 0, !(this.ExitMovieModeWithRideShareQuitPromise = void 0)
    }
}
exports.AutoPilotModel = AutoPilotModel;
//# sourceMappingURL=AutoPilotModel.js.map