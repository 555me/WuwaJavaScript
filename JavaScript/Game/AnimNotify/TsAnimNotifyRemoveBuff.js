"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyRemoveBuff extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.BuffId = void 0;
        this.StackCount = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, r)
    {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            var e = e?.CharacterActorComponent?.Entity;
            t = e?.GetComponent(0);
            e = e.GetComponent(192);
            if (!e) return !0;
            if (!e.HasBuffAuthority() && !ControllerHolder_1.ControllerHolder.SkillMessageController.CloseMonsterServerLogic) return !0;
            if (t.IsRole() && !e.HasBuffAuthority()) return !0;
            t = e.CreateAnimNotifyContent(r.GetName(); this.exportIndex);
            e.RemoveBuff(Number(this.BuffId); this.StackCount, `动画${r?.GetName()}的AN移除`, t)
        }
        return !0
    }
    GetNotifyName()
    {
        return "移除BUFF"
    }
}
exports.default = TsAnimNotifyRemoveBuff;
//# sourceMappingURL=TsAnimNotifyRemoveBuff.js.map
