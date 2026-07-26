"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSetCollisionLv extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.HitPriority = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, s)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t.CharacterMovement.HitPriority = this.HitPriority, !(this.HitPriority = 0))
    }
    K2_NotifyEnd(t, e)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t.CharacterMovement.HitPriority = this.HitPriority, !0)
    }
}
exports.default = TsAnimNotifyStateSetCollisionLv;
//# sourceMappingURL=TsAnimNotifyStateSetCollisionLv.js.map
