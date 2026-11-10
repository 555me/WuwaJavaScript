"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Common_Air = void 0;
const CodeSkillBase_1 = require("../CodeSkillBase");
COMMON_AIR_MONTAGE_INDEX = 0;
class CodeSkill_Feixue_Common_Air extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.Hzv = !1;
        this.uzv = !1;
        this.jzv = !1;
        this.$zv = () =>
        {
            this.Hzv = !0;
            this.Wzv()
        }
    }
    OnBegin(i)
    {
        this.Hzv = !1;
        this.uzv = !1;
        this.SkillComp.PlaySkillMontage(COMMON_AIR_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(i)
        }, () =>
        {
            this.EndSelf(i)
        }) ? this.Kzv() : this.EndSelf(i)
    }
    OnTick(i, s)
    {
        var t;
        this.Hzv && !this.uzv && (t = this.Entity.GetComponent(227)) && !t.HasAllTag([40422668, -1867662364]) && (this.uzv = !0, t.HasAnyTag([-1898186757])) && this.EndSelf(s)
    }
    OnEnd(i)
    {
        this.Wzv()
    }
    Kzv()
    {
        var i = this.Entity.GetComponent(19);
        i && (i.AddGameplayEventListener(1386273071; this.$zv); this.jzv = !0)
    }
    Wzv()
    {
        this.jzv && (this.jzv = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(1386273071; this.$zv))
    }
}
exports.CodeSkill_Feixue_Common_Air = CodeSkill_Feixue_Common_Air;
//# sourceMappingURL=CodeSkill_Feixue_Common_Air.js.map
