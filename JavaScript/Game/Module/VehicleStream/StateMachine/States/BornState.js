"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BornState = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    VehicleStateBase_1 = require("./VehicleStateBase");
class BornState extends VehicleStateBase_1.VehicleStateBase {
    OnEnter() {
        this.EnterNextRoadway(), this.pUm(), this.vUm();
        var t = this.UFm(this.BlackBoard.CurrentRootDistance);
        0 !== t?.length && Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "载具出生时与其他载具重叠", ["selfCreatureDataId", this.BlackBoard.CreatureDataId], ["重叠载具", t]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "BornState.初始位置", ["CreatureDataId", this.BlackBoard.CreatureDataId], ["RootDis", this.BlackBoard.CurrentRootDistance], ["StartRoadwayId", this.BlackBoard.StartRoadway.Id], ["actorLocation", this.BlackBoard.StartActorLocation], ["RelativeLocationToStart", this.BlackBoard.RelativeLocationToStart])
    }
    OnUpdate(t) {
        var e, i = this.CheckGetNextState();
        i && (0 !== (e = this.UFm(this.BlackBoard.CurrentRootDistance))?.length && Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "载具启动时与其他载具重叠", ["selfCreatureDataId", this.BlackBoard.CreatureDataId], ["重叠载具", e]), this.BlackBoard.SwitchState(i))
    }
    OnExit(t) {
        this.rAf()
    }
    CheckGetNextState() {
        return this.BlackBoard.IsLaunch ? 2 : 0
    }
    UFm(t) {
        var e = this.BlackBoard.CurrentRoadway;
        if (e) {
            var i = ModelManager_1.ModelManager.VehicleStreamModel,
                e = i.GetAllVehicleInRoadway(e.Id);
            if (e) {
                var a = [];
                for (const o of e)
                    if (o !== this.BlackBoard.CreatureDataId) {
                        var s = i.GetVehicleTeamMember(o);
                        if (s) {
                            var h = s.GetRelativeLocation(),
                                h = Math.abs(h.Y - this.BlackBoard.RelativeLocationToStart.Y);
                            if (!(h > .5 * (s.GetVehicleSize().Y + this.BlackBoard.VehicleSize.Y))) switch (this.CheckPositionalRelationshipToTarget(t, s.GetCurrentMeshHeadDistance(), s.GetCurrentMeshTailDistance())) {
                                case 1:
                                case 3:
                                    a.push(o)
                            }
                        }
                    } return a
            }
        }
    }
    pUm() {
        var t, e, i = this.BlackBoard.StartRoadway;
        i?.RoadSpline && (t = i.RoadSpline.D_FindInputKeyClosestToWorldLocation(this.BlackBoard.StartActorLocation.ToUeVector()), e = i.RoadSpline.D_GetTransformAtSplineInputKey(t, 0).InverseTransformPosition(this.BlackBoard.StartActorLocation.ToUeVector()), this.BlackBoard.RelativeLocationToStart.DeepCopy(e), this.xFm(this.BlackBoard.RelativeLocationToStart), this.BlackBoard.RelativeLocationToStartWithoutX.DeepCopy(this.BlackBoard.RelativeLocationToStart), this.BlackBoard.RelativeLocationToStartWithoutX.X = 0, this.BlackBoard.CurrentSplineLength = i.RoadSpline.GetSplineLength(), this.BlackBoard.CurrentRootDistance = i.RoadSpline.GetDistanceAlongSplineAtSplineInputKey(t))
    }
    vUm() {
        var t, e = this.BlackBoard.EndRoadway;
        e?.RoadSpline && (t = e.RoadSpline.D_FindInputKeyClosestToWorldLocation(this.BlackBoard.EndLocationInRoad.ToUeVector()), this.BlackBoard.EndPointInSplineDistance = e.RoadSpline.GetDistanceAlongSplineAtSplineInputKey(t))
    }
    rAf() {
        var t = this.BlackBoard.RoadNetworkNavigationComponent.Entity;
        t && t.Valid && (t = t.GetComponent(141)) && (t = t.GetAudioControlConfig()) && "Traffic" === t.Type && (this.BlackBoard.HornAudio = (0, AudioSystem_1.parseAudioEventPath)(t.HornAudio), this.BlackBoard.BrakingAudio = (0, AudioSystem_1.parseAudioEventPath)(t.BrakingAudio), this.BlackBoard.BrakingShortAudio = (0, AudioSystem_1.parseAudioEventPath)(t.BrakingShortAudio), this.BlackBoard.EngineAudio = (0, AudioSystem_1.parseAudioEventPath)(t.EngineAudio))
    }
    xFm(t) {
        Math.abs(t.X) < MathCommon_1.MathCommon.KindaSmallNumber && (t.X = 0), Math.abs(t.Y) < MathCommon_1.MathCommon.KindaSmallNumber && (t.Y = 0), Math.abs(t.Z) < MathCommon_1.MathCommon.KindaSmallNumber && (t.Z = 0)
    }
}
exports.BornState = BornState;
//# sourceMappingURL=BornState.js.map