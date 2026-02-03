"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyRoleHoldingHands extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.InvitationAccept = !1, this.StartBinding = !1
    }
    Constructor() {}
    K2_Notify(e, t) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default) {
            e = e?.CharacterActorComponent?.Entity;
            if (!e?.Valid) return !1;
            e = e.GetComponent(323);
            this.InvitationAccept && e?.FollowerAccept(), this.StartBinding && e?.InvitationToBinding()
        }
        return !0
    }
    GetNotifyName() {
        return "牵手"
    }
}
exports.default = TsAnimNotifyRoleHoldingHands;
//# sourceMappingURL=TsAnimNotifyRoleHoldingHands.js.map