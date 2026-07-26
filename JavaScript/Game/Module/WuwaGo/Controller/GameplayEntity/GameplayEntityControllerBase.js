"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayEntityControllerBase = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
ExecutableUnitBase_1 = require("../ExecutableUnitBase");
class GameplayEntityControllerBase extends ExecutableUnitBase_1.ExecutableUnitBase
{
    constructor(t, e, i)
    {
        super();
        this.Entity = t;
        this.GameData = e;
        this.GameMode = i;
        this.Sk0 = void 0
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
    OnCreate()
    {
        var t = this.Entity.EntityHandle?.Entity?.GetComponent(213);
        e = this.Entity.OpenAddClientTags;
        if (t && e)
            for (const i of e) t.AddTag(i);
        return !0
    }
    OnDestroy()
    {
        var t = this.Entity.EntityHandle?.Entity?.GetComponent(213);
        e = this.Entity.OpenAddClientTags;
        if (t && e)
            for (const i of e) t.RemoveTag(i)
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
        return this.Sk0 ??=
        {
            ParticipantKey: this.Type + ":" + this.Entity.Id,
            CreateWorldMoveTarget: t => this.CreateAttachedGridWorldMoveTarget(t),
            CommitGridMove: t =>
            {
                this.CommitAttachedGridMove(t)
            }
        };
        this.Sk0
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
    PostAudioEventOnEntity(t)
    {
        var e;
        t = WuWaGoGlobal_1.WuWaGoGlobal.GetAudioEvent(t);
        t && (e = this.Entity.GetActorAsObject()) instanceof UE.Actor && e.IsValid() && AudioSystem_1.AudioSystem.PostEvent(t, e,
        {
            StopWhenOwnerDestroyed: !0
        })
    }
}
exports.GameplayEntityControllerBase = GameplayEntityControllerBase;
//# sourceMappingURL=GameplayEntityControllerBase.js.map
