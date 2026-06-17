"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomCardData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
PhantomArenaDefine_1 = require("../PhantomArenaDefine");
PhantomCardSkillData_1 = require("./PhantomCardSkillData");
class PhantomCardData
{

    constructor(t = !1)
    {

        this.aOm = 0;
        this.IsNpcCard = !1;
        this.Index = PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX;
        this.CardId = 0;
        this.FightId = PhantomArenaDefine_1.UNVALID_FIGHT_ID;
        this.ConfigId = 0;
        this.CanUse = !1;
        this.IsCopy = !1;
        this.EvolveNum = 0;
        this.ConfigCost = 0;
        this.UseCost = 0;
        this.ExtraFactors = [];
        this.UnActiveFactors = [];
        this.AttrMap = new Map;
        this.ActiveSkillId = 0;
        this.ClickActiveSkillId = 0;
        this.CountSkillId = 0;
        this.IsUnLimitEvolve = !1;
        this.SkillData = new PhantomCardSkillData_1.PhantomCardSkillData;
        this.LastEffectCount = 0;
        this.IsNpcCard = t
    }
    get HasActiveSkill()
    {

        return 0 < this.ActiveSkillId
    }
    get HasClickActiveSkill()
    {

        return 0 < this.ClickActiveSkillId
    }
    get HasCountSkill()
    {

        return 0 < this.CountSkillId
    }
    get HasDurability()
    {

        return 0 < this.Durable
    }
    get InSkillCd()
    {

        return 0 < this.SkillCd
    }
    get SkillCd()
    {

        return this.AttrMap.get(Protocol_1.Aki.Protocol.GC1.Proto_CardSkillCD) ?? 0
    }
    get SkillCdMax()
    {

        return this.AttrMap.get(Protocol_1.Aki.Protocol.GC1.Proto_CardSkillCDMax) ?? 0
    }
    get Durable()
    {

        return this.AttrMap.get(Protocol_1.Aki.Protocol.GC1.Proto_Durable) ?? 0
    }
    get DurableMax()
    {

        return this.AttrMap.get(Protocol_1.Aki.Protocol.GC1.Proto_DurableMax) ?? 0
    }
    get CurEffectCount()
    {

        return this.AttrMap.get(Protocol_1.Aki.Protocol.GC1.Proto_CurEffectCount) ?? 0
    }
    get MaxEffectCount()
    {

        return this.AttrMap.get(Protocol_1.Aki.Protocol.GC1.Proto_MaxEffectCount) ?? 0
    }
    get IsFourCost()
    {

        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomArenaCardCoreCost();
        return this.ConfigCost === t
    }
    get IsField()
    {

        return 3 === this.aOm
    }
    get IsTool()
    {

        return 2 === this.aOm
    }
    get IsNormal()
    {

        return 1 === this.aOm
    }
    get IsNoAllowDiscard()
    {

        return this.IsField || this.IsFourCost
    }
    get IsInFight()
    {

        return this.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX
    }
    GetCardType()
    {

        return this.aOm
    }
    InitData(t)
    {

        this.CardId = t.$g1;
        this.ConfigId = t.Wg1;
        this.CanUse = t.Dg1;
        this.EvolveNum = 0;
        this.Index = PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX;
        this.FightId = PhantomArenaDefine_1.UNVALID_FIGHT_ID;
        this.IsUnLimitEvolve = !1;
        this.IsCopy = !1;
        this.puf();
        this.QWm();
        this.kU1();
        this.RGt();
        this.yqm()
    }
    InitDataByNpc(t, i)
    {

        this.CardId = t;
        this.ConfigId = i;
        this.CanUse = !0;
        this.EvolveNum = 0;
        this.Index = PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX;
        this.FightId = t;
        this.IsCopy = !1;
        this.puf();
        this.QWm();
        this.kU1();
        this.RGt();
        this.yqm()
    }
    QWm()
    {

        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.ConfigId);
        this.ActiveSkillId = t.ActiveSkillId;
        this.ClickActiveSkillId = t.DurableSkillId;
        this.CountSkillId = t.CountSkill
    }
    kU1()
    {

        this.AttrMap.clear();
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.ConfigId);
        i = t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility);
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility, i); this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_CostAbility, t.Cost), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_Crit));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_Crit, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_CritDamage));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_CritDamage, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_CardSkillCD));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_CardSkillCD, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_CardSkillCDMax));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_CardSkillCDMax, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_Durable));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_Durable, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_DurableMax));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_DurableMax, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_CurEffectCount));
        i = (this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_CurEffectCount, i), t.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_MaxEffectCount));
        this.AttrMap.set(Protocol_1.Aki.Protocol.GC1.Proto_MaxEffectCount, i)
    }
    RGt()
    {

        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.ConfigId);
        this.ConfigCost = t.Cost;
        this.UseCost = this.IsFourCost ? 0 : this.ConfigCost
    }
    yqm()
    {

        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.ConfigId);
        this.aOm = t.Type
    }
    RefreshFightData(t)
    {

        var i = t.Gg1;
        this.RefreshFightAttr(i.Kg1);
        this.CardId = i.$g1;
        this.ConfigId = i.Wg1;
        this.Index = i.Qg1;
        this.FightId = t.kg1;
        this.IsCopy = i.Xxm;
        this.vuf(i.YM1, i.B1f);
        this.QWm();
        this.CanUse = !0;
        this.EvolveNum = i.XM1;
        this.IsUnLimitEvolve = i.__u;
        this.RGt();
        this.yqm();
        this.SkillData.RefreshData(i._Gm)
    }
    RefreshFightAttr(t)
    {

        this.LastEffectCount = this.CurEffectCount;
        this.AttrMap.clear();
        for (const e of Object.keys(t))
        {

            var i = Number(e);
            this.AttrMap.set(i, t[e])
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomArenaCardAttrRefresh; this.CardId)
    }
    puf()
    {

        this.ExtraFactors = [];
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.ConfigId);
        this.UnActiveFactors = [...t.CardFactorId], EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomArenaCardFactorsRefresh; this.CardId)
    }
    vuf(t, i)
    {

        this.ExtraFactors = [];
        this.UnActiveFactors = [];
        for (const e of t) this.ExtraFactors.push(e);
        for (const s of i) this.UnActiveFactors.push(s);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomArenaCardFactorsRefresh; this.CardId)
    }
    NotifyRefreshCardData(t, i, e)
    {

        this.ExtraFactors = [];
        this.UnActiveFactors = [];
        for (const o of Object.keys(t))
        {

            var s = Number(o);
            h = t[s];
            for (let t = 0; t < h; t++) this.ExtraFactors.push(s)
        }
        for (const r of i) this.UnActiveFactors.push(r);
        this.IsUnLimitEvolve = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomArenaCardFactorsRefresh; this.CardId)
    }
    GetFightValueByAttr(t)
    {

        return void 0 === this.AttrMap.get(t) ? 0 : this.AttrMap.get(t)
    }
    ValueChangeTypeByBuff(t)
    {

        var i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.ConfigId);
        e = this.AttrMap.get(t);
        let s = 0;
        return e === (s = t === Protocol_1.Aki.Protocol.GC1.Proto_CostAbility ? i.Cost : i.InitAttack.get(t) ?? 0) ? 0 : e > s ? 1 : 2
    }
    IsOtherCardCanEvolve(t)
    {

        return t.IsFourCost ? [!1, "PhantomBattle_1126"] : this.IsFourCost ? [!1, "PhantomBattle_1127"] : this.IsUnLimitEvolve ? [!0, ""] : 2 === this.aOm ? [!1, "PhantomBattle_1181"] : (t = t.ConfigCost) === PhantomArenaDefine_1.COST_ONE && (0 < this.EvolveNum || this.ConfigCost === PhantomArenaDefine_1.COST_THREE) ? [!1, "PhantomBattle_1130"] : t === PhantomArenaDefine_1.COST_THREE && 1 !== this.EvolveNum ? [!1, "PhantomBattle_1128"] : [!0, ""]
    }
}
exports.PhantomCardData = PhantomCardData;
//# sourceMappingURL=PhantomCardData.js.map
