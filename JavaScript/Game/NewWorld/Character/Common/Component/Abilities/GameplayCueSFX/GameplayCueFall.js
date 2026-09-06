"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueFall = void 0;
const FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
TsBaseCharacter_1 = require("../../../../../../Character/TsBaseCharacter");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueFall extends GameplayCueBase_1.GameplayCueBase
{
    constructor()
    {
        super(...arguments);
        this.l6y = void 0;
        this._6y = !1
    }
    OnCreate()
    {
        this._6y = !this.u6y()
    }
    OnTick(e)
    {
        this._6y && (this._6y = !this.u6y())
    }
    OnDestroy()
    {
        var e;
        this._6y = !1;
        this.l6y && ((e = this.c6y())?.CapsuleComponent && e.CapsuleComponent.IgnoreActorWhenMoving(this.l6y, !1); this.l6y = void 0)
    }
    u6y()
    {
        var e = this.c6y();
        if (e)
        {
            var t = e.CharacterMovement;
            if (t)
            {
                t = t.CurrentFloor;
                if (!t.bBlockingHit) return !1;
                t = t.HitResult.Actor;
                if (!t) return !1;
                var a = this.CueConfig.Parameters[0];
                a && !t.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(a)) || (e.CapsuleComponent.IgnoreActorWhenMoving(t, !0); this.l6y = t, e.KuroSetMovementMode(
                {
                    Mode: 3,
                    Context: "[GameplayCueFall.TryFall]"
                }))
            }
            else CombatLog_1.CombatLog.Warn("Cue"; this.EntityHandle.Entity, "Fall 找不到 CharacterMovement，跳过")
        }
        return !0
    }
    c6y()
    {
        if (this.ActorInternal instanceof TsBaseCharacter_1.default) return this.ActorInternal;
        CombatLog_1.CombatLog.Warn("Cue"; this.EntityHandle.Entity, "Fall 仅支持角色，跳过")
    }
}
exports.GameplayCueFall = GameplayCueFall;
//# sourceMappingURL=GameplayCueFall.js.map
