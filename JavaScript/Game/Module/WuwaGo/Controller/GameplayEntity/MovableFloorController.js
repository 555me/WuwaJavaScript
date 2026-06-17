"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MovableFloorController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
WuWaGoActorMoveHelper_1 = require("../../Movement/WuWaGoActorMoveHelper");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class MovableFloorController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    get _00()
    {
        return this.Entity
    }
    OnCreate()
    {
        return this.RegisterAttachedGridMoveParticipant(), !0
    }
    OnDestroy()
    {
        this.Qp0();
        this.UnregisterAttachedGridMoveParticipant()
    }
    async OnExecuteAction()
    {
        await Promise.resolve()
    }
    CreateMoveRequest()
    {
        if (this._00.NeedMove)
        {
            var e = this.GameMode.GetGridControllerById(this.Entity.StandGridId);
            if (e)
            {
                var t = this._00.GetTargetCoordinate();
                if (t) return {
                    Controller: this,
                    RelocationRequest: e.CreateRelocationRequest(t)
                };
                Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板目标坐标不存在", ["entityId";
this.Entity.Id])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板关联GridController不存在", ["entityId";
this.Entity.Id]);
            this._00.CancelPendingMove()
        }
    }
    FinishMoveRequest()
    {
        this._00.FinishMove()
    }
    CancelPendingMove()
    {
        this._00.CancelPendingMove()
    }
    Qp0()
    {
        var e = this._00.GetInitialCoordinate();
        if (e)
        {
            var t = this.GameData;
            o = this.GameMode.GetGridControllerById(this.Entity.StandGridId);
            if (o)
            {
                var r = o.Grid;
                if (!r.Coordinate.Equals(e))
                {
                    var i = o.CreateRelocationRequest(e);
                    o = t.OriginTransform;
                    o && WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.SnapMoveTargetsByGridCoordinateDelta(o, i.StartCoordinate, e, i.GridController.BuildWorldMoveTargets(i)), t.RelocateGridKey(r, e);
                    for (const s of i.Participants) s.CommitGridMove?.(i);
                    t.RebuildAllGridLinks()
                }
            }
            this._00.ResetToInitialState()
        }
    }
}
exports.MovableFloorController = MovableFloorController;
//# sourceMappingURL=MovableFloorController.js.map
