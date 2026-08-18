"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyRoleSitDown extends TsAnimNotifyBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, t)
    {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            var s = e.CharacterActorComponent.Entity.GetComponent(31);
            if (s) return s.DoSitDownAction(), !0;
            s = e.CharacterActorComponent.Entity.GetComponent(101);
            s?.CurrentChairEntity && s.DoSitDownAction(s.CurrentChairEntity)
        }
        return !0
    }
    GetNotifyName()
    {
        return "角色坐下"
    }
}
exports.default = TsAnimNotifyRoleSitDown;
//# sourceMappingURL=TsAnimNotifyRoleSitDown.js.map
