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
    InitParameters(e)
    {

        switch (this.LNc = Number(e.ExtraEffectParameters[0]); this.RNc = e.ExtraEffectParameters[2]; this.LNc)
        {

            case 2:
                this.KXo = e.ExtraEffectParameters[1].split("#").map(e => Number(e));
                break;
            case 3:
                this.wNc = e.ExtraEffectParameters[1].split("#").map(e => Number(e))
        }
        var t = e.ExtraEffectParameters[3];
        t && (this.OZc = new Set(t.split("#").map(e => Number(e))));
        this.God = 1 === Number(e.ExtraEffectParameters[4] ?? 1)
    }
    OnExecute(e)
    {

        if (!e || this.God) return this.RNc
    }
    GetDebugEffectString()
    {

        let e = "";
        switch (this.LNc)
        {

            case 1:
                e = "所有技能";
                break;
            case 2:
                e = "技能Id " + this.KXo;
                break;
            case 3:
                e = "技能类型 " + this.wNc
        }
        return `添加战斗标记 ${

this.RNc
} 到 ` + e
    }
    CheckExecutable()
    {

        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    static Fod(e, t, s, a)
    {

        var r = e.GetComponent(187);
        e = r?.BuffEffectManager;
        if (e)
            for (const i of e.FilterById(76))
                if (i.Check(
                    {}, r) && !i.OZc?.has(t.SkillId))
                {

                    let e = void 0;
                    switch (i.LNc)
                    {

                        case 1:
                            e = i.Execute(s);
                            break;
                        case 2:
                            i.KXo.includes(t.SkillId) && (e = i.Execute(s));
                            break;
                        case 3:
                            i.wNc.includes(t.SkillInfo.SkillGenre) && (e = i.Execute(s))
                    }
                    e && a.push(e)
                }
    }
    static ApplyEffects(e, t)
    {

        t.BattleContext = {

            BattleFlags: [],
            VisionId: 0
        };
        var s = t.BattleContext.BattleFlags;
        e = (this.Fod(e, t, !1, s); e.GetComponent(0));
        a = e?.IsVision();
        e = e?.GetSummonerId();
        a && e && (a = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && this.Fod(a, t, !0, s), s.length
    }
}
exports.AddBattleFlag = AddBattleFlag;
//# sourceMappingURL=ExtraEffectAddBattleFlag.js.map
