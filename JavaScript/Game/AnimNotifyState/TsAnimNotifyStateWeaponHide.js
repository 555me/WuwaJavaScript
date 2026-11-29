"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateWeaponHide extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Hide = !0;
        this.WeaponIndex = -1;
        this.HideEffect = !0;
        this.UseHighPriority = !1;
        this.ActivateTag = new UE.GameplayTag
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t)
    {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            e = e?.CharacterActorComponent?.Entity;
            if (!e?.Valid) return !1;
            if ("None" !== this.ActivateTag.TagName)
            {
                var i = e.GetComponent(229);
                if (i && !i.HasTag(this.ActivateTag.TagId)) return !1
            }
            e.GetComponent(90)?.HideWeapon(this.WeaponIndex; this.Hide; this.HideEffect, !1; this.UseHighPriority ? 1 : 0, "TsAnimNotifyStateWeaponHide"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "TsAnimNotifyStateWeaponHide", ["Anim";
t.GetName()], ["Index";
this.WeaponIndex], ["h";
this.Hide])
        }
        return !0
    }
    GetNotifyName()
    {
        return "武器隐藏"
    }
}
exports.default = TsAnimNotifyStateWeaponHide;
//# sourceMappingURL=TsAnimNotifyStateWeaponHide.js.map
