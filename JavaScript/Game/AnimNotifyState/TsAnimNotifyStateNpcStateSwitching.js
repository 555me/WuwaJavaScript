"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateNpcStateSwitching extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, a)
    {
        t = t.GetOwner();
        return !!t?.IsA(TsBaseCharacter_1.default.StaticClass()) && ((t.CharacterActorComponent?.Entity.GetComponent(210))?.MarkAnimStateSwitching(!0), !0)
    }
    K2_NotifyEnd(t, e)
    {
        t = t.GetOwner();
        return !!t?.IsA(TsBaseCharacter_1.default.StaticClass()) && ((t.CharacterActorComponent?.Entity.GetComponent(210))?.MarkAnimStateSwitching(!1), !0)
    }
    GetNotifyName()
    {
        return "NPC切换动画状态过程中"
    }
}
exports.default = TsAnimNotifyStateNpcStateSwitching;
//# sourceMappingURL=TsAnimNotifyStateNpcStateSwitching.js.map
