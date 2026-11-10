"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
AiContollerLibrary_1 = require("../../../../Controller/AiContollerLibrary");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
TOLERANCE = 10;
TURN_SPEED = 200;
NEARBY_CHAIR_OFFSET = 70;
MOVE_TO_CHAIR_SPEED = 70;
MOVE_TO_NEARBY_CHAIR_SPEED = 100;
MOVE_TO_CHAIR_DISTANCE_TOLERANCE = 5;
class TsTaskNpcMoveToChair extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.ChairEntityId = 0;
        this.QuickFinish = !1;
        this.MovementMode = 0;
        this.PhaseInternal = 0;
        this.IsExecuteMoveNearby = !1;
        this.IsExecuteMoveClose = !1;
        this.IsExecuteTurnTo = !1;
        this.IsPossessed = !1;
        this.Entity = void 0;
        this.Character = void 0;
        this.MoveComp = void 0;
        this.ChairController = void 0;
        this.IsInitTsVariables = !1;
        this.TsChairEntityId = 0;
        this.TsQuickFinish = !1;
        this.ChairNearbyPos = void 0;
        this.ChairSitPos = void 0;
        this.TempVec = void 0;
        this.TempRotator = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.MovementMode = 0;
        this.PhaseInternal = 0;
        this.IsExecuteMoveNearby = !1;
        this.IsExecuteMoveClose = !1;
        this.IsExecuteTurnTo = !1;
        this.IsPossessed = !1;
        this.Entity = void 0;
        this.Character = void 0;
        this.MoveComp = void 0;
        this.ChairController = void 0;
        this.IsInitTsVariables = !1;
        this.TsChairEntityId = 0;
        this.TsQuickFinish = !1;
        this.ChairNearbyPos = void 0;
        this.ChairSitPos = void 0;
        this.TempVec = void 0;
        this.TempRotator = void 0
    }
    get Phase()
    {
        return this.PhaseInternal
    }
    set Phase(i)
    {
        this.PhaseInternal !== i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[TsTaskNpcMoveToChair] 切换阶段", ["Phase", i]); this.PhaseInternal = i)
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsChairEntityId = this.ChairEntityId; this.TsQuickFinish = this.QuickFinish; this.ChairNearbyPos = Vector_1.Vector.Create(); this.ChairSitPos = Vector_1.Vector.Create(); this.TempVec = Vector_1.Vector.Create(); this.TempRotator = Rotator_1.Rotator.Create())
    }
    ReceiveExecuteAI(i, t)
    {
        this.InitTsVariables();
        var s;
        h = i.AiController;
        h ? (this.Entity = h.CharAiDesignComp.Entity; this.Character = this.Entity.GetComponent(3); this.MoveComp = this.Entity.GetComponent(51); this.MoveComp?.CharacterMovement?.IsValid() ? (h = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.TsChairEntityId); this.ChairController = h?.Entity?.GetComponent(219)?.GetSubEntityInteractLogicController(); this.ChairController && this.ChairController.IsSceneInteractionLoadCompleted() ? (this.ChairController.Possess(this.Entity); this.ChairController.IgnoreCollision(); this.IsPossessed = !0; this.TsQuickFinish ? (h = this.Character.ActorLocationProxy; s = this.ChairController.GetSitLocation(); this.ChairSitPos.Set(s.X, s.Y, h.Z); s = this.ChairController.GetForwardDirection(), MathUtils_1.MathUtils.VectorToRotator(s; this.TempRotator); this.Character.SetActorLocationAndRotation(this.ChairSitPos.ToUeVector(); this.TempRotator.ToUeRotator(), "TsTaskNpcMoveToChair.QuickFinish"); this.Character.ClearInput(!0); this.Character.SetInputFacing(s); this.ReleaseChair(); this.FinishExecute(!0)) : this.Phase = 1) : this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskNpcMoveToChair]MoveComp不合法", ["Type";
i.GetClass().GetName()], ["PbDataId";
this.Character.CreatureData.GetPbDataId()]); this.FinishExecute(!0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
i.GetClass().GetName()]); this.FinishExecute(!0))
    }
    ReceiveTickAI(i, t, s)
    {
        if (this.TsQuickFinish) this.FinishExecute(!0);
        else switch (this.Phase)
        {
            case 1:
                this.Phase = 2;
                break;
            case 2:
                this.ExecuteMoveNearby();
                break;
            case 3:
                this.ExecuteMoveClose();
                break;
            case 4:
                this.ExecuteTurnTo();
                break;
            case 5:
                this.ReleaseChair();
                this.Finish(!0);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskNpcMoveToChair] 阶段切换出错", ["CurPhase";
this.Phase])
        }
    }
    OnAbort()
    {
        2 === this.Phase || 3 === this.Phase ? this.MoveComp?.StopMoveNew() : 4 === this.Phase && this.Character?.ClearInput();
        this.ReleaseChair()
    }
    OnClear()
    {
        this.Character = void 0;
        this.MovementMode = 0;
        this.IsExecuteMoveNearby = !1;
        this.IsExecuteMoveClose = !1;
        this.IsExecuteTurnTo = !1
    }
    ReleaseChair()
    {
        this.IsPossessed && this.ChairController && (this.ChairController.ResetCollision(); this.ChairController.UnPossess(this.Entity); this.IsPossessed = !1)
    }
    ExecuteMoveNearby()
    {
        var i;
        this.IsExecuteMoveNearby || (this.IsExecuteMoveNearby = !0; i = this.ChairController.GetSitLocation(); this.ChairController.GetForwardDirection().Multiply(NEARBY_CHAIR_OFFSET; this.ChairNearbyPos); this.ChairNearbyPos.AdditionEqual(i); i = {
            Points: [
            {
                Index: 0,
                Position: this.ChairNearbyPos,
                MoveState: IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: MOVE_TO_NEARBY_CHAIR_SPEED
            }],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
            Callback: i =>
            {
                this.MoveComp?.StopMoveNew();
                this.Phase = 3
            },
            ReturnFalseWhenNavigationFailed: !1
        }; this.MoveComp.MoveAlongPath(i))
    }
    ExecuteMoveClose()
    {
        var i, t;
        this.IsExecuteMoveClose || (this.IsExecuteMoveClose = !0; i = this.Character.ActorLocationProxy; t = this.ChairController.GetSitLocation(); this.ChairSitPos.Set(t.X, t.Y, i.Z); t = {
            Points: [
            {
                Index: 0,
                Position: this.ChairSitPos,
                MoveState: IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: MOVE_TO_CHAIR_SPEED
            }],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
            Callback: i =>
            {
                this.MoveComp?.StopMoveNew();
                this.Phase = 4
            },
            ReturnFalseWhenNavigationFailed: !1
        }; this.MoveComp.MoveAlongPath(t))
    }
    ExecuteTurnTo()
    {
        GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.Character) < TOLERANCE ? (this.MoveComp.CharacterMovement.MovementMode = this.MovementMode; this.Phase = 5) : this.IsExecuteTurnTo || (this.IsExecuteTurnTo = !0; this.ChairController.GetForwardDirection().Multiply(200; this.TempVec); this.TempVec.AdditionEqual(this.ChairNearbyPos); this.MovementMode = this.MoveComp.CharacterMovement.MovementMode; this.MoveComp.CharacterMovement.MovementMode = 1, AiContollerLibrary_1.AiControllerLibrary.TurnToTarget(this.Character; this.TempVec, TURN_SPEED))
    }
}
exports.default = TsTaskNpcMoveToChair;
//# sourceMappingURL=TsTaskNpcMoveToChair.js.map
