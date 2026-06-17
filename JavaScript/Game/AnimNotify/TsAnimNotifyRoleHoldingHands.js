"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyRoleHoldingHands extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.InvitationAccept = !1;
        this.StartBinding = !1
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(s, e)
    {

        s = s.GetOwner();
        if (s instanceof TsBaseCharacter_1.default)
        {

            s = s?.CharacterActorComponent?.Entity;
            if (!s?.Valid) return !1;
            s = s.GetComponent(330);
            this.InvitationAccept && s?.FollowerAccept();
            this.StartBinding && s?.InvitationToBinding()
        }
        return !0
    }
    GetNotifyName()
    {

        return "牵手"
    }
}
exports.default = TsAnimNotifyRoleHoldingHands;
//# sourceMappingURL=TsAnimNotifyRoleHoldingHands.js.map
