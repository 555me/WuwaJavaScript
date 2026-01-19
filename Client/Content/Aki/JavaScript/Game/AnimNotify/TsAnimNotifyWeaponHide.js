"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyWeaponHide extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.Hide = !0, this.WeaponIndex = -1, this.HideEffect = !0, this.UseHighPriority = !1, this.ActivateTag = new UE.GameplayTag
    }
    Constructor() {}
    K2_Notify(t, e) {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default) {
            t = t?.CharacterActorComponent?.Entity;
            if (!t?.Valid) return !1;
            if ("None" !== this.ActivateTag.TagName) {
                var s = t.GetComponent(215);
                if (s && !s.HasTag(this.ActivateTag.TagId)) return !1
            }
            t.GetComponent(84)?.HideWeapon(this.WeaponIndex, this.Hide, this.HideEffect, !1, this.UseHighPriority ? 1 : 0)
        }
        return !0
    }
    GetNotifyName() {
        return "武器隐藏"
    }
}
exports.default = TsAnimNotifyWeaponHide;
//# sourceMappingURL=TsAnimNotifyWeaponHide.js.map