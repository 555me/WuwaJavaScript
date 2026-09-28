"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../Utils/GravityUtils");
AiLibrary_1 = require("../../Common/AiLibrary");
AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
HALF_SQRT3 = .8660254;
DEGENERATE_SIDE = 1;
PROFILE_KEY = "TsTaskFindInteractionStandPoint";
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
        this.CanStandFarther = !1;
        this.IsInitTsVariables = !1;
        this.TsCheckObstacle = !1;
        this.TsMaxHeightDiff = 0;
        this.TsObstacleHeight = 0;
        this.TsFloorDetectRange = 0;
        this.TsCheckHeightDiff = !1;
        this.TsCapsuleRadiusScaleRate = 0;
        this.TsDebugDraw = !1;
        this.TsCanStandFarther = !1;
        this.TsStandPointKey = "";
        this.TsInteractionEntityKey = "";
        this.PlayerPos = Vector_1.Vector.Create();
        this.NpcPos = Vector_1.Vector.Create();
        this.BaseVec = Vector_1.Vector.Create();
        this.MidPoint = Vector_1.Vector.Create();
        this.Perp = Vector_1.Vector.Create();
        this.ScaledPerp = Vector_1.Vector.Create();
        this.Candidate = Vector_1.Vector.Create();
        this.TargetPos = Vector_1.Vector.Create();
        this.Element = void 0;
        this.TraceHitLocation = Vector_1.Vector.Create();
        this.TmpStart = Vector_1.Vector.Create();
        this.TmpEnd = Vector_1.Vector.Create();
        this.height = 0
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
        this.TsCanStandFarther = !1;
        this.TsStandPointKey = "";
        this.TsInteractionEntityKey = "";
        this.PlayerPos = Vector_1.Vector.Create();
        this.NpcPos = Vector_1.Vector.Create();
        this.BaseVec = Vector_1.Vector.Create();
        this.MidPoint = Vector_1.Vector.Create();
        this.Perp = Vector_1.Vector.Create();
        this.ScaledPerp = Vector_1.Vector.Create();
        this.Candidate = Vector_1.Vector.Create();
        this.TargetPos = Vector_1.Vector.Create();
        this.Element = void 0;
        this.TraceHitLocation = Vector_1.Vector.Create();
        this.TmpStart = Vector_1.Vector.Create();
        this.TmpEnd = Vector_1.Vector.Create();
        this.height = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsCheckObstacle = this.CheckObstacle; this.TsMaxHeightDiff = this.MaxHeightDiff; this.TsObstacleHeight = this.ObstacleHeight; this.TsFloorDetectRange = this.FloorDetectRange; this.TsCheckHeightDiff = this.CheckHeightDiff; this.TsCapsuleRadiusScaleRate = this.CapsuleRadiusScaleRate; this.TsDebugDraw = this.DebugDraw; this.TsStandPointKey = this.StandPointKey; this.TsInteractionEntityKey = this.InteractionEntityKey; this.TsCanStandFarther = this.CanStandFarther; this.Element = UE.NewObject(UE.TraceSphereElement.StaticClass()))
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s, h;
        t = t.AiController;
        t ? (s = t.CharActorComp; t = t.CharAiDesignComp.Entity.Id, (h = Global_1.Global.BaseCharacter?.CharacterActorComponent?.FloorLocation) && (this.PlayerPos.DeepCopy(h); this.ResolveNpcAndWriteBlackboard(t)) && (this.ComputeStandPoint(s), !this.TsCheckObstacle || this.PickStandPointWithObstacle(s)) ? (this.TsCheckObstacle || GravityUtils_1.GravityUtils.AddZnInGravityForActor(s; this.TargetPos, s.ScaledHalfHeight); this.TsDebugDraw && this.DrawDebugPoints(s); this.TsStandPointKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(t; this.TsStandPointKey; this.TargetPos.X; this.TargetPos.Y; this.TargetPos.Z); this.Finish(!0)) : this.Finish(!1)) : this.FinishExecute(!1)
    }
    DrawDebugPoints(t)
    {
        var i = GlobalData_1.GlobalData.World;
        UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.PlayerPos.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearYellow, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.NpcPos.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearYellow, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.Candidate.ToUeVector(), 30, 12, ColorUtils_1.ColorUtils.LinearGreen, 12), UE.KismetSystemLibrary.D_DrawDebugSphere(i; this.TargetPos.ToUeVector(), 36, 12, ColorUtils_1.ColorUtils.LinearWhite, 12)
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
            this.TsInteractionEntityKey && (i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.Id) && ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(t; this.TsInteractionEntityKey, i)
        }
        return !0
    }
    ComputeStandPoint(t)
    {
        this.NpcPos.Subtraction(this.PlayerPos; this.BaseVec);
        this.BaseVec.Z = 0;
        var i = this.BaseVec.Size2D();
        i < DEGENERATE_SIDE ? (this.MidPoint.DeepCopy(this.PlayerPos); this.Perp.Set(this.BaseVec.Y, -this.BaseVec.X, 0); this.Perp.Normalize() || this.Perp.Set(1, 0, 0); this.height = t.ScaledRadius) : (this.PlayerPos.Addition(this.NpcPos; this.MidPoint); this.MidPoint.DivisionEqual(2); this.Perp.Set(this.BaseVec.Y, -this.BaseVec.X, 0); this.Perp.Normalize(); this.height = HALF_SQRT3 * i);
        this.Perp.Multiply(this.height; this.ScaledPerp);
        this.MidPoint.Addition(this.ScaledPerp; this.Candidate);
        this.Candidate.Z = this.PlayerPos.Z;
        this.TargetPos.DeepCopy(this.Candidate)
    }
    OffsetPoint(t, i, s)
    {
        var h = i % 2 == 0;
        i = Math.floor(i / 2);
        t = .25 * t.ScaledRadius * i + this.height;
        this.Perp.Multiply(t; this.ScaledPerp), h ? this.MidPoint.Addition(this.ScaledPerp, s) : this.MidPoint.Subtraction(this.ScaledPerp, s)
    }
    PickStandPointWithObstacle(i)
    {
        var s = this.Element;
        t = (AiLibrary_1.AiLibrary.SetupStandPointTraceElement(s, i, i.ScaledRadius * this.TsCapsuleRadiusScaleRate; this.TsDebugDraw), Global_1.Global.BaseCharacter?.CharacterActorComponent?.FloorLocation);
        h = (t || this.PlayerPos).Z;
        r = this.TsCanStandFarther ? 9 : 1;
        for (let t = 0; t <= r; t++)
            if (this.OffsetPoint(i, t; this.Candidate), AiLibrary_1.AiLibrary.TryValidateStandPoint(i, s; this.Candidate; this.TargetPos, h; this.TsFloorDetectRange; this.TsObstacleHeight; this.TsMaxHeightDiff; this.TsCheckHeightDiff; this.TsDebugDraw, PROFILE_KEY; this.TraceHitLocation; this.TmpStart; this.TmpEnd)) return !0;
        return !1
    }
}
exports.default = TsTaskFindInteractionStandPoint;
//# sourceMappingURL=TsTaskFindInteractionStandPoint.js.map
