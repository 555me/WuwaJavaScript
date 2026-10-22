"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateGoThrough extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FirstGoThroughPriority = -1;
        this.SecondHitPriority = -1;
        this.LeftTime = 0;
        this.IsEnd = !1
    }
    Constructor()
    {
        super.Constructor();
        this.LeftTime = 0;
        this.IsEnd = !1
    }
    K2_NotifyBegin(t, s, e)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && ((t = t.CharacterMovement) && (0 < this.FirstGoThroughPriority && (t.GoThroughPriority = this.FirstGoThroughPriority); t.GoThroughLower = !0); this.LeftTime = Math.max(.5 * e, e - .1), !0)
    }
    K2_NotifyTick(t, s, e)
    {
        return 0 < this.LeftTime && (this.LeftTime -= e);
        this.LeftTime <= 0 && !this.IsEnd && (e = t.GetOwner()) instanceof TsBaseCharacter_1.default && (e.CharacterMovement.GoThroughLower = !1, 0 < this.SecondHitPriority) && (e.CharacterMovement.HitPriority = this.SecondHitPriority), !0
    }
    K2_NotifyEnd(t, s)
    {
        var e;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (this.IsEnd = !0, (e = t.CharacterMovement) && (e.GoThroughLower = !1; t.GetEntityNoBlueprint()?.GetComponent(51)?.ResetHitPriorityAndGoThrough()), !0)
    }
    GetNotifyName()
    {
        return "移动时设置穿人优先级"
    }
}
exports.default = TsAnimNotifyStateGoThrough;
//# sourceMappingURL=TsAnimNotifyStateGoThrough.js.map
