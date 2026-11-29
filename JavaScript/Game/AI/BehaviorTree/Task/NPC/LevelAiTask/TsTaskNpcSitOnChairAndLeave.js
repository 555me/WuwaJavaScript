"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
NEARBY_CHAIR_OFFSET = 70;
MOVE_TO_CHAIR_SPEED = 70;
MOVE_TO_CHAIR_DISTANCE_TOLERANCE = 5;
MODEL_BUFFER_SMOOTH_TIME = 200;
class TsTaskNpcSitOnChairAndLeave extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.ChairEntityId = 0;
        this.MontagePath = "";
        this.LoopDuration = 0;
        this.RepeatTimes = 0;
        this.EndOnBlendOut = !1;
        this.SkipLeave = !1;
        this.PlayingMontage = -1;
        this.PhaseInternal = 0;
        this.IsExecutePlayMontage = !1;
        this.IsExecuteMoveAway = !1;
        this.IsPossessed = !1;
        this.Entity = void 0;
        this.Character = void 0;
        this.MoveComp = void 0;
        this.AnimComp = void 0;
        this.ChairController = void 0;
        this.IsInitTsVariables = !1;
        this.TsChairEntityId = 0;
        this.TsMontagePath = "";
        this.TsLoopDuration = 0;
        this.TsRepeatTimes = 0;
        this.TsEndOnBlendOut = !1;
        this.TsSkipLeave = !1;
        this.ChairNearbyPos = void 0;
        this.ChairSitPos = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.PlayingMontage = -1;
        this.PhaseInternal = 0;
        this.IsExecutePlayMontage = !1;
        this.IsExecuteMoveAway = !1;
        this.IsPossessed = !1;
        this.Entity = void 0;
        this.Character = void 0;
        this.MoveComp = void 0;
        this.AnimComp = void 0;
        this.ChairController = void 0;
        this.IsInitTsVariables = !1;
        this.TsChairEntityId = 0;
        this.TsMontagePath = "";
        this.TsLoopDuration = 0;
        this.TsRepeatTimes = 0;
        this.TsEndOnBlendOut = !1;
        this.TsSkipLeave = !1;
        this.ChairNearbyPos = void 0;
        this.ChairSitPos = void 0
    }
    get Phase()
    {
        return this.PhaseInternal
    }
    set Phase(t)
    {
        this.PhaseInternal !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[TsTaskNpcSitOnChairAndLeave] 切换阶段", ["Path";
this.MontagePath], ["Phase", t]); this.PhaseInternal = t)
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsChairEntityId = this.ChairEntityId; this.TsMontagePath = this.MontagePath; this.TsLoopDuration = this.LoopDuration; this.TsRepeatTimes = this.RepeatTimes; this.TsEndOnBlendOut = this.EndOnBlendOut; this.TsSkipLeave = this.SkipLeave; this.ChairNearbyPos = Vector_1.Vector.Create(); this.ChairSitPos = Vector_1.Vector.Create())
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s;
        h = t.AiController;
        h ? (this.Entity = h.CharAiDesignComp.Entity; this.Character = this.Entity.GetComponent(3); this.MoveComp = this.Entity.GetComponent(51); this.AnimComp = this.Entity.GetComponent(196); this.MoveComp?.CharacterMovement?.IsValid() ? (h = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.TsChairEntityId); this.ChairController = h?.Entity?.GetComponent(221)?.GetSubEntityInteractLogicController(); this.ChairController && this.ChairController.IsSceneInteractionLoadCompleted() ? "" === this.TsMontagePath ? (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskNpcSitOnChairAndLeave]无效的Montage路径", ["Type";
t.GetClass().GetName()], ["PbDataId";
this.Character.CreatureData.GetPbDataId()]); this.FinishExecute(!0)) : (this.ChairController.Possess(this.Entity); this.ChairController.IgnoreCollision(); this.IsPossessed = !0; h = this.Character.ActorLocationProxy; s = this.ChairController.GetSitLocation(); this.ChairSitPos.Set(s.X, s.Y, h.Z); this.ChairController.GetForwardDirection().Multiply(NEARBY_CHAIR_OFFSET; this.ChairNearbyPos); this.ChairNearbyPos.AdditionEqual(s); this.Phase = 1) : this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskNpcSitOnChairAndLeave]MoveComp不合法", ["Type";
t.GetClass().GetName()], ["PbDataId";
this.Character.CreatureData.GetPbDataId()]); this.FinishExecute(!0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!0))
    }
    ReceiveTickAI(t, i, s)
    {
        switch (this.Phase)
        {
            case 1:
                this.Phase = 2;
                break;
            case 2:
                this.ExecutePlayMontage();
                break;
            case 3:
                this.ExecuteMoveAway();
                break;
            case 4:
                this.ReleaseChair();
                this.Finish(!0);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[TsTaskNpcSitOnChairAndLeave] 阶段切换出错", ["CurPhase";
this.Phase])
        }
    }
    OnAbort()
    {
        var t;
        3 === this.Phase ? this.MoveComp?.StopMoveNew() : 2 === this.Phase && (t = this.Entity?.GetComponent(53), -1 !== this.PlayingMontage) && (t?.VolatileMontageStopByLoad(3; this.PlayingMontage, 0); this.PlayingMontage = -1);
        this.ReleaseChair()
    }
    OnClear()
    {
        this.Character = void 0;
        this.IsExecutePlayMontage = !1;
        this.IsExecuteMoveAway = !1
    }
    ReleaseChair()
    {
        this.IsPossessed && this.ChairController && (this.ChairController.ResetCollision(); this.ChairController.UnPossess(this.Entity); this.IsPossessed = !1)
    }
    ExecutePlayMontage()
    {
        var t;
        this.IsExecutePlayMontage || (this.IsExecutePlayMontage = !0; this.AnimComp?.SetLocationAndRotatorWithModelBuffer(this.ChairSitPos.ToUeVector(); this.Character.ActorRotationProxy.ToUeRotator(), MODEL_BUFFER_SMOOTH_TIME, "TsTaskNpcSitOnChairAndLeave.ExecutePlayMontage"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 6, "[TsTaskNpcSitOnChairAndLeave] ExecutePlayMontage", ["montagePath";
this.TsMontagePath], ["endonBlendOut";
this.TsEndOnBlendOut], ["skipLeave";
this.TsSkipLeave], ["loopDuration";
this.TsLoopDuration], ["repeatTimes";
this.TsRepeatTimes]); t = this.Entity.GetComponent(53); this.PlayingMontage = t.VolatileMontagePlayByLoad(3; this.TsMontagePath, void 0, void 0; t =>
        {
            t ? this.Phase = this.TsSkipLeave ? 4 : 3 : this.FinishExecute(!0)
        }; this.TsLoopDuration; this.TsRepeatTimes, !1, !1; this.TsEndOnBlendOut))
    }
    ExecuteMoveAway()
    {
        var t;
        this.IsExecuteMoveAway || (this.IsExecuteMoveAway = !0; t = {
            Points: [
            {
                Index: 0,
                Position: this.ChairNearbyPos,
                MoveState: IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: MOVE_TO_CHAIR_SPEED
            }],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
            Callback: t =>
            {
                this.MoveComp.StopMoveNew();
                this.Phase = 4
            },
            ReturnFalseWhenNavigationFailed: !1
        }; this.MoveComp.MoveAlongPath(t))
    }
}
exports.default = TsTaskNpcSitOnChairAndLeave;
//# sourceMappingURL=TsTaskNpcSitOnChairAndLeave.js.map
