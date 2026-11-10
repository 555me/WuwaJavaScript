"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateAddBuff extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.BuffId = void 0;
        this.施加目标 = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, r, t)
    {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            var e = e?.CharacterActorComponent?.Entity;
            s = e.GetComponent(193);
            e = this.GetBuffTarget(e);
            if (!s || !e) return !0;
            if (!s.HasBuffAuthority() && !ControllerHolder_1.ControllerHolder.SkillMessageController.CloseMonsterServerLogic) return !0;
            var i = s.CreateAnimNotifyContent(r.GetName(); this.exportIndex);
            e.AddBuff(Number(this.BuffId),
            {
                InstigatorId: s.CreatureDataId,
                PreMessageId: i,
                Reason: `动画${r?.GetName()}的ANS添加`
            })
        }
        return !0
    }
    K2_NotifyEnd(e, r)
    {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            var e = e?.CharacterActorComponent?.Entity;
            t = e.GetComponent(193);
            e = this.GetBuffTarget(e);
            if (!t || !e) return !0;
            if (!t.HasBuffAuthority() && !ControllerHolder_1.ControllerHolder.SkillMessageController.CloseMonsterServerLogic) return !0;
            e?.Valid && e.RemoveBuff(Number(this.BuffId), -1, `动画${r?.GetName()}的ANS移除`)
        }
        return !0
    }
    GetNotifyName()
    {
        return "添加BUFF"
    }
    GetBuffTarget(e)
    {
        return (this.施加目标 && 1 === this.施加目标 ? e?.GetComponent(46)?.SkillTarget?.Entity : e)?.GetComponent(193)
    }
}
exports.default = TsAnimNotifyStateAddBuff;
//# sourceMappingURL=TsAnimNotifyStateAddBuff.js.map
