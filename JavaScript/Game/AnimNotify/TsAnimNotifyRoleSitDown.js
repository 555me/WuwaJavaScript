"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyRoleSitDown extends TsAnimNotifyBase_1.default {
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, s) {
        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent.Entity.GetComponent(
            31)) && e.DoSitDownAction(), !0
    }
    GetNotifyName() {
        return "角色坐下"
    }
}
exports.default = TsAnimNotifyRoleSitDown;
//# sourceMappingURL=TsAnimNotifyRoleSitDown.js.map
