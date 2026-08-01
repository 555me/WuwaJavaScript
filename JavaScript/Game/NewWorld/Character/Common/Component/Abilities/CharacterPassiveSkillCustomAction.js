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

function AddCustomBuff(t, l, e, i, r)
{
    e = Number(e);
    var o, a;
    u = t.PassiveSkillComp.GetSKill(t.SkillId);
    return l && u ? (o = l.GetComponent(189); a = `被动技能${t.SkillId}添加`, o.AddBuff(e,
    {
        InstigatorId: r?.GetComponent(0)?.GetCreatureDataId() ?? t.BuffComp.CreatureDataId,
        PreMessageId: u.CombatMessageId,
        Reason: a,
        OuterStackCount: i
    }), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能添加buff失败", ["skillId", t.SkillId], ["targetEntity", l?.Id], ["Instigator", r?.Id]), !1)
}

function AddCustomBullet(t, l, e, i, r, o, a, u)
{
    if (!l?.Valid || !e?.Valid) return CombatLog_1.CombatLog.Warn("PassiveSkill", t, "被动技能添加子弹失败,实体不合法", ["skillId", a]), !1;
    var s = e?.GetComponent(3);
    if (!s) return CombatLog_1.CombatLog.Warn("PassiveSkill", t, "被动技能添加子弹失败", ["skillId", a]), !1;
    let n = void 0;
    return n = (n = r && 0 <= o && o < r.length ? SkillUtils_1.SkillUtils.GetTargetSocketTransform(e, r[o], 0, "被动技能" + a) : n) || s.ActorTransform, BulletController_1.BulletController.CreateBulletCustomTarget(l, i.toString(), n,
    {}, u), !0
}
const builtinFunc = {
    AddBuff2: AddCustomBuff,
    RefreshBuffDuration: (t, l, e) => l ? (l.GetComponent(189)?.RefreshBuffDuration(e, "被动技能行为刷新buff时长"), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能刷新buff持续时间失败", ["skillId", t.SkillId], ["target", l]), !1),
    UpdateTag: (t, l, e, i, r) =>
    {
        var o = l?.GetComponent(222);
        a = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e[i] ?? "");
        return o && a && l?.GetComponent(227)?.HasBuffAuthority() ? (o?.TagContainer.UpdateExactTag(7, a, r), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能本地更新tag失败", ["skillId", t.SkillId], ["tagArray", e], ["index", i], ["target", l?.Id]), !1)
    },
    AddBuffByArray: (t, l, e, i, r, o) => i < 0 || !e || i >= e.length ? (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能添加buff失败", ["index", i], ["buffIds", e]), !1) : AddCustomBuff(t, l, e[i], r, o),
    EndAbilityVision: (t, l, e) =>
    {
        l = l?.GetComponent(48);
        return l?.Valid && l.EndAbilityVision(e), !0
    },
    AddCustomBullet: (t, l, e, i, r, o, a) =>
    {
        const u = t.Owner;
        s = t.SkillId;
        n = t.PassiveSkillComp.GetSKill(t.SkillId)?.CombatMessageId;
        return !a || a <= 0 || !l?.GetComponent(0)?.IsRole() ? AddCustomBullet(u, l, e, i, r, o, s, n) : ControllerHolder_1.ControllerHolder.PassiveSkillPlayerQueueController.DoAction(() => (AddCustomBullet(u, l, e, i, r, o, s, n), a)), !0
    },
    ExecDamage: (t, l, e) =>
    {
        var i, r;
        o = t.PassiveSkillComp.GetSKill(t.SkillId);
        return l && o ? (i = l?.CheckGetComponent(21); l = l?.CheckGetComponent(1)?.ActorLocation; r = t.Owner, !!(i && l && r) && (i.ExecuteBuffDamage(
        {
            DamageDataId: BigInt(e),
            SkillLevel: 1,
            Attacker: r,
            HitPosition: l
        },
        {}, o.CombatMessageId), !0)) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能触发结算失败", ["skillId", t.SkillId]), !1)
    },
    RemoveBuffStack: (t, l, e, i) =>
    {
        if (e = Number(e), 0 !== i)
        {
            var r = l?.GetComponent(227);
            if (!r || !r.HasBuffAuthority()) return CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能移除buff失败", ["skillId", t.SkillId], ["targetEntity", l?.Id]), !1;
            l = "被动技能" + t.SkillId;
            r.RemoveBuff(e, i, l)
        }
        return !0
    }
};
builtinFuncMap = new Map(Object.entries(builtinFunc));
class CharacterPassiveSkillCustomAction
{
    static AddCustomAction(t, l, e)
    {
        if (t) return new ConditionFormula_1.Formula(t.SkillActionScript).SetBuiltinFunctions(e).SetContextBuiltinFunctions(builtinFuncMap).SetDefaultParams(t.ActionScriptParams).SetDefaultParam("Owner", l);
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 86, "被动自定义行为创建失败", ["owner", l.Id])
    }
}
exports.CharacterPassiveSkillCustomAction = CharacterPassiveSkillCustomAction;
//# sourceMappingURL=CharacterPassiveSkillCustomAction.js.map
