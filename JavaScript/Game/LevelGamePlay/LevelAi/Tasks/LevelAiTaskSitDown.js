"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelAiTaskSitDown = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelAiTask_1 = require("../LevelAiTask"),
    LevelAiTaskMoveTo_1 = require("./LevelAiTaskMoveTo"),
    LevelAiTaskSetItemCollision_1 = require("./LevelAiTaskSetItemCollision"),
    LevelAiTaskSuccess_1 = require("./LevelAiTaskSuccess"),
    LevelAiTaskTurnAndPlayMontage_1 = require("./LevelAiTaskTurnAndPlayMontage"),
    NEARBY_CHAIR_OFFSET = 100,
    MOVE_TO_NEARBY_CHAIR_SPEED = 100,
    MOVE_TO_CHAIR_SPEED = 70;
class LevelAiTaskSitDown extends LevelAiTask_1.LevelAiTask {
    constructor() {
        super(...arguments), this.CanRecordPlanProgress = !1, this.Cost = 0, this.gU = !1, this.jTe = void 0
    }
    MakePlanExpansions(e, i) {
        this.PrintDescription("Sit Down Task Make Plan Expansions", ["LevelIndex", e.CurrentLevelIndex], [
            "StepIndex", e.CurrentStepIndex
        ]), this.gU || this.Init(), this.CreatePlanSteps(e, i.MakeCopy())
    }
    Init() {
        if (!this.gU) {
            var e = this.Params;
            if (e) switch (e.Option.Type) {
                case IAction_1.ENpcLeisureInteract.SitDown:
                    this.I0m(e.Option);
                    break;
                case IAction_1.ENpcLeisureInteract.Swing:
                    this.T0m(e.Option);
                    break;
                case IAction_1.ENpcLeisureInteract.SwingGetUp:
                    this.b0m(e.Option)
            }
        }
    }
    T0m(e) {
        (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetNpcId)
            ?.Entity)
        ?.GetComponent(336)
            ?.StartSwing(e.SwingDa, e.EntityId, e.SkipSitDown)
    }
    b0m(e) {
        (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetNpcId)
            ?.Entity)
        ?.GetComponent(336)
            ?.ExitLoopSwing()
    }
    I0m(e) {
        var i = e.PosEntityId;
        if (this.jTe = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i), this.jTe) {
            var t = this.jTe.Entity.GetComponent(213);
            if (t) {
                var t = t.GetSubEntityInteractLogicController(),
                    s = this.CreatureDataComponent.Entity.GetComponent(1),
                    o = this.CreatureDataComponent.GetPbDataId(),
                    a = new LevelAiTaskSuccess_1.LevelAiTaskSuccess,
                    n = (a.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description),
                        t.Possess(this.CreatureDataComponent.Entity), t.GetSitLocation()),
                    r = t.GetForwardDirection(),
                    _ = Vector_1.Vector.Create(),
                    h = Vector_1.Vector.Create(),
                    _ = (r.Multiply(NEARBY_CHAIR_OFFSET, _), n.Addition(_, h), new LevelAiTaskMoveTo_1
                        .LevelAiTaskMoveTo),
                    l = (_.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description +
                            " Move To Nearby Chair Location: " + h.ToString()), _.Target = Vector_1.Vector
                        .Create(), _.Target.DeepCopy(h), _.MoveState = 1, _.MoveSpeed =
                        MOVE_TO_NEARBY_CHAIR_SPEED, a.NextNodes.push(_), new LevelAiTaskSetItemCollision_1
                        .LevelAiTaskSetItemCollision),
                    _ = (l.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description +
                            " Ignore Actor Collision"), l.ItemEntity = this.jTe, l.IsIgnore = !0, _.NextNodes
                        .push(l), s.ActorLocationProxy),
                    s = Vector_1.Vector.Create(n.X, n.Y, _.Z),
                    n = new LevelAiTaskMoveTo_1.LevelAiTaskMoveTo,
                    _ = (n.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description +
                            " Move To Interact Location: " + s.ToString()), n.Target = Vector_1.Vector.Create(),
                        n.Target.DeepCopy(s), n.MoveState = 1, n.MoveSpeed = MOVE_TO_CHAIR_SPEED, l.NextNodes
                        .push(n), Vector_1.Vector.Create()),
                    s = Vector_1.Vector.Create(),
                    l = (r.Multiply(200, s), h.Addition(s, _), {
                        EntityId: o,
                        Pos: _,
                        MontageId: e.MontageId.MontageId,
                        IsAbpMontage: e.MontageId.IsAbp,
                        LoopDuration: e.Duration
                    }),
                    r = new LevelAiTaskTurnAndPlayMontage_1.LevelAiTaskTurnAndPlayMontage,
                    s = (r.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description +
                        " Turn To Chair And Play Sit Down Montage", l), n.NextNodes.push(r), t.UnPossess(
                        this.CreatureDataComponent.Entity), new LevelAiTaskMoveTo_1.LevelAiTaskMoveTo),
                    A = (s.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description +
                            " Move Back To Nearby Chair Location: " + h.ToString()), s.Target = Vector_1.Vector
                        .Create(), s.Target.DeepCopy(h), s.MoveState = 1, s.MoveSpeed = MOVE_TO_CHAIR_SPEED, r
                        .NextNodes.push(s), new LevelAiTaskSetItemCollision_1.LevelAiTaskSetItemCollision);
                if (A.Serialize(this.CharacterPlanComponent, this.CreatureDataComponent, this.Description +
                        " Reset Actor Collision"), A.ItemEntity = this.jTe, A.IsIgnore = !1, s.NextNodes.push(
                    A), this.NextNodes.length) {
                    for (const v of this.NextNodes) A.NextNodes.push(v);
                    this.NextNodes.length = 0
                }
                this.NextNodes.push(a), this.gU = !0
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 50,
                `[LevelAiTaskSitDown] Item Entity ${i} has no PawnInteractNewComponent`)
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelAi", 50,
            "[LevelAiTaskSitDown] Cannot Find Corresponding Item Entity for: " + i)
    }
}
exports.LevelAiTaskSitDown = LevelAiTaskSitDown;
//# sourceMappingURL=LevelAiTaskSitDown.js.map
