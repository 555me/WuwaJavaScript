"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleStateBase = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActorUtils_1 = require("../../../../Utils/ActorUtils"),
    VehicleStreamDefine_1 = require("../../VehicleStreamDefine");
class VehicleStateBase {
    constructor(e, t) {
        this.State = e, this.BlackBoard = t, this.HitLocation = Vector_1.Vector.Create(), this.StartTracePosition = Vector_1.Vector.Create(), this.EndTracePosition = Vector_1.Vector.Create(), this.LocalHitPoint = Vector_1.Vector.Create(), this.TraceRotator = new UE.Rotator, this.E7m = new VehicleStreamDefine_1.ObstructionCheckInfo, this.ObstructionCheckInfo = new VehicleStreamDefine_1.ObstructionCheckInfo, this.TmpTransform = Transform_1.Transform.Create()
    }
    Create() {
        this.OnCreate()
    }
    Update(e) {
        this.OnUpdate(e)
    }
    Enter(e, ...t) {
        this.OnEnter(e, ...t)
    }
    Exit(e) {
        this.OnExit(e)
    }
    Destroy() {
        var e = this.BlackBoard.CurrentRoadway;
        e && ModelManager_1.ModelManager.VehicleStreamModel.ExitRoadway(e.Id, this.BlackBoard.CreatureDataId), this.OnDestroy()
    }
    OnEnterPlayerRange() {}
    OnLeavePlayerRange() {}
    CheckGetNextState() {
        return 0
    }
    CheckObstruction(e, t, i) {
        this.ObstructionCheckInfo.Reset();
        e = this.I7m(e, t, i);
        return this.ObstructionCheckInfo.HitChanged = this.E7m.IsHitTargetChanged(this.ObstructionCheckInfo), this.E7m.DeepCopy(this.ObstructionCheckInfo), e
    }
    I7m(e, t, i) {
        return this.lue(t, i) ? this.ObstructionCheckInfo.CheckResultType = "TraceBlock" : this.wUm(e) ? this.ObstructionCheckInfo.CheckResultType = "SameRoadwayVehicleBlock" : this.T7m(e) && (this.ObstructionCheckInfo.CheckResultType = "NextRoadwayVehicleBlock"), this.ObstructionCheckInfo.CheckResultType
    }
    lue(e, t) {
        var i = this.BlackBoard.BoxTrace;
        if (!i) return !1;
        const r = this.BlackBoard.RoadNetworkNavigationComponent;
        var s = r.SkeletalMeshComponentToWorld;
        if (!s) return !1;
        this.TmpTransform.FromUeTransform(s), i.WorldContextObject = r.GetActor(), this.TmpTransform.TransformPositionNoScale(this.BlackBoard.BoxTracePosition, this.StartTracePosition);
        let h = 0;
        if (t && (h = Math.min(t, 2 * this.BlackBoard.NormalSpeed * VehicleStreamDefine_1.METER_TO_CENTIMETER)), this.BlackBoard.BoxTraceEndPosition.X = this.BlackBoard.BoxTracePosition.X + h, this.TmpTransform.TransformPositionNoScale(this.BlackBoard.BoxTraceEndPosition, this.EndTracePosition), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.StartTracePosition), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.EndTracePosition), TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(i, this.TmpTransform.ToUeTransform().Rotator()), TraceElementCommon_1.TraceElementCommon.BoxTrace(i, e), !i.HitResult) return !1;
        var a = i.HitResult.Actors,
            n = i.HitResult.GetHitCount();
        if (!n) return !1;
        var o = r.GetObstacleDetectionType();
        let l = !1;
        this.ObstructionCheckInfo.HitDistance = Number.MAX_SAFE_INTEGER;
        for (let t = 0; t < n; t++) {
            var c = a.Get(t);
            if (c?.IsValid()) {
                let e = ActorUtils_1.ActorUtils.GetEntityByActor(c, !1);
                if ((e = e || ModelManager_1.ModelManager.SceneInteractionModel.GetEntityByActor(c, !0)) && e.Entity) {
                    var _, m, c = e.Entity.GetComponent(0);
                    if (c && c?.GetCreatureDataId() !== this.BlackBoard.CreatureDataId) {
                        const r = e.Entity.GetComponent(338);
                        !r && (c = c.GetEntityType(), void 0 === o || (0, VehicleStreamDefine_1.checkObstacleDetectionTypeMatch)(o, c)) && (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(i.HitResult, t, this.HitLocation), this.TmpTransform.InverseTransformPosition(this.HitLocation, this.LocalHitPoint), (_ = (this.LocalHitPoint.X - this.BlackBoard.RootCenterToHead) * VehicleStreamDefine_1.CENTIMETER_TO_METER) <= 0 ? c === Protocol_1.Aki.Protocol.kks.Proto_Player && (l = !0, (m = 2 * VehicleStreamDefine_1.DISTANCE_BETWEEN_PLAYER) < this.ObstructionCheckInfo.HitDistance) && (this.ObstructionCheckInfo.HitEntityCreatureDataId = e.CreatureDataId, this.ObstructionCheckInfo.HitDistance = m, this.ObstructionCheckInfo.HitEntityType = c) : (l = !0, _ < this.ObstructionCheckInfo.HitDistance && (this.ObstructionCheckInfo.HitEntityCreatureDataId = e.CreatureDataId, this.ObstructionCheckInfo.HitDistance = _, this.ObstructionCheckInfo.HitEntityType = c)))
                    }
                }
            }
        }
        return l
    }
    wUm(e) {
        var t = this.BlackBoard.CurrentRoadway;
        if (!t) return !1;
        var i, r, s, h = ModelManager_1.ModelManager.VehicleStreamModel,
            t = h.GetAllVehicleInRoadway(t.Id);
        if (!t || 0 === t.size) return !1;
        let a = !1;
        this.ObstructionCheckInfo.HitDistance = Number.MAX_SAFE_INTEGER;
        for (const n of t) n !== this.BlackBoard.CreatureDataId && (i = h.GetVehicleTeamMember(n)) && (s = i.GetRelativeLocation(), Math.abs(s.Y - this.BlackBoard.RelativeLocationToStart.Y) > .5 * (i.GetVehicleSize().Y + this.BlackBoard.VehicleSize.Y) || (s = e + this.BlackBoard.RootCenterToHead, r = i.GetCurrentMeshHeadDistance(), i = i.GetVehicleSize().X * VehicleStreamDefine_1.CENTIMETER_TO_METER, r = (r - s) * VehicleStreamDefine_1.CENTIMETER_TO_METER, s = VehicleStreamDefine_1.DISTANCE_BE_TO_OBSTRUCTION + VehicleStreamDefine_1.MAX_BRAKING_DISTANCE_WHEN_CHECKOBSTRUCTION + i, r <= 0) || s <= r || (a = !0, (s = r - i) < this.ObstructionCheckInfo.HitDistance && (this.ObstructionCheckInfo.HitEntityCreatureDataId = n, this.ObstructionCheckInfo.HitDistance = s)));
        return a
    }
    T7m(e) {
        var t = this.BlackBoard.NextRoadway;
        if (!t) return !1;
        var i, r, s, h, a = ModelManager_1.ModelManager.VehicleStreamModel,
            t = a.GetAllVehicleInRoadway(t.Id);
        if (!t || 0 === t.size) return !1;
        let n = !1;
        for (const o of t) o !== this.BlackBoard.CreatureDataId && (i = a.GetVehicleTeamMember(o)) && (h = i.GetRelativeLocation(), Math.abs(h.Y - this.BlackBoard.RelativeLocationToStart.Y) > .5 * (i.GetVehicleSize().Y + this.BlackBoard.VehicleSize.Y) || (h = e + this.BlackBoard.RootCenterToHead, s = i.GetCurrentMeshHeadDistance(), h = this.BlackBoard.CurrentSplineLength - h, i = i.GetVehicleSize().X * VehicleStreamDefine_1.CENTIMETER_TO_METER, r = VehicleStreamDefine_1.DISTANCE_BE_TO_NEXTVEHICLE + VehicleStreamDefine_1.MAX_BRAKING_DISTANCE_WHEN_CHECKOBSTRUCTION + i, (s = (s + h) * VehicleStreamDefine_1.CENTIMETER_TO_METER) <= 0) || r <= s || (n = !0, (h = s - i) < this.ObstructionCheckInfo.HitDistance && (this.ObstructionCheckInfo.HitEntityCreatureDataId = o, this.ObstructionCheckInfo.HitDistance = h)));
        return n
    }
    CheckPositionalRelationshipToTarget(e, t, i) {
        var r = e + this.BlackBoard.RootCenterToHead,
            e = e - this.BlackBoard.RootCenterToTail;
        return t < e ? 4 : r < i ? 0 : r === t && e === i ? 2 : t < r ? 3 : 1
    }
    EnterNextRoadway() {
        var e = this.BlackBoard.CurrentRoadway,
            e = (e && ModelManager_1.ModelManager.VehicleStreamModel.ExitRoadway(e.Id, this.BlackBoard.CreatureDataId), this.BlackBoard.EnterNextRoadway());
        if (e) {
            ModelManager_1.ModelManager.VehicleStreamModel.EnterRoadway(e.Id, this.BlackBoard.CreatureDataId);
            var t = e.RoadSpline,
                i = t.GetNumberOfSplinePoints();
            this.BlackBoard.KeyPointDistances.length = 0, this.BlackBoard.KeyPointDistanceSyncRecord.clear();
            for (let e = 0; e < i; e++) {
                var r = t.GetDistanceAlongSplineAtSplinePoint(e);
                this.BlackBoard.KeyPointDistances.push(r), this.BlackBoard.KeyPointDistanceSyncRecord.set(e, !1)
            }
        }
    }
    OnCreate() {}
    OnUpdate(e) {}
    OnEnter(e) {}
    OnExit(e) {}
    OnDestroy() {}
}
exports.VehicleStateBase = VehicleStateBase;
//# sourceMappingURL=VehicleStateBase.js.map