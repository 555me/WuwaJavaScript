"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSpecialSkillCodeEvent extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.EventName = "";
        this.Payload = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    GetSpecialSkillComp(t)
    {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {
            t = t.CharacterActorComponent?.Entity;
            if (t)
            {
                t = t.GetComponent(296);
                if (t?.Valid) return t
            }
        }
    }
    K2_NotifyBegin(t, e, i)
    {
        t = this.GetSpecialSkillComp(t);
        return !!t && (t.DispatchCodeAnimNotifyBegin(this.EventName, i; this.Payload ?? new UE.KuroCodeFunctionPayload, e), !0)
    }
    K2_NotifyTick(t, e, i)
    {
        t = this.GetSpecialSkillComp(t);
        return !!t && (t.DispatchCodeAnimNotifyTick(this.EventName, i; this.Payload ?? new UE.KuroCodeFunctionPayload, e), !0)
    }
    K2_NotifyEnd(t, e)
    {
        t = this.GetSpecialSkillComp(t);
        return !!t && (t.DispatchCodeAnimNotifyEnd(this.EventName; this.Payload ?? new UE.KuroCodeFunctionPayload, e), !0)
    }
    GetNotifyName()
    {
        return "SpecialSkill帧事件"
    }
}
exports.default = TsAnimNotifyStateSpecialSkillCodeEvent;
//# sourceMappingURL=TsAnimNotifyStateSpecialSkillCodeEvent.js.map
