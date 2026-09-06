"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateVisionCounterAttack extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.对策设置 = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, s)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity)?.Valid && (e = t.GetComponent(230)?.CreateAnimNotifyContent(e.GetName(); this.exportIndex), (t = t.GetComponent(69))?.SetCounterAttackAnsInfo(e; this.exportIndex), t?.SetVisionCounterAttackInfo(this.对策设置), t?.SetCounterAttackEndTime(s), !0)
    }
    K2_NotifyEnd(t, e)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity)?.Valid && (t.GetComponent(69)?.VisionCounterAttackEnd(), !0)
    }
    GetNotifyName()
    {
        return "幻象弹反"
    }
}
exports.default = TsAnimNotifyStateVisionCounterAttack;
//# sourceMappingURL=TsAnimNotifyStateVisionCounterAttack.js.map
