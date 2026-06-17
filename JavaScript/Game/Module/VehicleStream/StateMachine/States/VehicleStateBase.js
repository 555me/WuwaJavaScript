"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleStateBase = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActorUtils_1 = require("../../../../Utils/ActorUtils"),
    VehicleStreamDefine_1 = require("../../VehicleStreamDefine");
class VehicleStateBase {
    constructor(e, t) {
        this.State = e, this.BlackBoard = t, this.HitLocation = Vector_1.Vector.Create(), this.StartTracePosition =
            Vector_1.Vector.Create(), this.EndTracePosition = Vector_1.Vector.Create(), this.LocalHitPoint =
            Vector_1.Vector.Create(), this.TraceRotator = new UE.Rotator, this.T9m = new VehicleStreamDefine_1
            .ObstructionCheckInfo, this.ObstructionCheckInfo = new VehicleStreamDefine_1.ObstructionCheckInfo, this
            .TmpTransform = Transform_1.Transform.Create()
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
        this.OnDestroy()
    }
    OnEnterPlayerRange() {}
    OnLeavePlayerRange() {}
    CheckGetNextState() {
        return 0
    }
    CheckObstruction(e, t) {
        return this.ObstructionCheckInfo.Reset(), this.b9m(e, t), this.ObstructionCheckInfo.HitChanged = this.T9m
            .IsHitTargetChanged(this.ObstructionCheckInfo), this.T9m.DeepCopy(this.ObstructionCheckInfo), this
            .ObstructionCheckInfo.CheckResultType
    }
    b9m(e, t) {
        this.lue(t) || this.w9g(), this.txm(e) || this.R9m(e)
    }
    lue(e) {
        var i = this.BlackBoard.BoxTrace;
        if (!i) return !1;
        const r = this.BlackBoard.RoadNetworkNavigationComponent;
        var t = r.SkeletalMeshComponentToWorld;
        if (!t) return !1;
        if (this.TmpTransform.FromUeTransform(t), i.WorldContextObject = r.GetActor(), this.TmpTransform
            .TransformPositionNoScale(this.BlackBoard.BoxTracePosition, this.StartTracePosition), this.TmpTransform
            .TransformPositionNoScale(this.BlackBoard.BoxTraceEndPosition, this.EndTracePosition),
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.StartTracePosition),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.EndTracePosition), TraceElementCommon_1
            .TraceElementCommon.SetBoxOrientation(i, this.TmpTransform.ToUeTransform()
                .Rotator()), TraceElementCommon_1.TraceElementCommon.BoxTrace(i, e), !i.HitResult) return !1;
        var h = i.HitResult.Actors,
            s = i.HitResult.GetHitCount();
        if (!s) return !1;
        var a = r.GetObstacleDetectionType();
        for (let t = 0; t < s; t++) {
            var o = h.Get(t);
            if (o?.IsValid()) {
                let e = ActorUtils_1.ActorUtils.GetEntityByActor(o, !1);
                if ((e = e || ModelManager_1.ModelManager.SceneInteractionModel.GetEntityByActor(o, !0)) && e
                    .Entity) {
                    var n, o = e.Entity.GetComponent(0);
                    if (o && o?.GetCreatureDataId() !== this.BlackBoard.CreatureDataId) {
                        const r = e.Entity.GetComponent(353);
                        !r && (o = o.GetEntityType(), void 0 === a || (0, VehicleStreamDefine_1
                            .checkObstacleDetectionTypeMatch)(a, o)) && (TraceElementCommon_1.TraceElementCommon
                            .GetImpactPoint(i.HitResult, t, this.HitLocation), this.TmpTransform
                            .InverseTransformPosition(this.HitLocation, this.LocalHitPoint), (n = (this
                                    .LocalHitPoint.X - this.BlackBoard.RootCenterToHead) * VehicleStreamDefine_1
                                .CENTIMETER_TO_METER) <= 0 ? o === Protocol_1.Aki.Protocol.kks.Proto_Player &&
                            this.ObstructionCheckInfo.TryUpdateHitDistance("TraceBlock", e.CreatureDataId, o,
                                2 * VehicleStreamDefine_1.DISTANCE_BETWEEN_PLAYER, !0) : this
                            .ObstructionCheckInfo.TryUpdateHitDistance("TraceBlock", e.CreatureDataId, o, n,
                                this.YLe(e.CreatureDataId)))
                    }
                }
            }
        }
        return "TraceBlock" === this.ObstructionCheckInfo.CheckResultType
    }
    w9g() {
        var e, t, i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !(!this.BlackBoard.IsInPlayerRange || !i || !(t = this.BlackBoard.RoadNetworkNavigationComponent
                .GetActorComponent()) || (e = i.ActorLocation, t = t.ActorTransform.InverseTransformPosition(e),
                Math.abs(t.Y) > .5 * this.BlackBoard.VehicleSize.Y) || (this.ObstructionCheckInfo
                .PlayerHitDistance = (t.X - this.BlackBoard.RootCenterToHead) * VehicleStreamDefine_1
                .CENTIMETER_TO_METER, this.ObstructionCheckInfo.PlayerHitDistance < 0) || this
            .ObstructionCheckInfo.PlayerHitDistance > VehicleStreamDefine_1.DISTANCE_BETWEEN_PLAYER +
            VehicleStreamDefine_1.MAX_BRAKING_DISTANCE_WHEN_CHECKOBSTRUCTION || (this.ObstructionCheckInfo
                .TryUpdateHitDistance("CheckPlayerBlock", i.CreatureData.GetCreatureDataId(), Protocol_1.Aki
                    .Protocol.kks.Proto_Player, this.ObstructionCheckInfo.PlayerHitDistance, !0), 0))
    }
    txm(e) {
        var t = this.BlackBoard.CurrentRoadway;
        if (!t) return !1;
        var i, r, h, s = ModelManager_1.ModelManager.VehicleStreamModel,
            t = s.GetAllVehicleInRoadway(t.Id);
        if (!t || 0 === t.size) return !1;
        let a = !1;
        for (const o of t) o !== this.BlackBoard.CreatureDataId && (i = s.GetVehicleTeamMember(o)) && (h = i
            .GetRelativeLocation(), Math.abs(h.Y - this.BlackBoard.RelativeLocationToStart.Y) > .5 * (i
                .GetVehicleSize()
                .Y + this.BlackBoard.VehicleSize.Y) || (h = e + this.BlackBoard.RootCenterToHead, r = i
                .GetCurrentMeshHeadDistance(), i = i.GetVehicleSize()
                .X * VehicleStreamDefine_1.CENTIMETER_TO_METER, r = (r - h) * VehicleStreamDefine_1
                .CENTIMETER_TO_METER, h = VehicleStreamDefine_1.DISTANCE_BE_TO_OBSTRUCTION +
                VehicleStreamDefine_1.MAX_BRAKING_DISTANCE_WHEN_CHECKOBSTRUCTION + i, r <= 0) || h <= r || (
                a = !0, h = r - i, this.ObstructionCheckInfo.TryUpdateHitDistance("SameRoadwayVehicleBlock", o,
                    Protocol_1.Aki.Protocol.kks.Proto_SceneItem, h)));
        return a
    }
    R9m(e) {
        var t = this.BlackBoard.NextRoadway;
        if (!t) return !1;
        var i, r, h, s, a = ModelManager_1.ModelManager.VehicleStreamModel,
            t = a.GetAllVehicleInRoadway(t.Id);
        if (!t || 0 === t.size) return !1;
        let o = !1;
        for (const n of t) n !== this.BlackBoard.CreatureDataId && (i = a.GetVehicleTeamMember(n)) && (s = i
            .GetRelativeLocation(), Math.abs(s.Y - this.BlackBoard.RelativeLocationToStart.Y) > .5 * (i
                .GetVehicleSize()
                .Y + this.BlackBoard.VehicleSize.Y) || (s = e + this.BlackBoard.RootCenterToHead, h = i
                .GetCurrentMeshHeadDistance(), s = this.BlackBoard.CurrentSplineLength - s, i = i
                .GetVehicleSize()
                .X * VehicleStreamDefine_1.CENTIMETER_TO_METER, r = VehicleStreamDefine_1
                .DISTANCE_BE_TO_NEXTVEHICLE + VehicleStreamDefine_1.MAX_BRAKING_DISTANCE_WHEN_CHECKOBSTRUCTION +
                i, (h = (h + s) * VehicleStreamDefine_1.CENTIMETER_TO_METER) <= 0) || r <= h || (o = !0, s = h -
                i, this.ObstructionCheckInfo.TryUpdateHitDistance("SameRoadwayVehicleBlock", n, Protocol_1.Aki
                    .Protocol.kks.Proto_SceneItem, s)));
        return o
    }
    CheckPositionalRelationshipToTarget(e, t, i) {
        var r = e + this.BlackBoard.RootCenterToHead,
            e = e - this.BlackBoard.RootCenterToTail;
        return t < e ? 4 : r < i ? 0 : r === t && e === i ? 2 : t < r ? 3 : 1
    }
    EnterNextRoadway() {
        var e = this.BlackBoard.CurrentRoadway,
            e = (e && ModelManager_1.ModelManager.VehicleStreamModel.ExitRoadway(e.Id, this.BlackBoard
                .CreatureDataId), this.BlackBoard.EnterNextRoadway());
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
    YLe(e) {
        return e === Global_1.Global.BaseCharacter?.CharacterActorComponent?.CreatureData.GetCreatureDataId()
    }
    OnCreate() {}
    OnUpdate(e) {}
    OnEnter(e) {}
    OnExit(e) {}
    OnDestroy() {}
}
exports.VehicleStateBase = VehicleStateBase;
//# sourceMappingURL=VehicleStateBase.js.map
