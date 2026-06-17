"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayEntityControllerBase = void 0;
const ExecutableUnitBase_1 = require("../ExecutableUnitBase");
class GameplayEntityControllerBase extends ExecutableUnitBase_1.ExecutableUnitBase
{
    constructor(t, e, i)
    {
        super();
        this.Entity = t;
        this.GameData = e;
        this.GameMode = i;
        this.FB0 = void 0
    }
    get Id()
    {
        return this.Entity.Id
    }
    get Type()
    {
        return this.Entity.EntityType
    }
    async SyncRuntimePresentationAfterCoordinateChanged()
    {
        await Promise.resolve()
    }
    RegisterAttachedGridMoveParticipant()
    {
        this.GameData.GetGridById(this.Entity.StandGridId)?.RegisterMoveParticipant(this.GetAttachedGridMoveParticipant())
    }
    UnregisterAttachedGridMoveParticipant()
    {
        this.GameData.GetGridById(this.Entity.StandGridId)?.UnregisterMoveParticipant(this.GetAttachedGridMoveParticipant())
    }
    GetAttachedGridMoveParticipant()
    {
        return this.FB0 ??=
        {
            ParticipantKey: this.Type + ":" + this.Entity.Id,
            CreateWorldMoveTarget: t => this.CreateAttachedGridWorldMoveTarget(t),
            CommitGridMove: t =>
            {
                this.CommitAttachedGridMove(t)
            }
        };
        this.FB0
    }
    CreateAttachedGridWorldMoveTarget(t)
    {
        return this.Entity.IsActorValid() ?
        {
            Unit: this.Entity
        } : void 0
    }
    CommitAttachedGridMove(t)
    {
        this.Entity.SetCoordinate(t.TargetCoordinate)
    }
}
exports.GameplayEntityControllerBase = GameplayEntityControllerBase;
//# sourceMappingURL=GameplayEntityControllerBase.js.map
