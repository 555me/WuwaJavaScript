"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../Utils/GravityUtils");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
CHECK_DIRECTION_ANGLE = 40;
checkDirectionList = [0, 1, -1, 2, -2, 3, -3, 4, -4];
DETECT_HEIGHT = 2;
PROFILE_KEY = "TsTaskFindPlayerAroundPoint";
TRACE_COLOR_FLOOR = new UE.LinearColor(0, 1, 1, 0);
TRACE_COLOR_HEIGHT = new UE.LinearColor(1, 0, 1, 0);
TRACE_COLOR_STAND = new UE.LinearColor(1, .5, 0, 0);
TRACE_COLOR_HIT = new UE.LinearColor(1, .33, .5, 1);
class TsTaskFindPlayerAroundPoint extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FallbackSearchRadius = 0;
        this.MaxHeightDiff = 0;
        this.ObstacleHeight = 0;
        this.FloorDetectRange = 0;
        this.CheckHeightDiff = !1;
        this.StandPointKey = "";
        this.DebugDraw = !0;
        this.IsInitTsVariables = !1;
        this.TsFallbackSearchRadius = 0;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsDebugDraw = !1;
        this.TsStandPointKey = "";
        this.TransformCache = void 0;
        this.Candidate = void 0;
        this.Offset = void 0;
        this.RotatedOffset = void 0;
        this.TargetPos = void 0;
        this.PlayerFloorZ = 0;
        this.FloorHit = void 0;
        this.TmpStart = void 0;
        this.TmpEnd = void 0;
        this.Element = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsFallbackSearchRadius = 0;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsDebugDraw = !1;
        this.TsStandPointKey = "";
        this.TransformCache = void 0;
        this.Candidate = void 0;
        this.Offset = void 0;
        this.RotatedOffset = void 0;
        this.TargetPos = void 0;
        this.PlayerFloorZ = 0;
        this.FloorHit = void 0;
        this.TmpStart = void 0;
        this.TmpEnd = void 0;
        this.Element = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsFallbackSearchRadius = this.FallbackSearchRadius; this.TsMaxHeightDiff = this.MaxHeightDiff; this.TsObstacleHeight = this.ObstacleHeight; this.TsFloorDetectRange = this.FloorDetectRange; this.TsCheckHeightDiff = this.CheckHeightDiff; this.TsStandPointKey = this.StandPointKey; this.TsDebugDraw = this.DebugDraw; this.TransformCache = Transform_1.Transform.Create(); this.Candidate = Vector_1.Vector.Create(); this.Offset = Vector_1.Vector.Create(); this.RotatedOffset = Vector_1.Vector.Create(); this.TargetPos = Vector_1.Vector.Create(); this.FloorHit = Vector_1.Vector.Create(); this.TmpStart = Vector_1.Vector.Create(); this.TmpEnd = Vector_1.Vector.Create(); this.Element = UE.NewObject(UE.TraceSphereElement.StaticClass()))
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        t = t.AiController;
        if (t)
        {
            var s = t.CharActorComp;
            e = t.CharAiDesignComp.Entity.Id;
            h = Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (h)
            {
                t = h.FloorLocation;
                if (t)
                {
                    this.PlayerFloorZ = t.Z;
                    var r = this.Element;
                    t = (r.WorldContextObject = s.Actor; r.Radius = s.ScaledRadius; r.bIsSingle = !0; r.bIgnoreSelf = !0; r.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround), r.ActorsToIgnore.Empty(), h.Actor);
                    t && r.ActorsToIgnore.Add(t);
                    for (const _ of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) r.ActorsToIgnore.Add(_);
                    r.SetDrawDebugTrace(this.TsDebugDraw ? 2 : 0);
                    this.Offset.Set(-this.TsFallbackSearchRadius, 0, 0);
                    var o = h.ActorGravityDirectProxy;
                    this.TransformCache.FromUeTransform(h.ActorTransform);
                    for (const l of checkDirectionList)
                    {
                        var a = CHECK_DIRECTION_ANGLE * l;
                        if (this.Offset.RotateAngleAxis(a, o; this.RotatedOffset); this.TransformCache.TransformPosition(this.RotatedOffset; this.Candidate), GravityUtils_1.GravityUtils.AddZnInGravityForActor(h; this.Candidate, -h.ScaledHalfHeight); this.TsDebugDraw && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.Candidate.ToUeVector(), 25, 10, ColorUtils_1.ColorUtils.LinearGreen, 12); this.TryValidatePoint(s, r; this.Candidate; this.TargetPos)) return this.WriteStandPoint(e; this.TargetPos), void this.Finish(!0)
                    }
                }
            }
            this.Finish(!1)
        }
        else this.FinishExecute(!1)
    }
    WriteStandPoint(t, i)
    {
        this.TsStandPointKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(t; this.TsStandPointKey, i.X, i.Y, i.Z)
    }
    TryValidatePoint(t, i, s, e)
    {
        var h = t.Actor.CapsuleComponent;
        r = (this.TmpStart.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpStart; this.TsFloorDetectRange + i.Radius - DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.TmpStart); this.TmpEnd.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpEnd, -this.TsFloorDetectRange + i.Radius - DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.TmpEnd), TraceElementCommon_1.TraceElementCommon.SetTraceColor(i, TRACE_COLOR_FLOOR), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(i, TRACE_COLOR_HIT), TraceElementCommon_1.TraceElementCommon.ShapeTrace(h, i, PROFILE_KEY, PROFILE_KEY));
        o = i.HitResult?.bStartPenetrating;
        if (!r || o) return !1;
        TraceElementCommon_1.TraceElementCommon.GetHitLocation(i.HitResult, 0; this.FloorHit);
        r = Math.abs(this.FloorHit.Z - this.PlayerFloorZ);
        return this.TsDebugDraw && (this.TmpStart.DeepCopy(this.FloorHit); this.TmpEnd.DeepCopy(this.FloorHit), GravityUtils_1.GravityUtils.SetZnInGravityForActor(t; this.TmpEnd; this.PlayerFloorZ), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World; this.TmpStart.ToUeVector(); this.TmpEnd.ToUeVector(), TRACE_COLOR_HEIGHT, 12, 3)), !(this.TsCheckHeightDiff && r > this.TsMaxHeightDiff || (this.TmpStart.DeepCopy(this.FloorHit), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpStart; this.TsObstacleHeight + DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.TmpStart); this.TmpEnd.DeepCopy(this.FloorHit), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpEnd, DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.TmpEnd), TraceElementCommon_1.TraceElementCommon.SetTraceColor(i, TRACE_COLOR_STAND), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(i, TRACE_COLOR_HIT), TraceElementCommon_1.TraceElementCommon.ShapeTrace(h, i, PROFILE_KEY, PROFILE_KEY)) || (e.Set(s.X, s.Y; this.FloorHit.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, e, -t.ScaledHalfHeight), 0))
    }
}
exports.default = TsTaskFindPlayerAroundPoint;
//# sourceMappingURL=TsTaskFindPlayerAroundPoint.js.map
