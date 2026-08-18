"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../Utils/GravityUtils");
AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
HALF_SQRT3 = .8660254;
DEGENERATE_SIDE = 1;
DETECT_HEIGHT = 2;
PROFILE_KEY = "TsTaskFindInteractionStandPoint";
TRACE_COLOR_FLOOR = new UE.LinearColor(0, 1, 1, 0);
TRACE_COLOR_HEIGHT = new UE.LinearColor(1, 0, 1, 0);
TRACE_COLOR_STAND = new UE.LinearColor(1, .5, 0, 0);
TRACE_COLOR_HIT = new UE.LinearColor(1, .33, .5, 1);
class TsTaskFindInteractionStandPoint extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.CheckObstacle = !1;
        this.MaxHeightDiff = 0;
        this.ObstacleHeight = 0;
        this.FloorDetectRange = 0;
        this.CheckHeightDiff = !1;
        this.CapsuleRadiusScaleRate = 0;
        this.StandPointKey = "";
        this.InteractionEntityKey = "";
        this.DebugDraw = !0;
        this.IsInitTsVariables = !1;
        this.TsCheckObstacle = !1;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsCapsuleRadiusScaleRate = 0;
        this.TsDebugDraw = !1;
        this.TsStandPointKey = "";
        this.TsInteractionEntityKey = "";
        this.PlayerPos = void 0;
        this.NpcPos = void 0;
        this.SelfPos = void 0;
        this.BaseVec = void 0;
        this.MidPoint = void 0;
        this.Perp = void 0;
        this.ScaledPerp = void 0;
        this.CandidateA = void 0;
        this.CandidateB = void 0;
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
        this.TsCheckObstacle = !1;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsCapsuleRadiusScaleRate = 0;
        this.TsDebugDraw = !1;
        this.TsStandPointKey = "";
        this.TsInteractionEntityKey = "";
        this.PlayerPos = void 0;
        this.NpcPos = void 0;
        this.SelfPos = void 0;
        this.BaseVec = void 0;
        this.MidPoint = void 0;
        this.Perp = void 0;
        this.ScaledPerp = void 0;
        this.CandidateA = void 0;
        this.CandidateB = void 0;
        this.TargetPos = void 0;
        this.PlayerFloorZ = 0;
        this.FloorHit = void 0;
        this.TmpStart = void 0;
        this.TmpEnd = void 0;
        this.Element = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsCheckObstacle = this.CheckObstacle; this.TsMaxHeightDiff = this.MaxHeightDiff; this.TsObstacleHeight = this.ObstacleHeight; this.TsFloorDetectRange = this.FloorDetectRange; this.TsCheckHeightDiff = this.CheckHeightDiff; this.TsCapsuleRadiusScaleRate = this.CapsuleRadiusScaleRate; this.TsDebugDraw = this.DebugDraw; this.TsStandPointKey = this.StandPointKey; this.TsInteractionEntityKey = this.InteractionEntityKey; this.PlayerPos = Vector_1.Vector.Create(); this.NpcPos = Vector_1.Vector.Create(); this.SelfPos = Vector_1.Vector.Create(); this.BaseVec = Vector_1.Vector.Create(); this.MidPoint = Vector_1.Vector.Create(); this.Perp = Vector_1.Vector.Create(); this.ScaledPerp = Vector_1.Vector.Create(); this.CandidateA = Vector_1.Vector.Create(); this.CandidateB = Vector_1.Vector.Create(); this.TargetPos = Vector_1.Vector.Create(); this.FloorHit = Vector_1.Vector.Create(); this.TmpStart = Vector_1.Vector.Create(); this.TmpEnd = Vector_1.Vector.Create(); this.Element = UE.NewObject(UE.TraceSphereElement.StaticClass()))
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s, h;
        t = t.AiController;
        t ? (s = t.CharActorComp; t = t.CharAiDesignComp.Entity.Id, (h = Global_1.Global.BaseCharacter?.CharacterActorComponent?.FloorLocation) && (this.PlayerPos.DeepCopy(h); this.ResolveNpcAndWriteBlackboard(t)) && (this.SelfPos.DeepCopy(s.ActorLocationProxy); this.ComputeStandPoint()) && (!this.TsCheckObstacle || this.PickStandPointWithObstacle(s)) ? (this.TsDebugDraw && this.DrawDebugPoints(s); this.WriteStandPoint(t; this.TargetPos); this.Finish(!0)) : this.Finish(!1)) : this.FinishExecute(!1)
    }
    WriteStandPoint(t, i)
    {
        this.TsStandPointKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(t; this.TsStandPointKey, i.X, i.Y, i.Z)
    }
    DrawDebugPoints(t)
    {
        var i = GlobalData_1.GlobalData.World;
        UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.PlayerPos.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearYellow, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.NpcPos.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearYellow, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.CandidateA.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearGreen, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.CandidateB.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearBlue, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.TargetPos.ToUeVector(), 36, 12, ColorUtils_1.ColorUtils.LinearWhite, 12)
    }
    ResolveNpcAndWriteBlackboard(t)
    {
        var i = ModelManager_1.ModelManager.InteractionModel?.CurrentInteractEntityId;
        s = i ? EntitySystem_1.EntitySystem.Get(i) : void 0;
        if (s?.Valid) this.NpcPos.DeepCopy(AiContollerLibrary_1.AiControllerLibrary.GetLocationFromEntity(s));
        this.TsInteractionEntityKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(t; this.TsInteractionEntityKey, i);
        else
        {
            s = ControllerHolder_1.ControllerHolder.FlowController?.GetInteractPoint();
            if (!s) return !1;
            this.NpcPos.DeepCopy(s);
            this.TsInteractionEntityKey && null != (i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.Id) && ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(t; this.TsInteractionEntityKey, i)
        }
        return !0
    }
    ComputeStandPoint()
    {
        this.NpcPos.Subtraction(this.PlayerPos; this.BaseVec);
        this.BaseVec.Z = 0;
        var t;
        i = this.BaseVec.Size2D();
        return i < DEGENERATE_SIDE ? this.TargetPos.DeepCopy(this.PlayerPos) : (this.PlayerPos.Addition(this.NpcPos; this.MidPoint); this.MidPoint.DivisionEqual(2); this.Perp.Set(this.BaseVec.Y, -this.BaseVec.X, 0); this.Perp.Normalize(); i = HALF_SQRT3 * i; i = (this.Perp.Multiply(i; this.ScaledPerp); this.MidPoint.Addition(this.ScaledPerp; this.CandidateA); this.MidPoint.Subtraction(this.ScaledPerp; this.CandidateB); this.CandidateA.Z = this.PlayerPos.Z; this.CandidateB.Z = this.PlayerPos.Z, Vector_1.Vector.DistXY(this.SelfPos; this.CandidateA)); t = Vector_1.Vector.DistXY(this.SelfPos; this.CandidateB); this.TargetPos.DeepCopy(i <= t ? this.CandidateA : this.CandidateB)), !0
    }
    PickStandPointWithObstacle(t)
    {
        var i = this.Element;
        s = (i.WorldContextObject = t.Actor; i.Radius = t.ScaledRadius * this.TsCapsuleRadiusScaleRate; i.bIsSingle = !0; i.bIgnoreSelf = !0; i.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround), i.ActorsToIgnore.Empty(), Global_1.Global.BaseCharacter?.CharacterActorComponent?.Actor);
        s && i.ActorsToIgnore.Add(s);
        for (const e of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) i.ActorsToIgnore.Add(e);
        i.SetDrawDebugTrace(this.TsDebugDraw ? 2 : 0);
        var s = Global_1.Global.BaseCharacter?.CharacterActorComponent?.FloorLocation;
        s = (this.PlayerFloorZ = (s || this.PlayerPos).Z, Vector_1.Vector.DistXY(this.SelfPos; this.CandidateA));
        s = s <= Vector_1.Vector.DistXY(this.SelfPos; this.CandidateB) ? this.CandidateA : this.CandidateB;
        h = s === this.CandidateA ? this.CandidateB : this.CandidateA;
        return !!this.TryValidatePoint(t, i, s; this.TargetPos) || this.TryValidatePoint(t, i, h; this.TargetPos)
    }
    TryValidatePoint(t, i, s, h)
    {
        var e = t.Actor.CapsuleComponent;
        o = (this.TmpStart.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpStart; this.TsFloorDetectRange + i.Radius - DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.TmpStart); this.TmpEnd.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpEnd, -this.TsFloorDetectRange + i.Radius - DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.TmpEnd), TraceElementCommon_1.TraceElementCommon.SetTraceColor(i, TRACE_COLOR_FLOOR), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(i, TRACE_COLOR_HIT), TraceElementCommon_1.TraceElementCommon.ShapeTrace(e, i, PROFILE_KEY, PROFILE_KEY));
        r = i.HitResult?.bStartPenetrating;
        if (!o || r) return !1;
        TraceElementCommon_1.TraceElementCommon.GetHitLocation(i.HitResult, 0; this.FloorHit);
        o = Math.abs(this.FloorHit.Z - this.PlayerFloorZ);
        return this.TsDebugDraw && (this.TmpStart.DeepCopy(this.FloorHit); this.TmpEnd.DeepCopy(this.FloorHit), GravityUtils_1.GravityUtils.SetZnInGravityForActor(t; this.TmpEnd; this.PlayerFloorZ), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World; this.TmpStart.ToUeVector(); this.TmpEnd.ToUeVector(), TRACE_COLOR_HEIGHT, 12, 3)), !(this.TsCheckHeightDiff && o > this.TsMaxHeightDiff || (this.TmpStart.DeepCopy(this.FloorHit), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpStart; this.TsObstacleHeight + DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i; this.TmpStart); this.TmpEnd.DeepCopy(this.FloorHit), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.TmpEnd, DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.TmpEnd), TraceElementCommon_1.TraceElementCommon.SetTraceColor(i, TRACE_COLOR_STAND), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(i, TRACE_COLOR_HIT), TraceElementCommon_1.TraceElementCommon.ShapeTrace(e, i, PROFILE_KEY, PROFILE_KEY)) || (h.Set(s.X, s.Y; this.FloorHit.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, h, -t.ScaledHalfHeight), 0))
    }
}
exports.default = TsTaskFindInteractionStandPoint;
//# sourceMappingURL=TsTaskFindInteractionStandPoint.js.map
