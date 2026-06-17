"use strict";
var ESkillAction, __decorate = this && this.__decorate || function (t, e, i, s) {
    var r, l = arguments.length,
        o = l < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (o = (l < 3 ? r(o) : 3 < l ? r(e, i, o) : r(e, i)) ||
            o);
    return 3 < l && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterPassiveSkillComponent = exports.ESkillAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    PassiveSkillById_1 = require("../../../../../../Core/Define/ConfigQuery/PassiveSkillById"),
    Entity_1 = require("../../../../../../Core/Entity/Entity"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage"),
    SkillMessageController_1 = require("../../../../../Module/CombatMessage/SkillMessageController"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    BulletController_1 = require("../../../../Bullet/BulletController"),
    CharacterAttributeTypes_1 = require("./CharacterAttributeTypes"),
    CharacterPassiveSkillCustomAction_1 = require("./CharacterPassiveSkillCustomAction"),
    TriggerType_1 = require("./Trigger/TriggerType"),
    GlobalTriggerWhitelist = (! function (t) {
        t[t.AddBullet = 1] = "AddBullet", t[t.RemoveBullet = 2] = "RemoveBullet", t[t.AddBuff = 3] = "AddBuff", t[t
            .RemoveBuff = 4] = "RemoveBuff", t[t.StartSkill = 5] = "StartSkill", t[t.LockOn = 6] = "LockOn", t[t
            .Customize = 7] = "Customize", t[t.ReduceSkillCd = 8] = "ReduceSkillCd"
    }(ESkillAction = exports.ESkillAction || (exports.ESkillAction = {})), [1302101064]);
let CharacterPassiveSkillComponent = class CharacterPassiveSkillComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.xOr = void 0, this.wOr = void 0, this.BOr = void 0, this.H1m = void 0, this
            .bOr = new Map, this.nx = void 0, this.LockMap = new Set
    }
    OnInit() {
        return this.xOr = this.Entity.CheckGetComponent(30), this.wOr = this.Entity.CheckGetComponent(188), this
            .BOr = this.Entity.GetComponent(223), this.H1m = this.Entity.GetComponent(3), this.nx = {
                SkillId: 0,
                Owner: this.Entity,
                BuffComp: this.wOr,
                PassiveSkillComp: this
            }, !0
    }
    OnStart() {
        return !0
    }
    OnActivate() {
        var t = this.Entity.GetComponent(0)
            .ComponentDataMap.get("Fys")
            ?.Fys?.KIs;
        if (t)
            for (const e of t) this.LearnPassiveSkill(MathUtils_1.MathUtils.LongToNumber(e.r5n), {
                CombatMessageId: MathUtils_1.MathUtils.LongToBigInt(e.K8n.$8n)
            });
        return !0
    }
    OnClear() {
        for (const t of this.bOr.keys()) this.ForgetPassiveSkill(t);
        return !0
    }
    OnTick(t) {
        this.LockMap.clear()
    }
    GetAllPassiveSkills() {
        return [...this.bOr.values()]
    }
    HasSkill(t) {
        return this.bOr.has(t)
    }
    GetSKill(t) {
        return this.bOr.get(t)
    }
    jxm(t, e, i, s) {
        let r = this.Entity;
        if ((r = e ? i?.[e] ?? s?.[e] : r) && r instanceof Entity_1.Entity) return r;
        CombatLog_1.CombatLog.Error("PassiveSkill", this.Entity, "被动技能Entity非法", ["targetKey", e], ["skillId",
            t])
    }
    CheckAddSkillHasAuthority(t) {
        return !!this.wOr.HasBuffAuthority() || 2 === t.ActionExecuteFlag
    }
    CheckSkillHasAuthority(t) {
        return !!this.wOr.HasBuffAuthority() || !(2 !== t.ActionExecuteFlag || !this.H1m.IsAutonomousProxy)
    }
    LearnPassiveSkill(s, t) {
        const r = PassiveSkillById_1.configPassiveSkillById.GetConfig(s);
        if (!r) return CombatLog_1.CombatLog.Error("PassiveSkill", this.Entity, "被动技能配置不存在", ["skillId", s]), !
        1;
        if (this.HasSkill(s) || !this.CheckAddSkillHasAuthority(r)) return !1;
        if (1 === r.ActionExecuteFlag) t.NeedBroadcast && SkillMessageController_1.SkillMessageController
            .PassiveSkillAddRequest(this.Entity, s, t.PreMessageId);
        else {
            var e = TriggerType_1.ETriggerEvent[r.TriggerType];
            if (!r.TriggerType || void 0 === e) return CombatLog_1.CombatLog.Error("PassiveSkill", this.Entity,
                "被动技能配置错误，缺少触发类型", ["skillId", s]), !1;
            if (e === TriggerType_1.ETriggerEvent.GlobalDamageTrigger && !GlobalTriggerWhitelist.includes(s))
                return CombatLog_1.CombatLog.Error("PassiveSkill", this.Entity, "禁止白名单之外的被动使用全局伤害监听", [
                    "skillId", s
                ]), !1;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 19, "角色添加被动技能", ["owner", this.Entity.Id], [
                "skillId", s
            ]);
            e = this.xOr.AddTrigger({
                Type: r.TriggerType,
                Preset: r.TriggerPreset,
                Params: r.TriggerParams,
                Formula: r.TriggerFormula,
                ExecuteType: r.ExecuteType
            }, (t, e) => {
                var i = this.jxm(s, r.InstigatorType, t, e);
                i && (t = this.jxm(s, r.CDType, t, e)) && this.CheckSkillHasAuthority(r) && !this.BOr
                    ?.IsPassiveSkillInCd(s, t.Id) && this.ExecuteAction(s, i, t, e)
            }, () => {
                if ("Owner" === r.CDType && this.BOr?.IsPassiveSkillInCd(s, this.Entity.Id)) return !1;
                return this.CheckSkillHasAuthority(r)
            });
            this.bOr.set(s, {
                SkillId: s,
                TriggerHandle: e,
                Actions: this.ParseActions(r, s),
                TargetKey: r.InstigatorType,
                CombatMessageId: t.CombatMessageId
            }), this.OnPassiveSkillAdded(s, e, r, t)
        }
        return !0
    }
    ForgetPassiveSkill(t, e = !1) {
        if (1 === PassiveSkillById_1.configPassiveSkillById.GetConfig(t)
            ?.ActionExecuteFlag) SkillMessageController_1.SkillMessageController.PassiveSkillRemoveRequest(this
            .Entity, t);
        else {
            var i = this.bOr.get(t);
            if (void 0 !== i) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 19, "角色失去被动技能", ["owner", this.Entity.Id], [
                    "skillId", t
                ]), this.xOr.RemoveTrigger(i.TriggerHandle);
                for (const s of i.Actions) s.Action === ESkillAction.Customize && s.Formula?.Dispose();
                this.bOr.delete(t), this.OnPassiveSkillRemoved(t, e)
            }
        }
    }
    SetPassiveSkillActive(t, e) {
        t = this.bOr.get(t);
        void 0 !== t && t.TriggerHandle && 0 < t.TriggerHandle && this.xOr.SetTriggerActive(t.TriggerHandle, e)
    }
    ParseActions(t, e) {
        var i = [],
            s = this.ParseAction(t, e);
        void 0 !== s && i.push(s);
        for (const l of t.SubSkillAction) {
            var r = PassiveSkillById_1.configPassiveSkillById.GetConfig(l),
                r = this.ParseAction(r, e);
            void 0 !== r && i.push(r)
        }
        return i
    }
    ParseAction(t, e) {
        var i = ESkillAction[t.SkillAction];
        if (void 0 !== i) {
            var s = t.SkillActionParams;
            switch (i) {
                case ESkillAction.AddBullet:
                    return {
                        Action: i, BulletRowNames: s.map(t => t.trim())
                    };
                case ESkillAction.RemoveBullet:
                    return {
                        Action: i, BulletRowNames: s.map(t => t.split("#")
                            ?.[0]?.trim()), SummonChild: s.map(t => "1" === t.split("#")
                            ?.[1]?.trim())
                    };
                case ESkillAction.AddBuff:
                    return {
                        Action: i, BuffId: s.map(t => Number(t))
                    };
                case ESkillAction.RemoveBuff: {
                    const r = {
                        Action: i,
                        BuffId: new Array(s.length),
                        StackCount: new Array(s.length)
                    };
                    return s.forEach((t, e) => {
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
                        Action: i, IsHardLock: "1" === s[0], LockOnConfigId: Number(s[1] ?? 0),
                            SkillTargetPriority: Number(s[2] ?? 8), ShowTarget: "1" === (s[3] ?? "1"),
                            GlobalTarget: "1" === s[4]
                    };
                case ESkillAction.Customize:
                    return {
                        Action: i, Formula: CharacterPassiveSkillCustomAction_1
                            .CharacterPassiveSkillCustomAction.AddCustomAction(t, this.Entity, this.xOr
                                .TriggerFormulaFunc)
                    };
                case ESkillAction.ReduceSkillCd:
                    return {
                        Action: i, SkillId: s.map(t => Number(t.split("#")
                            ?.[0]?.trim())), CdResetType: s.map(t => Number(t.split("#")
                            ?.[1]?.trim())), DecreaseRatio: s.map(t => Number(t.split("#")
                            ?.[3]?.trim())), DecreaseMagnitude: s.map(t => Number(t.split("#")
                            ?.[2]?.trim()))
                    };
                default:
                    return
            }
        }
    }
    ExecuteAction(t, e, i, s) {
        if (this.LockMap.has(t)) CombatLog_1.CombatLog.Error("PassiveSkill", this.Entity,
            "被动技能在同一次调用栈中重复触发，需要检查技能配置", ["skillId", t], ["desc", PassiveSkillById_1.configPassiveSkillById
                .GetConfig(t)
                ?.SkillDesc ?? ""
            ], ["current executing skill ids", [...this.LockMap]]);
        else {
            var r = this.bOr.get(t);
            if (void 0 !== r) {
                this.BOr?.StartPassiveCd(t, i.Id), this.LockMap.add(t);
                for (const y of r.Actions) switch (y.Action) {
                    case ESkillAction.AddBullet:
                        var l = (e?.GetComponent(1))
                            ?.ActorTransform;
                        if (l)
                            for (const b of y.BulletRowNames) BulletController_1.BulletController
                                .CreateBulletCustomTarget(this.Entity, b, l, {}, r.CombatMessageId);
                        else CombatLog_1.CombatLog.Error("PassiveSkill", this.Entity,
                            "被动技能目标没有ActorTransform", ["skillId", t], ["targetEntity", e?.Id]);
                        break;
                    case ESkillAction.RemoveBullet:
                        var o = ModelManager_1.ModelManager.BulletModel?.GetBulletSetByAttacker(this.Entity
                            .Id);
                        if (void 0 !== o) {
                            var a, n, c = new Array,
                                h = y.BulletRowNames,
                                u = y.SummonChild;
                            for (const P of o) {
                                var k = P.GetBulletInfo(),
                                    v = h.indexOf(k.BulletRowName);
                                0 <= v && (v = u[v], c.push([k.BulletEntityId, v ?? !1]))
                            }
                            for ([a, n] of c) BulletController_1.BulletController.DestroyBullet(a, n, 3)
                        }
                        break;
                    case ESkillAction.AddBuff:
                        var S = e.GetComponent(188),
                            d = `被动技能${t}添加`;
                        for (const p of y.BuffId) S?.AddBuff(p, {
                            InstigatorId: this.wOr.CreatureDataId,
                            PreMessageId: r.CombatMessageId,
                            Reason: d
                        });
                        break;
                    case ESkillAction.RemoveBuff:
                        var C = e.GetComponent(188),
                            f = `被动技能${t}移除`;
                        for (let t = 0; t < y.BuffId.length; t++) {
                            var g = y.StackCount[t] ?? -1;
                            C?.RemoveBuff(y.BuffId[t], g, f)
                        }
                        break;
                    case ESkillAction.StartSkill:
                        o = e.CheckGetComponent(45);
                        o && o.BeginSkillAsync(y.SkillId, {
                            ContextId: r.CombatMessageId,
                            Reason: "PassiveSkillComponent.ExecuteAction"
                        });
                        break;
                    case ESkillAction.LockOn:
                        var _ = e.CheckGetComponent(36),
                            m = e.CheckGetComponent(45);
                        y.IsHardLock ? _?.EnterLockDirection() : m?.LockOnTargetAndSetShow({
                            LockOnConfigId: y.LockOnConfigId,
                            SkillTargetPriority: y.SkillTargetPriority,
                            ShowTarget: y.ShowTarget,
                            GlobalTarget: y.GlobalTarget
                        });
                        break;
                    case ESkillAction.Customize:
                        this.nx.SkillId = t, y.Formula?.Evaluate(s, this.nx);
                        break;
                    case ESkillAction.ReduceSkillCd:
                        var A = e.CheckGetComponent(224);
                        if (A)
                            for (let t = 0; t < y.SkillId.length; t++) switch (y.CdResetType[t]) {
                                case 0:
                                    A.ModifyCdTime([y.SkillId[t]], -y.DecreaseMagnitude[t], -y
                                        .DecreaseRatio[t] * CharacterAttributeTypes_1
                                        .DIVIDED_TEN_THOUSAND);
                                    break;
                                case 1:
                                    A.ModifyCdTimeBySkillGenres([y.SkillId[t]], -y.DecreaseMagnitude[t],
                                        -y.DecreaseRatio[t] * CharacterAttributeTypes_1
                                        .DIVIDED_TEN_THOUSAND)
                            }
                }
                this.LockMap.delete(t)
            }
        }
    }
    OnPassiveSkillAdded(t, e, i, s = void 0) {
        this.xOr.GetTrigger(e);
        this.BOr?.InitPassiveSkill(i), s && s.NeedBroadcast && (s = s.PreMessageId, s = SkillMessageController_1
            .SkillMessageController.PassiveSkillAddRequest(this.Entity, t, s), this.bOr.get(t)
            .CombatMessageId = s), i.IsDefaultActivated && this.xOr.SetTriggerActive(e, !0)
    }
    OnPassiveSkillRemoved(t, e) {
        e && SkillMessageController_1.SkillMessageController.PassiveSkillRemoveRequest(this.Entity, t)
    }
    static PassiveSkillAddNotify(t, e) {
        var i = t?.GetComponent(28);
        for (const s of e.KIs) i?.LearnPassiveSkill(MathUtils_1.MathUtils.LongToNumber(s.r5n), {
            CombatMessageId: MathUtils_1.MathUtils.LongToBigInt(s.K8n.$8n)
        })
    }
    static PassiveSkillRemoveNotify(t, e) {
        var i = t?.GetComponent(28);
        for (const s of e._As) i?.ForgetPassiveSkill(MathUtils_1.MathUtils.LongToNumber(s))
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("T3n", !1)], CharacterPassiveSkillComponent, "PassiveSkillAddNotify",
    null), __decorate([CombatMessage_1.CombatNet.Listen("L3n", !1)], CharacterPassiveSkillComponent,
        "PassiveSkillRemoveNotify", null), CharacterPassiveSkillComponent = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(28)], CharacterPassiveSkillComponent), exports.CharacterPassiveSkillComponent =
    CharacterPassiveSkillComponent;
//# sourceMappingURL=CharacterPassiveSkillComponent.js.map
