"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AddBattleFlag = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class AddBattleFlag extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.LNc = 1;
        this.KXo = [];
        this.wNc = [];
        this.OZc = void 0;
        this.God = !0;
        this.RNc = ""
    }
    InitParameters(t)
    {
        switch (this.LNc = Number(t.ExtraEffectParameters[0]); this.RNc = t.ExtraEffectParameters[2]; this.LNc)
        {
            case 2:
                this.KXo = t.ExtraEffectParameters[1].split("#").map(t => Number(t));
                break;
            case 3:
                this.wNc = t.ExtraEffectParameters[1].split("#").map(t => Number(t))
        }
        var e = t.ExtraEffectParameters[3];
        e && (this.OZc = new Set(e.split("#").map(t => Number(t))));
        this.God = 1 === Number(t.ExtraEffectParameters[4] ?? 1)
    }
    OnExecute(t)
    {
        if (!t || this.God) return this.RNc
    }
    GetDebugEffectString()
    {
        let t = "";
        switch (this.LNc)
        {
            case 1:
                t = "所有技能";
                break;
            case 2:
                t = "技能Id " + this.KXo;
                break;
            case 3:
                t = "技能类型 " + this.wNc
        }
        return `添加战斗标记 ${this.RNc} 到 ` + t
    }
    CheckExecutable()
    {
        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    static Fod(t, e, s, a)
    {
        var r = t.GetComponent(193);
        t = r?.BuffEffectManager;
        if (t)
            for (const i of t.FilterById(76))
                if (i.Check(
                    {}, r) && !i.OZc?.has(e.SkillId))
                {
                    let t = void 0;
                    switch (i.LNc)
                    {
                        case 1:
                            t = i.Execute(s);
                            break;
                        case 2:
                            i.KXo.includes(e.SkillId) && (t = i.Execute(s));
                            break;
                        case 3:
                            e.SkillGenres.some(t => i.wNc.includes(t)) && (t = i.Execute(s))
                    }
                    t && a.push(t)
                }
    }
    static ApplyEffects(t, e)
    {
        e.BattleContext = {
            BattleFlags: [],
            VisionId: 0
        };
        var s = e.BattleContext.BattleFlags;
        a = (this.Fod(t, e, !1, s); t.GetComponent(0));
        r = a?.IsVision();
        a = a?.GetSummonerId();
        r && a && (r = ModelManager_1.ModelManager.CreatureModel.GetEntity(a)?.Entity) && this.Fod(r, e, !0, s), 0 < s.length && CombatLog_1.CombatLog.Debug("Buff", t, "添加传递战斗标识", ["skillID", e.SkillId], ["BattleFlags", e.BattleContext])
    }
}
exports.AddBattleFlag = AddBattleFlag;
//# sourceMappingURL=ExtraEffectAddBattleFlag.js.map
