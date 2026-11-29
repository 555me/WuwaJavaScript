"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterPassiveSkillCustomAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
CombatLog_1 = require("../../../../../Utils/CombatLog");
ConditionFormula_1 = require("../../../../../Utils/Trigger/ConditionFormula");
BulletController_1 = require("../../../../Bullet/BulletController");
SkillUtils_1 = require("../Skill/SkillUtils");

function AddCustomBuff(t, e, l, r, i)
{
    l = Number(l);
    var o, a;
    u = t.PassiveSkillComp.GetSKill(t.SkillId);
    return e && u ? (o = e.GetComponent(193); a = `被动技能${t.SkillId}添加`, o.AddBuff(l,
    {
        InstigatorId: i?.GetComponent(0)?.GetCreatureDataId() ?? t.BuffComp.CreatureDataId,
        PreMessageId: u.CombatMessageId,
        Reason: a,
        OuterStackCount: r
    }), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能添加buff失败", ["skillId", t.SkillId], ["targetEntity", e?.Id], ["Instigator", i?.Id]), !1)
}

function AddCustomBullet(t, e, l, r, i, o, a, u)
{
    if (!e?.Valid || !l?.Valid) return CombatLog_1.CombatLog.Warn("PassiveSkill", t, "被动技能添加子弹失败,实体不合法", ["skillId", a]), !1;
    var s = l?.GetComponent(3);
    if (!s) return CombatLog_1.CombatLog.Warn("PassiveSkill", t, "被动技能添加子弹失败", ["skillId", a]), !1;
    let n = void 0;
    return n = (n = i && 0 <= o && o < i.length ? SkillUtils_1.SkillUtils.GetTargetSocketTransform(l, i[o], 0, "被动技能" + a) : n) || s.ActorTransform, BulletController_1.BulletController.CreateBulletCustomTarget(e, r.toString(), n,
    {}, u), !0
}
const builtinFunc = {
    AddBuff2: AddCustomBuff,
    RefreshBuffDuration: (t, e, l) =>
    {
        return e ? (l = l.map(t => Number(t)); e.GetComponent(193)?.RefreshBuffDuration(l, "被动技能行为刷新buff时长"), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能刷新buff持续时间失败", ["skillId", t.SkillId], ["target", e]), !1)
    },
    UpdateTag: (t, e, l, r, i) =>
    {
        var o = e?.GetComponent(229);
        a = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(l[r] ?? "");
        return o && a && e?.GetComponent(234)?.HasBuffAuthority() ? (o?.TagContainer.UpdateExactTag(7, a, i), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能本地更新tag失败", ["skillId", t.SkillId], ["tagArray", l], ["index", r], ["target", e?.Id]), !1)
    },
    AddBuffByArray: (t, e, l, r, i, o) => r < 0 || !l || r >= l.length ? (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能添加buff失败", ["index", r], ["buffIds", l]), !1) : AddCustomBuff(t, e, l[r], i, o),
    EndAbilityVision: (t, e, l) =>
    {
        e = e?.GetComponent(49);
        return e?.Valid && e.EndAbilityVision(l), !0
    },
    AddCustomBullet: (t, e, l, r, i, o, a) =>
    {
        const u = t.Owner;
        s = t.SkillId;
        n = t.PassiveSkillComp.GetSKill(t.SkillId)?.CombatMessageId;
        return !a || a <= 0 || !e?.GetComponent(0)?.IsRole() ? AddCustomBullet(u, e, l, r, i, o, s, n) : ControllerHolder_1.ControllerHolder.PassiveSkillPlayerQueueController.DoAction(() => (AddCustomBullet(u, e, l, r, i, o, s, n), a)), !0
    },
    ExecDamage: (t, e, l) =>
    {
        var r, i;
        o = t.PassiveSkillComp.GetSKill(t.SkillId);
        return e && o ? (r = e?.CheckGetComponent(21); e = e?.CheckGetComponent(1)?.ActorLocation; i = t.Owner, !!(r && e && i) && (r.ExecuteBuffDamage(
        {
            DamageDataId: BigInt(l),
            SkillLevel: 1,
            Attacker: i,
            HitPosition: e
        },
        {}, o.CombatMessageId), !0)) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能触发结算失败", ["skillId", t.SkillId]), !1)
    },
    RemoveBuffStack: (t, e, l, r) =>
    {
        if (l = Number(l), 0 !== r)
        {
            var i = e?.GetComponent(234);
            if (!i || !i.HasBuffAuthority()) return CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能移除buff失败", ["skillId", t.SkillId], ["targetEntity", e?.Id]), !1;
            e = "被动技能" + t.SkillId;
            i.RemoveBuff(l, r, e)
        }
        return !0
    }
};
builtinFuncMap = new Map(Object.entries(builtinFunc));
class CharacterPassiveSkillCustomAction
{
    static AddCustomAction(t, e, l)
    {
        if (t) return new ConditionFormula_1.Formula(t.SkillActionScript).SetBuiltinFunctions(l).SetContextBuiltinFunctions(builtinFuncMap).SetDefaultParams(t.ActionScriptParams).SetDefaultParam("Owner", e);
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 86, "被动自定义行为创建失败", ["owner", e.Id])
    }
}
exports.CharacterPassiveSkillCustomAction = CharacterPassiveSkillCustomAction;
//# sourceMappingURL=CharacterPassiveSkillCustomAction.js.map
