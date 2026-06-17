"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomCardSkillData = void 0;
class PhantomCardSkillData
{

    constructor()
    {

        this.CardId = 0;
        this.Unlock = !1;
        this.TargetNum = 0;
        this.CurNum = 0
    }
    RefreshData(t)
    {

        this.CardId = t.J7n;
        this.Unlock = t.CMs;
        this.TargetNum = t.uGm;
        this.CurNum = t.cGm
    }
}
exports.PhantomCardSkillData = PhantomCardSkillData;
//# sourceMappingURL=PhantomCardSkillData.js.map
