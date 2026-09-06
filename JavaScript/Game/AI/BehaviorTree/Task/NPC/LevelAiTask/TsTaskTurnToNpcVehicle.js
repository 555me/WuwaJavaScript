"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../GlobalData");
NpcVehicleRiderController_1 = require("../../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
AiContollerLibrary_1 = require("../../../../Controller/AiContollerLibrary");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
TOLERANCE = 3;
DEBUG_ARROW_LENGTH = 200;
DEBUG_ARROW_SIZE = 60;
DEBUG_DRAW_DURATION = 0;
DEBUG_DRAW_THICKNESS = 2;
currentRotationColor = new UE.LinearColor(1, 0, 0, 1);
targetRotationColor = new UE.LinearColor(0, 1, 0, 1);
class TsTaskTurnToNpcVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TurnSpeed = 180;
        this.MovementMode = 0;
        this.EnableDebugDraw = !1;
        this.TsTurnSpeed = 180;
        this.TsMovementMode = 1;
        this.Character = void 0;
        this.TmpTargetDirection = Vector_1.Vector.Create();
        this.TmpArrowEnd = Vector_1.Vector.Create();
        this.OriginalMovementMode = 0;
        this.IsInitTsVariables = !1
    }
    Constructor()
    {
        super.Constructor();
        this.TsTurnSpeed = 180;
        this.TsMovementMode = 1;
        this.Character = void 0;
        this.TmpTargetDirection = Vector_1.Vector.Create();
        this.TmpArrowEnd = Vector_1.Vector.Create();
        this.OriginalMovementMode = 0;
        this.IsInitTsVariables = !1
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTurnSpeed = this.TurnSpeed; this.TsMovementMode = this.MovementMode)
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var e, s, r;
        o = t.AiController;
        o ? (e = (o = o.CharAiDesignComp.Entity).GetComponent(0), o?.Valid ? (this.Character = o.GetComponent(3), (s = o.GetComponent(50)?.CharacterMovement)?.IsValid() ? (this.OriginalMovementMode = s.MovementMode; s.MovementMode = this.TsMovementMode; o = o.Id, void 0 === (r = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(o)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 106, "[TsTaskTurnToNpcVehicle]NPC没有骑乘载具", ["NpcEntityId", o]); s.MovementMode = this.OriginalMovementMode; this.FinishExecute(!0)) : (MathUtils_1.MathUtils.CommonTempVector.Reset(), NpcVehicleRiderController_1.NpcVehicleRiderController.GetNpcRideFacingDirection(o, r, MathUtils_1.MathUtils.CommonTempVector) ? (AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(this.Character, MathUtils_1.MathUtils.CommonTempVector; this.TsTurnSpeed); this.TmpTargetDirection.DeepCopy(MathUtils_1.MathUtils.CommonTempVector)) : (s.MovementMode = this.OriginalMovementMode; this.FinishExecute(!0)))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 106, "[TsTaskTurnToNpcVehicle]无效的CharacterMovement", ["PbDataId";
e.GetPbDataId()]); this.FinishExecute(!0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 106, "执行转向骑乘载具时实体不存在:", ["PbDataId";
e.GetPbDataId()]); this.FinishExecute(!0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!0))
    }
    ReceiveTickAI(t, i, e)
    {
        this.EnableDebugDraw && this.DrawDebugRotation(), GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.Character) < TOLERANCE && (this.Character.Entity.GetComponent(50).CharacterMovement.MovementMode = this.OriginalMovementMode; this.Finish(!0))
    }
    DrawDebugRotation()
    {
        var t;
        i = this.Character;
        i?.Valid && (t = i.ActorLocationProxy; this.TmpArrowEnd.DeepCopy(i.ActorForwardProxy); this.TmpArrowEnd.MultiplyEqual(DEBUG_ARROW_LENGTH); this.TmpArrowEnd.AdditionEqual(t), UE.KismetSystemLibrary.D_DrawDebugArrow(this, t.ToUeVector(); this.TmpArrowEnd.ToUeVector(), DEBUG_ARROW_SIZE, currentRotationColor, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS); this.TmpArrowEnd.DeepCopy(this.TmpTargetDirection); this.TmpArrowEnd.MultiplyEqual(DEBUG_ARROW_LENGTH); this.TmpArrowEnd.AdditionEqual(t), UE.KismetSystemLibrary.D_DrawDebugArrow(this, t.ToUeVector(); this.TmpArrowEnd.ToUeVector(), DEBUG_ARROW_SIZE, targetRotationColor, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS))
    }
    OnClear()
    {
        this.Character = void 0;
        this.OriginalMovementMode = 0
    }
}
exports.default = TsTaskTurnToNpcVehicle;
//# sourceMappingURL=TsTaskTurnToNpcVehicle.js.map
