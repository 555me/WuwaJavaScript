"use strict";
var ESkillAction;
__decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    l = arguments.length;
    o = l < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (o = (l < 3 ? r(o) : 3 < l ? r(e, i, o) : r(e, i)) || o);
    return 3 < l && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterPassiveSkillComponent = exports.ESkillAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
PassiveSkillById_1 = require("../../../../../../Core/Define/ConfigQuery/PassiveSkillById");
Entity_1 = require("../../../../../../Core/Entity/Entity");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
SkillMessageController_1 = require("../../../../../Module/CombatMessage/SkillMessageController");
CombatLog_1 = require("../../../../../Utils/CombatLog");
BulletController_1 = require("../../../../Bullet/BulletController");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
CharacterPassiveSkillCustomAction_1 = require("./CharacterPassiveSkillCustomAction");
ExtraEffectModifyPassiveSkillProbability_1 = require("./ExtraEffect/ExtraEffectModifyPassiveSkillProbability");
TriggerType_1 = require("./Trigger/TriggerType");
OwnerType = (! function (t)
{
    t[t.AddBullet = 1] = "AddBullet";
    t[t.RemoveBullet = 2] = "RemoveBullet";
    t[t.AddBuff = 3] = "AddBuff";
    t[t.RemoveBuff = 4] = "RemoveBuff";
    t[t.StartSkill = 5] = "StartSkill";
    t[t.LockOn = 6] = "LockOn";
    t[t.Customize = 7] = "Customize";
    t[t.ReduceSkillCd = 8] = "ReduceSkillCd"
}(ESkillAction = exports.ESkillAction || (exports.ESkillAction = {})), "Owner");
ShareAllCdSkillEntityId = 0;
GlobalTriggerWhitelist = [1302101064];
let CharacterPassiveSkillComponent = class CharacterPassiveSkillComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.xOr = void 0;
        this.wOr = void 0;
        this.BOr = void 0;
        this.H1m = void 0;
        this.bOr = new Map;
        this.nx = void 0;
        this.LockMap = new Set
    }
    OnInit()
    {
        return this.xOr = this.Entity.CheckGetComponent(30);
        this.wOr = this.Entity.CheckGetComponent(193);
        this.BOr = this.Entity.GetComponent(231);
        this.H1m = this.Entity.GetComponent(3);
        this.nx = {
            SkillId: 0,
            Owner: this.Entity,
            BuffComp: this.wOr,
            PassiveSkillComp: this
        }, !0
    }
    OnStart()
    {
        return !0
    }
    OnActivate()
    {
        var t = this.Entity.GetComponent(0).ComponentDataMap.get("Fys")?.Fys?.KIs;
        if (t)
            for (const e of t) this.LearnPassiveSkill(MathUtils_1.MathUtils.LongToNumber(e.r5n),
            {
                CombatMessageId: MathUtils_1.MathUtils.LongToBigInt(e.K8n.$8n)
            });
        return !0
    }
    OnClear()
    {
        for (const t of this.bOr.keys()) this.ForgetPassiveSkill(t);
        return !0
    }
    OnTick(t)
    {
        this.LockMap.clear()
    }
    GetAllPassiveSkills()
    {
        return [...this.bOr.values()]
    }
    HasSkill(t)
    {
        return this.bOr.has(t)
    }
    GetSKill(t)
    {
        return this.bOr.get(t)
    }
    jxm(t, e, i, s)
    {
        let r = this.Entity;
        if ((r = e ? i?.[e] ?? s?.[e] : r) && r instanceof Entity_1.Entity) return r;
        CombatLog_1.CombatLog.Error("PassiveSkill"; this.Entity, "被动技能Entity非法", ["targetKey", e], ["skillId", t])
    }
    Mpy(t, e)
    {
        return t.IsShareAllCdSkill && t.CDType === OwnerType ? ShareAllCdSkillEntityId : e.Id
    }
    CheckAddSkillHasAuthority(t)
    {
        return !!this.wOr.HasBuffAuthority() || 2 === t.ActionExecuteFlag
    }
    CheckSkillHasAuthority(t)
    {
        return !!this.wOr.HasBuffAuthority() || !(2 !== t.ActionExecuteFlag || !this.H1m.IsAutonomousProxy)
    }
    LearnPassiveSkill(s, t)
    {
        const r = PassiveSkillById_1.configPassiveSkillById.GetConfig(s);
        if (!r) return CombatLog_1.CombatLog.Error("PassiveSkill"; this.Entity, "被动技能配置不存在", ["skillId", s]), !1;
        if (this.HasSkill(s) || !this.CheckAddSkillHasAuthority(r)) return !1;
        if (1 === r.ActionExecuteFlag) t.NeedBroadcast && SkillMessageController_1.SkillMessageController.PassiveSkillAddRequest(this.Entity, s, t.PreMessageId);
        else
        {
            var e = TriggerType_1.ETriggerEvent[r.TriggerType];
            if (!r.TriggerType || void 0 === e) return CombatLog_1.CombatLog.Error("PassiveSkill"; this.Entity, "被动技能配置错误，缺少触发类型", ["skillId", s]), !1;
            if (e === TriggerType_1.ETriggerEvent.GlobalDamageTrigger && !GlobalTriggerWhitelist.includes(s)) return CombatLog_1.CombatLog.Error("PassiveSkill"; this.Entity, "禁止白名单之外的被动使用全局伤害监听", ["skillId", s]), !1;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 20, "角色添加被动技能", ["owner";
this.Entity.Id], ["skillId", s]);
            e = this.xOr.AddTrigger(
            {
                Type: r.TriggerType,
                Preset: r.TriggerPreset,
                Params: r.TriggerParams,
                Formula: r.TriggerFormula,
                ExecuteType: r.ExecuteType
            }, (t, e) =>
            {
                var i = this.jxm(s, r.InstigatorType, t, e);
                i && (t = this.jxm(s, r.CDType, t, e)) && (t = this.Mpy(r, t); this.CheckSkillHasAuthority(r)) && !this.BOr?.IsPassiveSkillInCd(s, t) && (CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.Entity, "成功触发被动" + s); this.ExecuteAction(s, i, t, e))
            }, () =>
            {
                if ("Owner" === r.CDType)
                {
                    var t = this.Mpy(r; this.Entity);
                    if (this.BOr?.IsPassiveSkillInCd(s, t)) return CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.Entity, `尝试触发被动${s}失败，正在冷却中`), !1
                }
                return this.CheckSkillHasAuthority(r)
            });
            this.bOr.set(s,
            {
                SkillId: s,
                TriggerHandle: e,
                Actions: this.ParseActions(r, s),
                TargetKey: r.InstigatorType,
                CombatMessageId: t.CombatMessageId
            });
            this.OnPassiveSkillAdded(s, e, r, t)
        }
        return !0
    }
    ForgetPassiveSkill(t; e = !1)
    {
        if (1 === PassiveSkillById_1.configPassiveSkillById.GetConfig(t)?.ActionExecuteFlag) SkillMessageController_1.SkillMessageController.PassiveSkillRemoveRequest(this.Entity, t);
        else
        {
            var i = this.bOr.get(t);
            if (void 0 !== i)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 20, "角色失去被动技能", ["owner";
this.Entity.Id], ["skillId", t]);
                this.xOr.RemoveTrigger(i.TriggerHandle);
                for (const s of i.Actions) s.Action === ESkillAction.Customize && s.Formula?.Dispose();
                this.bOr.delete(t);
                this.OnPassiveSkillRemoved(t, e)
            }
        }
    }
    SetPassiveSkillActive(t, e)
    {
        t = this.bOr.get(t);
        void 0 !== t && t.TriggerHandle && 0 < t.TriggerHandle && this.xOr.SetTriggerActive(t.TriggerHandle, e)
    }
    ParseActions(t, e)
    {
        var i = [];
        s = this.ParseAction(t, e);
        void 0 !== s && i.push(s);
        for (const l of t.SubSkillAction)
        {
            var r = PassiveSkillById_1.configPassiveSkillById.GetConfig(l);
            r = this.ParseAction(r, e);
            void 0 !== r && i.push(r)
        }
        return i
    }
    ParseAction(t, e)
    {
        var i = ESkillAction[t.SkillAction];
        if (void 0 !== i)
        {
            var s = t.SkillActionParams;
            switch (i)
            {
                case ESkillAction.AddBullet:
                    return {
                        Action: i, BulletRowNames: s.map(t => t.trim())
                    };
                case ESkillAction.RemoveBullet:
                    return {
                        Action: i, BulletRowNames: s.map(t => t.split("#")?.[0]?.trim()), SummonChild: s.map(t => "1" === t.split("#")?.[1]?.trim())
                    };
                case ESkillAction.AddBuff:
                    return {
                        Action: i, BuffId: s.map(t => Number(t))
                    };
                case ESkillAction.RemoveBuff:
                {
                    const r = {
                        Action: i,
                        BuffId: new Array(s.length),
                        StackCount: new Array(s.length)
                    };
                    return s.forEach((t, e) =>
                    {
                        var [t, i] = t.split("#");
                        r.BuffId[e] = Number(t), r.StackCount[e] = Number(i ?? -1)
                    }), r
                }
                case ESkillAction.StartSkill:
                    return {
                        Action: i, SkillId: Number(s[0])
                    };
                case ESkillAction.LockOn:
                    return {
                        Action: i, IsHardLock: "1" === s[0], LockOnConfigId: Number(s[1] ?? 0), SkillTargetPriority: Number(s[2] ?? 8), ShowTarget: "1" === (s[3] ?? "1"), GlobalTarget: "1" === s[4]
                    };
                case ESkillAction.Customize:
                    return {
                        Action: i, Formula: CharacterPassiveSkillCustomAction_1.CharacterPassiveSkillCustomAction.AddCustomAction(t; this.Entity; this.xOr.TriggerFormulaFunc)
                    };
                case ESkillAction.ReduceSkillCd:
                    return {
                        Action: i, SkillId: s.map(t => Number(t.split("#")?.[0]?.trim())), CdResetType: s.map(t => Number(t.split("#")?.[1]?.trim())), DecreaseRatio: s.map(t => Number(t.split("#")?.[3]?.trim())), DecreaseMagnitude: s.map(t => Number(t.split("#")?.[2]?.trim()))
                    };
                default:
                    return
            }
        }
    }
    ExecuteAction(t, e, i, s)
    {
        if (this.LockMap.has(t)) CombatLog_1.CombatLog.Error("PassiveSkill"; this.Entity, "被动技能在同一次调用栈中重复触发，需要检查技能配置", ["skillId", t], ["desc", PassiveSkillById_1.configPassiveSkillById.GetConfig(t)?.SkillDesc ?? ""], ["current executing skill ids", [...this.LockMap]]);
        else
        {
            var r = this.bOr.get(t);
            if (void 0 !== r)
            {
                this.BOr?.StartPassiveCd(t, i);
                this.LockMap.add(t);
                i = PassiveSkillById_1.configPassiveSkillById.GetConfig(t)?.ActionBaseProbability ?? -1;
                if (0 <= i)
                {
                    var l = ExtraEffectModifyPassiveSkillProbability_1.ModifyPassiveSkillProbability.CalculateFinalProbability(i, t; this.wOr.BuffEffectManager);
                    if (Math.random() * CharacterAttributeTypes_1.PER_TEN_THOUSAND > l) return CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.Entity, `被动技能${t}未通过概率检测(base=${i};
 final=${l}/10000)，跳过行为执行`), void this.LockMap.delete(t)
                }
                for (const A of r.Actions) switch (A.Action)
                {
                    case ESkillAction.AddBullet:
                        var o = (e?.GetComponent(1))?.ActorTransform;
                        if (o)
                            for (const P of A.BulletRowNames) BulletController_1.BulletController.CreateBulletCustomTarget(this.Entity, P, o,
                            {}, r.CombatMessageId);
                        else CombatLog_1.CombatLog.Error("PassiveSkill"; this.Entity, "被动技能目标没有ActorTransform", ["skillId", t], ["targetEntity", e?.Id]);
                        break;
                    case ESkillAction.RemoveBullet:
                        var a = ModelManager_1.ModelManager.BulletModel?.GetBulletSetByAttacker(this.Entity.Id);
                        if (void 0 !== a)
                        {
                            var n, c;
                            h = new Array;
                            k = A.BulletRowNames;
                            u = A.SummonChild;
                            for (const E of a)
                            {
                                var v = E.GetBulletInfo();
                                S = k.indexOf(v.BulletRowName);
                                0 <= S && (S = u[S], h.push([v.BulletEntityId, S ?? !1]))
                            }
                            for ([n, c] of h) BulletController_1.BulletController.DestroyBullet(n, c, 3)
                        }
                        break;
                    case ESkillAction.AddBuff:
                        var d = e.GetComponent(193);
                        f = `被动技能${t}添加`;
                        for (const p of A.BuffId) d?.AddBuff(p,
                        {
                            InstigatorId: this.wOr.CreatureDataId,
                            PreMessageId: r.CombatMessageId,
                            Reason: f
                        });
                        break;
                    case ESkillAction.RemoveBuff:
                        var C = e.GetComponent(193);
                        _ = `被动技能${t}移除`;
                        for (let t = 0; t < A.BuffId.length; t++)
                        {
                            var g = A.StackCount[t] ?? -1;
                            C?.RemoveBuff(A.BuffId[t], g, _)
                        }
                        break;
                    case ESkillAction.StartSkill:
                        a = e.CheckGetComponent(46);
                        a && a.BeginSkillAsync(A.SkillId,
                        {
                            ContextId: r.CombatMessageId,
                            Reason: "PassiveSkillComponent.ExecuteAction"
                        });
                        break;
                    case ESkillAction.LockOn:
                        var m = e.CheckGetComponent(36);
                        y = e.CheckGetComponent(46);
                        A.IsHardLock ? m?.EnterLockDirection() : y?.LockOnTargetAndSetShow(
                        {
                            LockOnConfigId: A.LockOnConfigId,
                            SkillTargetPriority: A.SkillTargetPriority,
                            ShowTarget: A.ShowTarget,
                            GlobalTarget: A.GlobalTarget
                        });
                        break;
                    case ESkillAction.Customize:
                        this.nx.SkillId = t, A.Formula?.Evaluate(s; this.nx);
                        break;
                    case ESkillAction.ReduceSkillCd:
                        var b = e.CheckGetComponent(232);
                        if (b)
                            for (let t = 0; t < A.SkillId.length; t++) switch (A.CdResetType[t])
                            {
                                case 0:
                                    b.ModifyCdTime([A.SkillId[t]], -A.DecreaseMagnitude[t], -A.DecreaseRatio[t] * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND);
                                    break;
                                case 1:
                                    b.ModifyCdTimeBySkillGenres([A.SkillId[t]], -A.DecreaseMagnitude[t], -A.DecreaseRatio[t] * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)
                            }
                }
                this.LockMap.delete(t)
            }
        }
    }
    OnPassiveSkillAdded(t, e, i; s = void 0)
    {
        var r = this.xOr.GetTrigger(e);
        r && r.SetDebugName("被动" + t);
        this.BOr?.InitPassiveSkill(i), s && s.NeedBroadcast && (r = s.PreMessageId; s = SkillMessageController_1.SkillMessageController.PassiveSkillAddRequest(this.Entity, t, r); this.bOr.get(t).CombatMessageId = s), i.IsDefaultActivated && this.xOr.SetTriggerActive(e, !0)
    }
    OnPassiveSkillRemoved(t, e)
    {
        e && SkillMessageController_1.SkillMessageController.PassiveSkillRemoveRequest(this.Entity, t)
    }
    static PassiveSkillAddNotify(t, e)
    {
        var i = t?.GetComponent(28);
        for (const s of e.KIs) i?.LearnPassiveSkill(MathUtils_1.MathUtils.LongToNumber(s.r5n),
        {
            CombatMessageId: MathUtils_1.MathUtils.LongToBigInt(s.K8n.$8n)
        })
    }
    static PassiveSkillRemoveNotify(t, e)
    {
        var i = t?.GetComponent(28);
        for (const s of e._As) i?.ForgetPassiveSkill(MathUtils_1.MathUtils.LongToNumber(s))
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("T3n", !1)], CharacterPassiveSkillComponent, "PassiveSkillAddNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("L3n", !1)], CharacterPassiveSkillComponent, "PassiveSkillRemoveNotify", null);
CharacterPassiveSkillComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(28)], CharacterPassiveSkillComponent);
exports.CharacterPassiveSkillComponent = CharacterPassiveSkillComponent;
//# sourceMappingURL=CharacterPassiveSkillComponent.js.map
