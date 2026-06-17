"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElevatorMoveStrategyBase = exports.ElevatorContext = void 0;
class ElevatorContext
{
    constructor()
    {
        this.EntityConfigId = void 0;
        this.CurFloor = 1;
        this.TargetFloor = 0;
        this.State = 0;
        this.IsAnnular = !1;
        this.MaxSpeed = void 0;
        this.UniformMovement = void 0;
        this.DelayMoveTime = void 0
    }
}
exports.ElevatorContext = ElevatorContext;
class ElevatorMoveStrategyBase
{
    OnEnterMovePhase()
    {}
    PrepareMoveToFloor(e)
    {
        e()
    }
    OnBeforeEnterMoving()
    {
        return !0
    }
    OnClear()
    {}
}
exports.ElevatorMoveStrategyBase = ElevatorMoveStrategyBase;
//# sourceMappingURL=IElevatorMoveStrategy.js.map
