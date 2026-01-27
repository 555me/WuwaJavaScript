"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterPassiveSkillCustomAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    ConditionFormula_1 = require("../../../../../Utils/Trigger/ConditionFormula"),
    BulletController_1 = require("../../../../Bullet/BulletController"),
    SkillUtils_1 = require("../Skill/SkillUtils");

function AddCustomBuff(t, l, e, i, o) {
    var r, a, s = t.PassiveSkillComp.GetSKill(t.SkillId);
    return l && s ? (r = l.GetComponent(183), a = `被动技能${t.SkillId}添加`, r.AddBuff(e, {
        InstigatorId: o?.GetComponent(0)?.GetCreatureDataId() ?? t.BuffComp.CreatureDataId,
        PreMessageId: s.CombatMessageId,
        Reason: a,
        OuterStackCount: i
    }), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能添加buff失败", ["skillId", t.SkillId], ["targetEntity", l], ["Instigator", o]), !1)
}

function AddCustomBullet(t, l, e, i, o, r, a, s) {
    if (!l?.Valid || !e?.Valid) return CombatLog_1.CombatLog.Warn("PassiveSkill", t, "被动技能添加子弹失败,实体不合法", ["skillId", a]), !1;
    var u = e?.GetComponent(3);
    if (!u) return CombatLog_1.CombatLog.Warn("PassiveSkill", t, "被动技能添加子弹失败", ["skillId", a]), !1;
    let n = void 0;
    return n = (n = o && 0 <= r && r < o.length ? SkillUtils_1.SkillUtils.GetTargetSocketTransform(e, o[r], 0, "被动技能" + a) : n) || u.ActorTransform, BulletController_1.BulletController.CreateBulletCustomTarget(l, i.toString(), n, {}, s), !0
}
const builtinFunc = {
        AddBuff2: AddCustomBuff,
        RefreshBuffDuration: (t, l, e) => l ? (l.GetComponent(183)?.RefreshBuffDuration(e, "被动技能行为刷新buff时长"), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能刷新buff持续时间失败", ["skillId", t.SkillId], ["target", l]), !1),
        UpdateTag: (t, l, e, i, o) => {
            var r = l?.GetComponent(215),
                a = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e[i] ?? "");
            return r && a && l?.GetComponent(220)?.HasBuffAuthority() ? (r?.TagContainer.UpdateExactTag(7, a, o), !0) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能本地更新tag失败", ["skillId", t.SkillId], ["tagArray", e], ["index", i], ["target", l?.Id]), !1)
        },
        AddBuffByArray: (t, l, e, i, o, r) => i < 0 || !e || i >= e.length ? (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能添加buff失败", ["index", i], ["buffIds", e]), !1) : AddCustomBuff(t, l, e[i], o, r),
        EndAbilityVision: (t, l, e) => {
            l = l?.GetComponent(44);
            return l?.Valid && l.EndAbilityVision(e), !0
        },
        AddCustomBullet: (t, l, e, i, o, r, a) => {
            const s = t.Owner,
                u = t.SkillId,
                n = t.PassiveSkillComp.GetSKill(t.SkillId)?.CombatMessageId;
            return !a || a <= 0 || !l?.GetComponent(0)?.IsRole() ? AddCustomBullet(s, l, e, i, o, r, u, n) : ControllerHolder_1.ControllerHolder.PassiveSkillPlayerQueueController.DoAction(() => (AddCustomBullet(s, l, e, i, o, r, u, n), a)), !0
        },
        ExecDamage: (t, l, e) => {
            var i, o, r = t.PassiveSkillComp.GetSKill(t.SkillId);
            return l && r ? (i = l?.CheckGetComponent(19), l = l?.CheckGetComponent(1)?.ActorLocation, o = t.Owner, !!(i && l && o) && (i.ExecuteBuffDamage({
                DamageDataId: BigInt(e),
                SkillLevel: 1,
                Attacker: o,
                HitPosition: l
            }, {}, r.CombatMessageId), !0)) : (CombatLog_1.CombatLog.Warn("PassiveSkill", t.Owner, "被动技能触发结算失败", ["skillId", t.SkillId]), !1)
        }
    },
    builtinFuncMap = new Map(Object.entries(builtinFunc));
class CharacterPassiveSkillCustomAction {
    static AddCustomAction(t, l, e) {
        var i;
        if (t) return (i = t.ActionScriptParams?.length ? JSON.parse(t.ActionScriptParams) : {}).Owner = l, new ConditionFormula_1.Formula(t.SkillActionScript).SetBuiltinFunctions(e).SetContextBuiltinFunctions(builtinFuncMap).SetDefaultParams(i);
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 85, "被动自定义行为创建失败", ["owner", l.Id])
    }
}
exports.CharacterPassiveSkillCustomAction = CharacterPassiveSkillCustomAction;
//# sourceMappingURL=CharacterPassiveSkillCustomAction.js.map