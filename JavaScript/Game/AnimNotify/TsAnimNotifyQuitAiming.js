"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyQuitAiming extends TsAnimNotifyBase_1.default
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
    K2_Notify(e, t)
    {

        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {

            var s = e.CharacterActorComponent.Entity;
            if (!e.CharacterActorComponent.IsWorldOwner()) return !1;
            if ("None" === this.Tag.TagName || s.GetComponent(220).HasTag(this.Tag.TagId)) return s.GetComponent(188).ExitAimStatus(), !0
        }
        return !1
    }
    GetNotifyName()
    {

        return "退出瞄准模式"
    }
}
exports.default = TsAnimNotifyQuitAiming;
//# sourceMappingURL=TsAnimNotifyQuitAiming.js.map
