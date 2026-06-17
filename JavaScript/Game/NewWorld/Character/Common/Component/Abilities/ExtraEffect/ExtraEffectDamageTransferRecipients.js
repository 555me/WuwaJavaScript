"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DamageTransferRecipients = void 0;
const ExtraEffectBase_1 = require("./ExtraEffectBase");
class DamageTransferRecipients extends ExtraEffectBase_1.BuffEffect
{

    constructor()
    {

        super(...arguments);
        this.XE1 = [];
        this.ejg = !1
    }
    InitParameters(e)
    {

        this.XE1 = e.ExtraEffectParameters[2].split("#").reduce((e, t) =>
        {

            var r = this.YE1(Number(t));
            return this.tjg(Number(t)), r && e.push(r), e
        }, [])
    }
    YE1(e)
    {

        if (this.ExactOwnerEntity?.GetComponent(225)?.IsTeamBuffComponent()) switch (e)
        {

            case 1:
                return;
            case 0:
                return this.InstigatorEntity?.Entity;
            default:
                return
        }
        else switch (e)
        {

            case 1:
                return this.OwnerEntity;
            case 0:
                return this.InstigatorEntity?.Entity;
            default:
                return
        }
    }
    tjg(e)
    {

        1 === e && (this.ejg = !0)
    }
    OnExecute()
    {

        return this.XE1
    }
    GetDebugEffectString()
    {

        return `获取伤害结算属性传递对象列表：客户端逻辑-韧性${

this.XE1
} `
    }
    static ApplyEffects(e)
    {

        let t = !1;
        var r = new Set;
        s = e.GetComponent(187);
        i = s?.BuffEffectManager;
        if (i)
            for (const a of i.FilterById(77))
            {

                if (a.Check(
                    {}, s))
                    for (const f of a.Execute()) r.add(f);
                t = !0
            }
        if (!t && s?.IsRoleBuffComponent())
        {

            i = s;
            if (i.HasBuffAuthority() && i.GetFormationBuffComp())
                for (const n of i.GetFormationBuffComp().BuffEffectManager.FilterById(77))
                    if (n.ejg && r.add(e), n.Check(
                        {}, s))
                        for (const c of n.Execute()) r.add(c)
        }
        return r
    }
}
exports.DamageTransferRecipients = DamageTransferRecipients;
//# sourceMappingURL=ExtraEffectDamageTransferRecipients.js.map
