"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Protocol_1 = require("../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
CharacterAttributeTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
MIN_JUMP_UP_RATE = .3;
MAX_JUMP_UP_RATE = 1;
class TsAnimNotifyStateSetRootMotionScale extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Tag = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, r)
    {
        var o, a;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(o = t.CharacterActorComponent)?.Valid && !(o.GetSequenceBinding() || !o.IsAutonomousProxy || !o.Entity.GetComponent(227)?.HasTag(this.Tag.TagId) || (-451106150 === this.Tag?.TagId && (a = (a = o.Entity.GetComponent(191)) ? a.GetCurrentValue(Protocol_1.Aki.Protocol.Vks.jIm) / CharacterAttributeTypes_1.PER_TEN_THOUSAND : 1; t.SetAnimRootMotionTranslationScale(a); t = o.Entity.GetComponent(197)) && (t.JumpUpRate = MathUtils_1.MathUtils.Clamp(MIN_JUMP_UP_RATE + 1 / a, MIN_JUMP_UP_RATE, MAX_JUMP_UP_RATE)), 0))
    }
    K2_NotifyEnd(t, e)
    {
        var r;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(r = t.CharacterActorComponent)?.Valid || r.GetSequenceBinding() || !r.IsAutonomousProxy || ((r = r.Entity.GetComponent(197)) && (r.JumpUpRate = 1); t.SetAnimRootMotionTranslationScale(), 0))
    }
    GetNotifyName()
    {
        return "设置RootMotion缩放比例"
    }
}
exports.default = TsAnimNotifyStateSetRootMotionScale;
//# sourceMappingURL=TsAnimNotifyStateSetRootMotionScale.js.map
