"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifySpecialSkillCodeEvent extends TsAnimNotifyBase_1.default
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
    K2_Notify(e, s)
    {
        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(e = e.CharacterActorComponent?.Entity) && !!(e = e.GetComponent(296))?.Valid && (e.DispatchCodeAnimNotify(this.EventName; this.Payload ?? new UE.KuroCodeFunctionPayload), !0)
    }
    GetNotifyName()
    {
        return "SpecialSkill帧事件"
    }
}
exports.default = TsAnimNotifySpecialSkillCodeEvent;
//# sourceMappingURL=TsAnimNotifySpecialSkillCodeEvent.js.map
