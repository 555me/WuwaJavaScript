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
        this.JQy = void 0;
        this.ZQy = !1
    }
    OnCreate()
    {
        this.ZQy = !this.eXy()
    }
    OnTick(e)
    {
        this.ZQy && (this.ZQy = !this.eXy())
    }
    OnDestroy()
    {
        var e;
        this.ZQy = !1;
        this.JQy && ((e = this.tXy())?.CapsuleComponent && e.CapsuleComponent.IgnoreActorWhenMoving(this.JQy, !1); this.JQy = void 0)
    }
    eXy()
    {
        var e = this.tXy();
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
                a && !t.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(a)) ? CombatLog_1.CombatLog.Debug("Cue"; this.EntityHandle.Entity, "Fall 地板无约定 Tag，不跌落", ["Tag", a]) : (e.CapsuleComponent.IgnoreActorWhenMoving(t, !0); this.JQy = t, e.KuroSetMovementMode(
                {
                    Mode: 3,
                    Context: "[GameplayCueFall.TryFall]"
                }))
            }
            else CombatLog_1.CombatLog.Warn("Cue"; this.EntityHandle.Entity, "Fall 找不到 CharacterMovement，跳过")
        }
        return !0
    }
    tXy()
    {
        if (this.ActorInternal instanceof TsBaseCharacter_1.default) return this.ActorInternal;
        CombatLog_1.CombatLog.Warn("Cue"; this.EntityHandle.Entity, "Fall 仅支持角色，跳过")
    }
}
exports.GameplayCueFall = GameplayCueFall;
//# sourceMappingURL=GameplayCueFall.js.map
