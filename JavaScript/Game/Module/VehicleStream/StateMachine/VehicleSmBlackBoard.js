"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleSmBlackBoard = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    VehicleStreamDefine_1 = require("../VehicleStreamDefine");
class VehicleSmBlackBoard {
    constructor(t, i, e, s, h, r, o, a, n, u, d, c, l, _, m) {
        this.TeamId = t, this.MemberId = i, this.CreatureDataId = e, this.PbDataId = s, this.StartActorLocation = h, this.StartActorRotator = r, this.DestinationLocation = o, this.Roadways = a, this.StartLocationInRoad = n, this.EndLocationInRoad = u, this.DestRoadId = d, this.DestRoadIndex = c, this.RoadNetworkNavigationComponent = l, this.LUm = m, this.DesireLocation = Vector_1.Vector.Create(), this.DesireRotator = Rotator_1.Rotator.Create(), this.VehicleSize = Vector_1.Vector.Create(), this.RelativeLocationToStart = Vector_1.Vector.Create(), this.RelativeLocationToStartWithoutX = Vector_1.Vector.Create(), this.SkeletalMeshRelativeLocation = Vector_1.Vector.Create(), this.ModelCenterOffset = Vector_1.Vector.Create(), this.RootCenterToHead = 0, this.RootCenterToTail = 0, this.MeshCenterToHead = 0, this.MeshCenterToTail = 0, this.NormalSpeed = .5, this.AcceleratedSpeedConfig = .3, this.EngineAudio = void 0, this.BrakingAudio = void 0, this.BrakingShortAudio = void 0, this.HornAudio = void 0, this.EnableAudio = !1, this.EnableTrace = !1, this.AudioHandleSet = new Set, this.CurrentRoadwayIndex = -1, this.CurrentRootDistance = 0, this.CurrentSkeletalMeshDistance = 0, this.CurrentSplineLength = 0, this.EndPointInSplineDistance = 0, this.CurrentSpeed = 0, this.CurrentAcceleratedSpeed = 0, this.j2f = 0, this.nAf = 0, this.LastRenderOnScreen = !1, this.WaitingModelBuffer = !1, this.UpdateMoved = !1, this.TimeSinceLastTick = 0, this.TickNum = 0, this.LastTickNum = 0, this.BlockTarget = void 0, this.BoxTrace = void 0, this.IsLaunch = !1, this.BoxTracePosition = Vector_1.Vector.Create(), this.BoxTraceEndPosition = Vector_1.Vector.Create(), this.KeyPointDistances = [], this.KeyPointDistanceSyncRecord = new Map, this.SkeletalMeshComponent = void 0, this.Q5f = {
            Actor: void 0
        }, this.DesireLocation.DeepCopy(h), this.DesireRotator.DeepCopy(r), this.NormalSpeed = _.MaxSpeed, this.AcceleratedSpeedConfig = _.Acceleration, "Box" === _.BoundingVolume.Type && (t = _.BoundingVolume, this.VehicleSize.Set(2 * (t.Size.X ?? 0), 2 * (t.Size.Y ?? 0), 2 * (t.Size.Z ?? 0)), this.ModelCenterOffset.Set(t.Center.X ?? 0, t.Center.Y ?? 0, t.Center.Z ?? 0)), this.Q5f.Actor = this.RoadNetworkNavigationComponent.GetActor()
    }
    get StartRoadway() {
        return this.Roadways[0]
    }
    get EndRoadway() {
        return this.Roadways[this.Roadways.length - 1]
    }
    get CurrentRoadway() {
        if (!(this.Roadways.length <= this.CurrentRoadwayIndex)) return this.Roadways[this.CurrentRoadwayIndex]
    }
    get LastRoadway() {
        if (!(this.Roadways.length <= this.CurrentRoadwayIndex - 1)) return this.Roadways[this.CurrentRoadwayIndex - 1]
    }
    get NextRoadway() {
        if (!(this.Roadways.length <= this.CurrentRoadwayIndex + 1)) return this.Roadways[this.CurrentRoadwayIndex + 1]
    }
    get CurrentMeshCenterDistance() {
        return this.SkeletalMeshComponent ? this.CurrentSkeletalMeshDistance : this.CurrentRootDistance
    }
    get CurrentRootHeadDistance() {
        return this.CurrentRootDistance + this.RootCenterToHead
    }
    get CurrentRootTailDistance() {
        return this.CurrentRootDistance - this.RootCenterToTail
    }
    get CurrentMeshHeadDistance() {
        return this.CurrentMeshCenterDistance + this.MeshCenterToHead
    }
    get CurrentMeshTailDistance() {
        return this.CurrentMeshCenterDistance - this.MeshCenterToTail
    }
    InitTrace() {
        this.BoxTrace = UE.NewObject(UE.TraceBoxElement.StaticClass()), this.BoxTrace.bIsSingle = !1, this.BoxTrace.bIgnoreSelf = !0, this.BoxTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), this.BoxTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.Pawn), this.BoxTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnPlayer), this.BoxTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.BoxTrace, ColorUtils_1.ColorUtils.LinearGreen), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.BoxTrace, ColorUtils_1.ColorUtils.LinearRed);
        var t = this.RootCenterToHead,
            i = this.RoadNetworkNavigationComponent.GetExtraBoxTrigger(),
            e = (i?.Size.X ?? 0) + Math.abs(i?.Center.X ?? 0),
            s = 100 * (VehicleStreamDefine_1.DISTANCE_BETWEEN_PLAYER + VehicleStreamDefine_1.MAX_BRAKING_DISTANCE_WHEN_CHECKOBSTRUCTION) + t + e;
        this.BoxTrace.SetBoxHalfSize(s / 2, this.VehicleSize.Y / 2, this.VehicleSize.Z / 2), this.BoxTrace.SetDrawDebugTrace(0), i ? this.BoxTracePosition.Set(this.BoxTrace.HalfSizeX - e, 0, this.VehicleSize.Z / 2) : this.BoxTracePosition.Set(t + this.BoxTrace.HalfSizeX, 0, this.VehicleSize.Z / 2), this.BoxTraceEndPosition.DeepCopy(this.BoxTracePosition)
    }
    SwitchState(t, ...i) {
        return this.LUm(t, ...i)
    }
    EnterNextRoadway() {
        var t = this.CurrentRoadwayIndex + 1;
        if (!(t >= this.Roadways.length)) {
            this.CurrentRoadwayIndex = t;
            t = this.CurrentRoadway;
            if (t?.RoadSpline) return this.CurrentRootDistance = Math.max(this.CurrentRootDistance - this.CurrentSplineLength, 0), this.UpdateSkeletalMeshDistance(), this.CurrentSplineLength = t.RoadSpline.GetSplineLength(), t
        }
    }
    GetHeadDistanceAndRoadway(t, i) {
        var e = t + this.RootCenterToHead;
        e > this.CurrentSplineLength ? this.NextRoadway && this.NextRoadway.RoadSpline ? (i.Distance = e - this.CurrentSplineLength, i.Roadway = this.NextRoadway) : i.Distance = t : (i.Distance = e, i.Roadway = this.CurrentRoadway)
    }
    GetTailDistanceAndRoadway(t, i) {
        t -= this.RootCenterToTail;
        t < 0 ? this.LastRoadway?.RoadSpline ? (i.Distance = this.LastRoadway.RoadSpline.GetSplineLength() + t, i.Roadway = this.LastRoadway) : i.Distance = this.CurrentRootDistance : (i.Distance = t, i.Roadway = this.CurrentRoadway)
    }
    CheckArrivedDestination() {
        return !this.NextRoadway && this.CurrentMeshHeadDistance >= this.EndPointInSplineDistance
    }
    CheckArrivedSplineEndPoint() {
        return this.CurrentRootHeadDistance + 100 >= this.CurrentSplineLength
    }
    UpdateSkeletalMeshDistance() {
        var t, i;
        this.SkeletalMeshComponent && (i = this.SkeletalMeshComponent.D_K2_GetComponentToWorld().GetLocation(), t = this.CurrentRoadway) && t.RoadSpline && (i = t.RoadSpline.D_FindInputKeyClosestToWorldLocation(i), this.CurrentSkeletalMeshDistance = t.RoadSpline.GetDistanceAlongSplineAtSplineInputKey(i), this.CurrentRootDistance === this.CurrentSplineLength) && 0 < this.SkeletalMeshRelativeLocation.X && (this.CurrentSkeletalMeshDistance += this.SkeletalMeshRelativeLocation.X)
    }
    OpenAudio(t, i) {
        var e;
        return this.EnableAudio ? (e = AudioSystem_1.AudioSystem.PostEvent(t, this.RoadNetworkNavigationComponent.GetActor()), i && this.AudioHandleSet.add(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "OpenAudio", ["CreatureDataId", this.CreatureDataId], ["event", t], ["eventHandle", e], ["bLoopAudio", i]), e) : 0
    }
    StopAudio(t, i = !0) {
        t && (i && this.AudioHandleSet.delete(t), AudioSystem_1.AudioSystem.ExecuteAction(t, 0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "StopAudio", ["CreatureDataId", this.CreatureDataId], ["eventHandle", t], ["bLoopAudio", i])
    }
    UpdateRtpc(t) {
        var i;
        this.EnableAudio && (i = this.CurrentSpeed > this.j2f ? this.AcceleratedSpeedConfig : -this.AcceleratedSpeedConfig, this.j2f = MathCommon_1.MathCommon.Clamp(this.j2f + i * t * TimeUtil_1.TimeUtil.Millisecond, 0, this.CurrentSpeed), Math.abs(this.nAf - this.j2f) < VehicleStreamDefine_1.CHANGE_VEHICLE_SPEED_TOLERENCE && (0 === this.nAf || 0 !== this.j2f) || (this.nAf = this.j2f, AudioSystem_1.AudioSystem.SetRtpcValue("vehicle_speed", this.j2f, this.Q5f)))
    }
    ModelCenterOffsetX() {
        return this.ModelCenterOffset.X
    }
}
exports.VehicleSmBlackBoard = VehicleSmBlackBoard;
//# sourceMappingURL=VehicleSmBlackBoard.js.map