"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o) {
    var r, s = arguments.length,
        n = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (n = (s < 3 ? r(n) : 3 < s ? r(t, i, n) : r(t, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    ue_1 = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    SkillBehaviorCondition_1 = require(
        "../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorCondition");
class TsAnimNotifyBase extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.AN执行的前提条件 = void 0
    }
    Constructor() {}
    K2_NotifyConditionCheck(e, t) {
        var i;
        return 0 === (this.AN执行的前提条件?.Num() ?? 0) || (e = e?.GetOwner()) instanceof TsBaseCharacter_1.default &&
            !!(e = e.CharacterActorComponent?.Entity) && (i = e.GetComponent(45), e = {
                Entity: e,
                SkillComponent: i,
                Skill: i?.CurrentSkill
            }, SkillBehaviorCondition_1.SkillBehaviorCondition.SatisfyGroup(this.AN执行的前提条件, "", e))
    }
}
__decorate([ue_1.uproperty.umeta(ue_1.uproperty.Category = "KURO AnimNotifyBaseSettings")], TsAnimNotifyBase.prototype,
    "AN执行的前提条件", void 0), exports.default = TsAnimNotifyBase;
//# sourceMappingURL=TsAnimNotifyBase.js.map
