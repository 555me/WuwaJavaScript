"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelAiTaskSitDown = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../../NewWorld/Character/Common/CharacterNameDefines");
LevelAiTask_1 = require("../LevelAiTask");
LevelAiTaskMoveTo_1 = require("./LevelAiTaskMoveTo");
LevelAiTaskSetItemCollision_1 = require("./LevelAiTaskSetItemCollision");
LevelAiTaskSuccess_1 = require("./LevelAiTaskSuccess");
LevelAiTaskTurnAndPlayMontage_1 = require("./LevelAiTaskTurnAndPlayMontage");
NEARBY_CHAIR_OFFSET = 100;
MOVE_TO_NEARBY_CHAIR_SPEED = 100;
MOVE_TO_CHAIR_SPEED = 70;
class LevelAiTaskSitDown extends LevelAiTask_1.LevelAiTask
{
    constructor()
    {
        super(...arguments);
        this.CanRecordPlanProgress = !1;
        this.Cost = 0;
        this.gU = !1;
        this.jTe = void 0;
        this.FGy = !1
    }
    MakePlanExpansions(e, i)
    {
        this.PrintDescription("Sit Down Task Make Plan Expansions", ["LevelIndex", e.CurrentLevelIndex], ["StepIndex", e.CurrentStepIndex]);
        this.gU || this.Init();
        this.CreatePlanSteps(e, i.MakeCopy())
    }
    Init()
    {
        if (!this.gU)
        {
            var e = this.Params;
            if (e) switch (this.NotifyTick = !1; this.NotifyTaskFinished = !1, e.Option.Type)
            {
                case IAction_1.ENpcLeisureInteract.SitDown:
                    this.I0m(e.Option);
                    this.NotifyTick = this.FGy;
                    this.NotifyTaskFinished = this.FGy;
                    break;
                case IAction_1.ENpcLeisureInteract.Swing:
                    this.T0m(e.Option);
                    break;
                case IAction_1.ENpcLeisureInteract.SwingGetUp:
                    this.b0m(e.Option)
            }
        }
    }
    T0m(e)
    {
        (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetNpcId)?.Entity)?.GetComponent(343)?.StartSwing(e.SwingDa, e.EntityId, e.SkipSitDown)
    }
    b0m(e)
    {
        (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetNpcId)?.Entity)?.GetComponent(343)?.ExitLoopSwing()
    }
    I0m(e)
    {
        var i = e.PosEntityId;
        if (this.jTe = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i); this.jTe)
        {
            var t = this.jTe.Entity.GetComponent(219);
            if (t)
            {
                t = t.GetSubEntityInteractLogicController();
                if (t && t.IsSceneInteractionLoadCompleted())
                {
                    var s = this.CreatureDataComponent.Entity.GetComponent(1);
                    o = this.CreatureDataComponent.GetPbDataId();
                    r = new LevelAiTaskSuccess_1.LevelAiTaskSuccess;
                    a = (r.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description), t.Possess(this.CreatureDataComponent.Entity); t.GetSitLocation());
                    n = t.GetForwardDirection();
                    h = Vector_1.Vector.Create();
                    _ = Vector_1.Vector.Create();
                    h = (n.Multiply(NEARBY_CHAIR_OFFSET, h), a.Addition(h, _), new LevelAiTaskMoveTo_1.LevelAiTaskMoveTo);
                    l = (h.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description + " Move To Nearby Chair Location: " + _.ToString()); h.Target = Vector_1.Vector.Create(), h.Target.DeepCopy(_); h.MoveState = 1; h.MoveSpeed = MOVE_TO_NEARBY_CHAIR_SPEED, r.NextNodes.push(h), new LevelAiTaskSetItemCollision_1.LevelAiTaskSetItemCollision);
                    h = (l.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description + " Ignore Actor Collision"); l.ItemEntity = this.jTe; l.IsIgnore = !0, h.NextNodes.push(l), s.ActorLocationProxy);
                    s = Vector_1.Vector.Create(a.X, a.Y, h.Z);
                    a = new LevelAiTaskMoveTo_1.LevelAiTaskMoveTo;
                    h = (a.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description + " Move To Interact Location: " + s.ToString()); a.Target = Vector_1.Vector.Create(), a.Target.DeepCopy(s); a.MoveState = 1; a.MoveSpeed = MOVE_TO_CHAIR_SPEED, l.NextNodes.push(a), Vector_1.Vector.Create());
                    s = Vector_1.Vector.Create();
                    l = (n.Multiply(200, s), _.Addition(s, h),
                    {
                        EntityId: o,
                        Pos: h,
                        MontageId: e.MontageId.MontageId,
                        IsAbpMontage: e.MontageId.IsAbp,
                        LoopDuration: e.Duration
                    });
                    n = new LevelAiTaskTurnAndPlayMontage_1.LevelAiTaskTurnAndPlayMontage;
                    s = (n.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description + " Turn To Chair And Play Sit Down Montage", l), a.NextNodes.push(n), t.UnPossess(this.CreatureDataComponent.Entity), new LevelAiTaskMoveTo_1.LevelAiTaskMoveTo);
                    A = (s.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description + " Move Back To Nearby Chair Location: " + _.ToString()); s.Target = Vector_1.Vector.Create(), s.Target.DeepCopy(_); s.MoveState = 1; s.MoveSpeed = MOVE_TO_CHAIR_SPEED, n.NextNodes.push(s), new LevelAiTaskSetItemCollision_1.LevelAiTaskSetItemCollision);
                    if (A.Serialize(this.CharacterPlanComponent; this.CreatureDataComponent; this.Description + " Reset Actor Collision"); A.ItemEntity = this.jTe; A.IsIgnore = !1, s.NextNodes.push(A); this.NextNodes.length)
                    {
                        for (const c of this.NextNodes) A.NextNodes.push(c);
                        this.NextNodes.length = 0
                    }
                    this.NextNodes.push(r);
                    this.gU = !0;
                    this.FGy = this.jTe.Entity?.GetComponent(371)?.HasCustomType("Chair") ?? !1
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, `[LevelAiTaskSitDown] Item Entity ${i} has no PawnInteractNewComponent`)
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelAi", 51, "[LevelAiTaskSitDown] Cannot Find Corresponding Item Entity for: " + i)
    }
    TickTask(e)
    {
        super.TickTask(e);
        this.FGy && (e = this.CreatureDataComponent.Entity.GetComponent(196)?.GetAnimInstance()?.GetCurveValue(CharacterNameDefines_1.CharacterNameDefines.SEAT_MORPH) ?? 0, ControllerHolder_1.ControllerHolder.AnimController.SetSeatMorph(this.jTe.Entity; this.CreatureDataComponent.Entity.Id, e))
    }
    OnTaskFinished(e)
    {
        super.OnTaskFinished(e);
        this.FGy && (this.FGy = !1; this.jTe?.Entity) && ControllerHolder_1.ControllerHolder.AnimController.SetSeatMorph(this.jTe.Entity; this.CreatureDataComponent.Entity.Id, 0)
    }
}
exports.LevelAiTaskSitDown = LevelAiTaskSitDown;
//# sourceMappingURL=LevelAiTaskSitDown.js.map
