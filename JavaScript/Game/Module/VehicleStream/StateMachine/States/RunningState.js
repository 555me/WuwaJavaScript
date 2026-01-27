"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RunningState = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    Global_1 = require("../../../../Global"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    VehicleStreamDefine_1 = require("../../VehicleStreamDefine"),
    VehicleStateBase_1 = require("./VehicleStateBase");
class RunningState extends VehicleStateBase_1.VehicleStateBase {
    constructor() {
        super(...arguments), this.Xpf = 0, this.Ypf = new VehicleStreamDefine_1.MoveCheckInfo, this.g7m = Vector_1.Vector.Create(), this.C7m = Vector_1.Vector.Create(), this.Knr = Vector_1.Vector.Create(), this.cce = Rotator_1.Rotator.Create(), this.p7m = Vector_1.Vector.Create(), this.I1e = Vector_1.Vector.Create(), this.Lxf = {
            Distance: 0,
            Roadway: void 0
        }, this.sAf = 0, this.aAf = 0, this.hAf = !1
    }
    OnCreate() {}
    OnEnter(e) {
        this.BlackBoard.CurrentAcceleratedSpeed = this.BlackBoard.AcceleratedSpeedConfig, this.Xpf = 1, this.BlackBoard.EngineAudio && !this.sAf && (this.sAf = this.BlackBoard.OpenAudio(this.BlackBoard.EngineAudio, !0))
    }
    OnExit(e) {
        this.Xpf = 0, this.BlackBoard.StopAudio(this.aAf), this.aAf = 0
    }
    OnDestroy() {
        this.BlackBoard.StopAudio(this.sAf), this.sAf = 0
    }
    OnEnterPlayerRange() {
        this.BlackBoard.EngineAudio && !this.sAf && (this.sAf = this.BlackBoard.OpenAudio(this.BlackBoard.EngineAudio, !0))
    }
    OnLeavePlayerRange() {
        this.BlackBoard.StopAudio(this.sAf), this.sAf = 0
    }
    OnUpdate(e) {
        this.v7m(e) && this.zpf(), this.RUm();
        e = this.CheckGetNextState();
        e && this.BlackBoard.SwitchState(e, this.Ypf.BeforeMoveCheckResult)
    }
    CheckGetNextState() {
        return this.BlackBoard.CheckArrivedDestination() ? 4 : this.BlackBoard.CurrentSpeed <= 0 ? 3 : 0
    }
    v7m(e) {
        return this.BFm(), this.dKm(e), 0 !== this.BlackBoard.CurrentSpeed && (e = this.mKm(e), this.Jpf(), ModelManager_1.ModelManager.VehicleStreamModel.EnableDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "RunningState.实时信息", ["CreatureDataId", this.BlackBoard.CreatureDataId], ["CurrentRootDistance", this.BlackBoard.CurrentRootDistance], ["CurrentMeshCenterDistance", this.BlackBoard.CurrentMeshCenterDistance], ["currentSpeed", this.BlackBoard.CurrentSpeed], ["CurrentAcceleratedSpeed", this.BlackBoard.CurrentAcceleratedSpeed]), e)
    }
    BFm() {
        return !(10 < this.BlackBoard.CurrentSplineLength - this.BlackBoard.CurrentRootDistance || (this.EnterNextRoadway(), 0))
    }
    dKm(e) {
        e = MathCommon_1.MathCommon.Clamp(this.BlackBoard.CurrentSpeed + this.BlackBoard.CurrentAcceleratedSpeed * e * TimeUtil_1.TimeUtil.Millisecond, 0, this.BlackBoard.NormalSpeed);
        this.BlackBoard.CurrentSpeed = e
    }
    mKm(e) {
        var t = this.Ypf.BeforeMoveCheckResult,
            e = (this.Ypf.Reset(), e * TimeUtil_1.TimeUtil.Millisecond * this.BlackBoard.CurrentSpeed * VehicleStreamDefine_1.METER_TO_CENTIMETER),
            i = this.BlackBoard.CurrentRootDistance,
            s = this.Zpf(i, e);
        if (this.wxf(t, s), this.BlackBoard.WaitingModelBuffer && (this.Xpf = 0), 0 === this.Xpf) return !1;
        t = Math.min(i + e, this.BlackBoard.CurrentSplineLength);
        this.Ypf.AfterMoveCheckResult = this.tvf(i, t);
        let h = t;
        return "None" !== this.Ypf.AfterMoveCheckResult && (h = this.Ypf.AfterMoveCheckInfo.AfterAdjustDistance, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "AdjustDistance", ["checkResultType", this.Ypf.AfterMoveCheckResult], ["CreatureDataId", this.BlackBoard.CreatureDataId], ["CurrentRootDistance", this.BlackBoard.CurrentRootDistance], ["CurrentMeshCenterDistance", this.BlackBoard.CurrentMeshCenterDistance], ["AfterAdjustDistance", this.Ypf.AfterMoveCheckInfo.AfterAdjustDistance]), this.BlackBoard.CurrentRootDistance = Math.min(h, this.BlackBoard.CurrentSplineLength), i !== this.BlackBoard.CurrentRootDistance
    }
    Zpf(e, t) {
        e = this.CheckObstruction(e, "VehicleStream.Running", t);
        return "None" !== e ? e : this.ivf() ? "Intersection" : "None"
    }
    ivf() {
        var e = this.BlackBoard.NextRoadway;
        if (e && e instanceof UE.KuroRoadwayIntersection) {
            e = ModelManager_1.ModelManager.VehicleStreamModel.CheckIntersectionRoadwayOccupied(e.Id);
            if (e)
                if ((this.BlackBoard.CurrentSplineLength - this.BlackBoard.CurrentRootHeadDistance) * VehicleStreamDefine_1.CENTIMETER_TO_METER <= VehicleStreamDefine_1.INTERSECTION_CEHCKDISTANCE) return !0
        }
        return !1
    }
    wxf(e, t) {
        switch (this.Ypf.BeforeMoveCheckResult = t) {
            case "None":
                this.Xpf = 1, this.BlackBoard.CurrentAcceleratedSpeed = this.BlackBoard.AcceleratedSpeedConfig, this.aAf && this.hAf && this.BlackBoard.StopAudio(this.aAf), this.aAf = 0, this.BlackBoard.BlockTarget = void 0;
                break;
            case "TraceBlock":
            case "SameRoadwayVehicleBlock":
            case "NextRoadwayVehicleBlock": {
                let e = 0;
                if ("TraceBlock" === t) {
                    if (this.YLe(this.ObstructionCheckInfo.HitEntityCreatureDataId) && this.dGf()) {
                        this.Xpf = 0;
                        break
                    }
                    e = VehicleStreamDefine_1.DISTANCE_BETWEEN_PLAYER, this.BlackBoard.BlockTarget = this.ObstructionCheckInfo.HitEntityType
                } else "SameRoadwayVehicleBlock" === t ? (e = VehicleStreamDefine_1.DISTANCE_BE_TO_OBSTRUCTION, this.BlackBoard.BlockTarget = Protocol_1.Aki.Protocol.kks.Proto_SceneItem) : "NextRoadwayVehicleBlock" === t && (e = VehicleStreamDefine_1.DISTANCE_BE_TO_NEXTVEHICLE, this.BlackBoard.BlockTarget = Protocol_1.Aki.Protocol.kks.Proto_SceneItem);
                this.Xpf = 2, this.Ypf.BrakingDistance = Math.max(this.ObstructionCheckInfo.HitDistance - e, VehicleStreamDefine_1.MIN_BRAKING_DISTANCE);
                var i = this.qFm(this.Ypf.BrakingDistance);
                (i = Math.min(i, -1)) < this.BlackBoard.CurrentAcceleratedSpeed && (this.BlackBoard.CurrentAcceleratedSpeed = i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "RunningState.:CurrentAcceleratedSpeedChanged,", ["checkResultType", t], ["CreatureDataId", this.BlackBoard.CreatureDataId], ["brakingDistance", this.Ypf.BrakingDistance], ["CurrentAcceleratedSpeed", this.BlackBoard.CurrentAcceleratedSpeed], ["HitChanged", this.ObstructionCheckInfo.HitChanged], ["HitDistance", this.ObstructionCheckInfo.HitDistance], ["HitTarget", this.ObstructionCheckInfo.HitEntityCreatureDataId], ["CurrentDistance", this.BlackBoard.CurrentRootDistance]);
                break
            }
            case "Intersection":
                this.BlackBoard.BlockTarget = void 0, 3 !== this.Xpf && (this.Xpf = 3, i = (this.BlackBoard.CurrentSplineLength - this.BlackBoard.CurrentRootHeadDistance) * VehicleStreamDefine_1.CENTIMETER_TO_METER, this.Ypf.BrakingDistance = Math.max(i, VehicleStreamDefine_1.MIN_BRAKING_DISTANCE), this.BlackBoard.CurrentAcceleratedSpeed = this.qFm(this.Ypf.BrakingDistance), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "RunningState.CheckBraking:RoadwayIntersection", ["CreatureDataId", this.BlackBoard.CreatureDataId], ["CurrentDistance", this.BlackBoard.CurrentRootDistance], ["CurrentMeshCenterDistance", this.BlackBoard.CurrentMeshCenterDistance], ["brakingDistance", this.Ypf.BrakingDistance], ["CurrentSpeed", this.BlackBoard.CurrentSpeed], ["CurrentAcceleratedSpeed", this.BlackBoard.CurrentAcceleratedSpeed])
        }
        "None" !== t && this.lAf(this.Ypf.BrakingDistance);
        var s = "TraceBlock" !== e && "TraceBlock" === t;
        (s || "TraceBlock" === e && "TraceBlock" !== t) && EventSystem_1.EventSystem.EmitWithTarget(this.BlackBoard.RoadNetworkNavigationComponent, EventDefine_1.EEventName.VehicleMemberBlockByTraceTarget, s)
    }
    tvf(e, t) {
        return this.OFm(e, t), this.Hkf(e, t), this.GFm(t), this.Ypf.AfterMoveCheckInfo.Result
    }
    OFm(s, h) {
        var e = this.BlackBoard.CurrentRoadway;
        if (e) {
            var r = ModelManager_1.ModelManager.VehicleStreamModel,
                e = r.GetAllVehicleInRoadway(e.Id);
            if (e) {
                let t = !1,
                    i = s;
                for (const l of e)
                    if (l !== this.BlackBoard.CreatureDataId) {
                        var a = r.GetVehicleTeamMember(l);
                        if (a) {
                            var n = a.GetRelativeLocation(),
                                n = Math.abs(n.Y - this.BlackBoard.RelativeLocationToStart.Y);
                            if (!(n > .5 * (a.GetVehicleSize().Y + this.BlackBoard.VehicleSize.Y))) {
                                let e = !0;
                                switch (this.CheckPositionalRelationshipToTarget(s, a.GetCurrentMeshHeadDistance(), a.GetCurrentMeshTailDistance())) {
                                    case 1:
                                        t = !0, s < i && (i = s), e = !1, Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "发现载具重叠", ["SelfCreatureDataId", this.BlackBoard.CreatureDataId], ["TargetCreatureDataId", this.BlackBoard.CreatureDataId]);
                                        break;
                                    case 2:
                                    case 3:
                                    case 4:
                                        e = !1
                                }
                                if (e) switch (this.CheckPositionalRelationshipToTarget(h, a.GetCurrentMeshHeadDistance(), a.GetCurrentMeshTailDistance())) {
                                    case 0:
                                        break;
                                    case 1:
                                    case 3:
                                    case 4:
                                        t = !0;
                                        var o = a.GetCurrentMeshCenterDistance(),
                                            c = this.BlackBoard.RootCenterToHead + a.GetMeshCenterToTail(),
                                            c = VehicleStreamDefine_1.DISTANCE_BE_TO_OBSTRUCTION * VehicleStreamDefine_1.METER_TO_CENTIMETER + c;
                                        c < o - s && (o = o - c + 100) < i && (i = o)
                                }
                            }
                        }
                    } t && this.Ypf.TryUpdateAdjustDistance("CrossSameRoadwayVehicle", i)
            }
        }
    }
    Hkf(i, s) {
        var h = this.BlackBoard.NextRoadway;
        if (h) {
            var r = ModelManager_1.ModelManager.VehicleStreamModel,
                h = r.GetAllVehicleInRoadway(h.Id);
            if (h) {
                let e = !1,
                    t = i;
                for (const d of h)
                    if (d !== this.BlackBoard.CreatureDataId) {
                        var a = r.GetVehicleTeamMember(d);
                        if (a) {
                            var n = a.GetRelativeLocation(),
                                n = Math.abs(n.Y - this.BlackBoard.RelativeLocationToStart.Y);
                            if (!(n > .5 * (a.GetVehicleSize().Y + this.BlackBoard.VehicleSize.Y))) {
                                var o = this.BlackBoard.CurrentSplineLength;
                                switch (this.CheckPositionalRelationshipToTarget(s, o + a.GetCurrentMeshHeadDistance(), o + a.GetCurrentMeshTailDistance())) {
                                    case 0:
                                        break;
                                    case 1:
                                    case 3:
                                    case 4:
                                        e = !0;
                                        var c = a.GetCurrentMeshCenterDistance(),
                                            l = o - i,
                                            _ = this.BlackBoard.RootCenterToHead + a.GetMeshCenterToTail(),
                                            _ = VehicleStreamDefine_1.DISTANCE_BE_TO_NEXTVEHICLE * VehicleStreamDefine_1.METER_TO_CENTIMETER + _;
                                        if (_ < c + l) {
                                            let e = c - _;
                                            e < 0 && (e += o), e < t && (t = e)
                                        }
                                }
                            }
                        }
                    } e && this.Ypf.TryUpdateAdjustDistance("CrossNextRoadwayVehicle", t)
            }
        }
    }
    GFm(e) {
        var t = this.BlackBoard.NextRoadway;
        t && t instanceof UE.KuroRoadwayIntersection && ModelManager_1.ModelManager.VehicleStreamModel.CheckIntersectionRoadwayOccupied(t.Id) && e + (t = this.BlackBoard.RootCenterToHead) >= this.BlackBoard.CurrentSplineLength && 3 !== this.Xpf && (e = this.BlackBoard.CurrentSplineLength - t, this.Ypf.TryUpdateAdjustDistance("HeadOverRoadOnWaitIntersection", e))
    }
    Jpf() {
        3 !== this.Xpf && 2 !== this.Xpf && (this.rvf(), this.ovf(), this.nvf())
    }
    rvf() {}
    ovf() {}
    nvf() {}
    zpf() {
        var e, t = this.BlackBoard.CurrentRoadway;
        t && (e = void 0 !== this.BlackBoard.LastRoadway?.RoadSpline || 0 <= this.BlackBoard.CurrentRootTailDistance, ModelManager_1.ModelManager.VehicleStreamModel.EnableRotationOptimize && e ? (this.BlackBoard.GetHeadDistanceAndRoadway(this.BlackBoard.CurrentRootDistance, this.Lxf), this.M7m(this.Lxf.Roadway, this.Lxf.Distance, this.g7m) && (this.BlackBoard.GetTailDistanceAndRoadway(this.BlackBoard.CurrentRootDistance, this.Lxf), this.M7m(this.Lxf.Roadway, this.Lxf.Distance, this.C7m)) && (this.g7m.Subtraction(this.C7m, this.Knr), this.Knr.Normalize(), this.Knr.Rotation(this.cce), this.BlackBoard.DesireRotator.DeepCopy(this.cce), this.Knr.Multiply(this.BlackBoard.RootCenterToTail, this.p7m), this.C7m.Addition(this.p7m, this.I1e), this.BlackBoard.DesireLocation.DeepCopy(this.I1e), this.BlackBoard.UpdateMoved = !0)) : (e = t.RoadSpline?.D_GetTransformAtDistanceAlongSpline(this.BlackBoard.CurrentRootDistance, 1)) && (t = e.TransformPositionNoScale(this.BlackBoard.RelativeLocationToStartWithoutX.ToUeVector()), this.BlackBoard.DesireLocation.DeepCopy(t), this.BlackBoard.DesireRotator.DeepCopy(e.GetRotation().Rotator()), this.BlackBoard.UpdateMoved = !0))
    }
    RUm() {
        var e = this.BlackBoard.KeyPointDistances.findIndex((e, t) => !this.BlackBoard.KeyPointDistanceSyncRecord.get(t) && this.BlackBoard.CurrentMeshHeadDistance >= e);
        0 <= e && (this.BlackBoard.KeyPointDistanceSyncRecord.set(e, !0), ControllerHolder_1.ControllerHolder.VehicleStreamController.RequestNetworkEntityUpdateCurRoadPush(this.BlackBoard.CreatureDataId, this.BlackBoard.CurrentRoadway?.Id ?? 0, e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "同步keyPoint", ["CreatureDataId", this.BlackBoard.CreatureDataId], ["CurrentRoadwayId", this.BlackBoard.CurrentRoadway?.Id], ["keyPointIndex", e])
    }
    M7m(e, t, i) {
        return !!e && !!(e = e.RoadSpline?.D_GetTransformAtDistanceAlongSpline(t, 1)) && (t = e.TransformPositionNoScale(this.BlackBoard.RelativeLocationToStartWithoutX.ToUeVector()), i.DeepCopy(t), !0)
    }
    qFm(e) {
        return -(this.BlackBoard.CurrentSpeed * this.BlackBoard.CurrentSpeed) / (2 * e)
    }
    YLe(e) {
        return e === Global_1.Global.BaseCharacter?.CharacterActorComponent?.CreatureData.GetCreatureDataId()
    }
    dGf() {
        var e = this.BlackBoard.RoadNetworkNavigationComponent.GetShowActor();
        return !!e?.IsValid && !e.WasRecentlyRenderedOnScreen()
    }
    lAf(e) {
        this.hAf = e > VehicleStreamDefine_1.MIN_BRAKING_DISTANCE;
        e = this.hAf ? this.BlackBoard.BrakingAudio : this.BlackBoard.BrakingShortAudio;
        e && !this.aAf && (this.aAf = this.BlackBoard.OpenAudio(e, this.hAf))
    }
}
exports.RunningState = RunningState;
//# sourceMappingURL=RunningState.js.map