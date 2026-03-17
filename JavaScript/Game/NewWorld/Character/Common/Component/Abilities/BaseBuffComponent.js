"use strict";
var BaseBuffComponent_1, __decorate = this && this.__decorate || function(t, e, f, i) {
    var o, s = arguments.length,
        r = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, f) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, f, i);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (r = (s < 3 ? o(r) : 3 < s ? o(e, f, r) : o(e, f)) || r);
    return 3 < s && r && Object.defineProperty(e, f, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseBuffComponent = void 0;
const cpp_1 = require("cpp"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Stats_1 = require("../../../../../../Core/Common/Stats"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    NetDefine_1 = require("../../../../../../Core/Define/Net/NetDefine"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    RandomSystem_1 = require("../../../../../../Core/Random/RandomSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    StatDefine_1 = require("../../../../../Common/StatDefine"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage"),
    SkillMessageController_1 = require("../../../../../Module/CombatMessage/SkillMessageController"),
    SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    ActiveBuff_1 = require("./Buff/ActiveBuff"),
    ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs"),
    BuffTypes_1 = require("./Buff/BuffTypes"),
    CharacterAttributeTypes_1 = require("./CharacterAttributeTypes"),
    CharacterBuffIds_1 = require("./CharacterBuffIds"),
    ExtraEffectDefine_1 = require("./ExtraEffect/ExtraEffectDefine"),
    GameplayCueController_1 = require("./GameplayCueSFX/Controller/GameplayCueController");
let BaseBuffComponent = BaseBuffComponent_1 = class BaseBuffComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.CreatureDataComponent = void 0, this.DeathComponent = void 0, this.BuffContainer = new Map, this.BuffIdToHandleMap = new Map, this.BuffGarbageSet = new Set, this.WaitRemoveBuffResponse = new Map, this.PendingAddBuff = new Map, this.BuffEffectManager = void 0, this.TagListenerDict = new Map, this.BuffListenerDict = new Map, this.TagImmuneListenerDict = new Map, this.VictimTagListenerDict = new Map, this.VictimBuffListenerDict = new Map, this.BuffRoutineExpirationLock = new Map, this.EffectTimeoutMap = new Map, this.CHu = new Set, this.Mbr = 0, this.TriggerMap = new Map, this.OwnerBuffTimeModifiers = new Map, this.InstigatorBuffTimeModifiers = new Map, this.BuffStackModifiers = new Map, this.C7g = !1, this.Buff2CueMap = new Map, this.u5g = new Set, this.p7g = [], this.c5g = new Set, this.SeamlessTravelBuffCue = void 0, this.IHg = 0
    }
    get CreatureDataId() {
        return this.CreatureDataComponent.GetCreatureDataId()
    }
    GetDebugName() {
        return ""
    }
    OnInit() {
        return super.OnInit(), this.CreatureDataComponent = this.Entity.GetComponent(0), this.DeathComponent = this.Entity.GetComponent(15), !0
    }
    OnClear() {
        ControllerHolder_1.ControllerHolder.BuffController.UnregisterBuffComponent(this);
        var t = this.BuffEffectManager;
        if (t) {
            for (const e of t.GetAllEffects()) e?.OnRemoved(!0);
            t.Clear()
        }
        return this.BuffContainer.clear(), this.BuffGarbageSet.clear(), this.EffectTimeoutMap.clear(), this.CHu.clear(), !(this.SeamlessTravelBuffCue = void 0)
    }
    OnTick(t) {
        return this.BuffLock = 0, this.CHu.clear(), !0
    }
    InitBornBuff() {}
    NeedBroadcastBuff(t, e = !1) {
        return !e && !t?.Config.OnlyLocalAdd && this.HasBuffAuthority()
    }
    HasBuffAuthority() {
        return !1
    }
    NeedAddBuffOrder(t) {
        return !0
    }
    GetEntity() {}
    GetExactEntity() {
        return this.Entity
    }
    GetAttributeComponent() {}
    GetTagComponent() {}
    GetSkillComponent() {}
    GetPassiveSkillComponent() {
        return this.GetEntity()?.GetComponent(26)
    }
    GetActorComponent() {}
    GetCueComponent() {}
    GetTimeScale() {
        return 0
    }
    GetLogicTimeScale() {
        return 1
    }
    lSa(t, e, f) {
        let i = t.get(e);
        i || t.set(e, i = new Set), i.add(f)
    }
    EUi(t, e, f, i) {
        let o = t.get(e),
            s = (o || t.set(e, o = new Map), o.get(f));
        s || o.set(f, s = new Set), s.add(i)
    }
    _Sa(t, e, f) {
        var i = t.get(e);
        i && (i.delete(f), i.size <= 0) && t.delete(e)
    }
    uSa(t, e, f, i) {
        var o, s = t.get(e);
        s && (o = s.get(f)) && (o.delete(i), o.size <= 0) && (s.delete(f), s.size <= 0) && t.delete(e)
    }
    GetInvolvedTags(t) {
        var e = [];
        if (t.ActivateTagRequirements && e.push(...t.ActivateTagRequirements), t.ActivateTagIgnores && e.push(...t.ActivateTagIgnores), t.RemoveTagExistAll && e.push(...t.RemoveTagExistAll), t.RemoveTagExistAny && e.push(...t.RemoveTagExistAny), t.RemoveTagIgnores && e.push(...t.RemoveTagIgnores), t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type) {
                case 101:
                case 102:
                case 103:
                case 104:
                case 105:
                case 106:
                case 107:
                case 108:
                    e.push(...f.Tags)
            }
        return e
    }
    GetInvolvedBuffIds(t) {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type) {
                case 109:
                case 110:
                case 111:
                case 112:
                case 113:
                case 114:
                case 115:
                case 116:
                    e.push(...f.Buffs)
            }
        return e
    }
    GetInvolvedInstigatorTags(t) {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                    e.push(...f.Tags)
            }
        return e
    }
    GetInvolvedInstigatorBuffIds(t) {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type) {
                case 9:
                case 10:
                case 11:
                case 12:
                case 13:
                case 14:
                case 15:
                case 16:
                    e.push(...f.Buffs)
            }
        return e
    }
    MarkListenerBuff(t) {
        if (this.NeedCheck(t.Config)) {
            var e = t.Config;
            if (e) {
                var f = t.Handle;
                for (const s of this.GetInvolvedTags(e)) this.lSa(this.TagListenerDict, s, f);
                for (const r of this.GetInvolvedBuffIds(e)) this.lSa(this.BuffListenerDict, r, f);
                if (e.ImmuneTags)
                    for (const a of e.ImmuneTags.values()) this.lSa(this.TagImmuneListenerDict, a, f);
                var i = t.GetInstigatorBuffComponent(),
                    o = this.CreatureDataComponent?.GetCreatureDataId();
                if (i && o) {
                    for (const n of this.GetInvolvedInstigatorTags(e)) i.EUi(i.VictimTagListenerDict, n, o, f);
                    for (const u of this.GetInvolvedInstigatorBuffIds(e)) i.EUi(i.VictimBuffListenerDict, u, o, f)
                }
            }
        }
    }
    RemoveListenerBuff(t) {
        if (this.NeedCheck(t.Config)) {
            var e = t.Config;
            if (e) {
                var f = t.Handle;
                for (const s of this.GetInvolvedTags(e)) this._Sa(this.TagListenerDict, s, f);
                for (const r of this.GetInvolvedBuffIds(e)) this._Sa(this.BuffListenerDict, r, f);
                if (e.ImmuneTags)
                    for (const a of e.ImmuneTags.values()) this._Sa(this.TagImmuneListenerDict, a, f);
                var i = t.GetInstigatorBuffComponent(),
                    o = this.CreatureDataComponent?.GetCreatureDataId();
                if (i && o) {
                    for (const n of this.GetInvolvedInstigatorTags(e)) i.uSa(i.VictimTagListenerDict, n, o, f);
                    for (const u of this.GetInvolvedInstigatorBuffIds(e)) i.uSa(i.VictimBuffListenerDict, u, o, f)
                }
            }
        }
    }
    CheckWhenTagChanged(t) {
        BaseBuffComponent_1.u__.Start(), this.BuffLock++;
        const e = this.TagListenerDict.get(t);
        var f = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
        if (e) {
            for (const l of [...e]) {
                var i = this.GetBuffByHandle(l);
                i && this.CheckRemove(i.Config, i.GetInstigator()) && this.RemoveBuffInner(l, -1, !0, `因为tag ${f}的变化触发`)
            }
            for (const B of [...e]) {
                var o, s = this.GetBuffByHandle(B);
                s ? (o = this.CheckActivate(s.Config, s.GetInstigator())) !== s.IsActive() && this.OnBuffActiveChanged(s, o) : this._Sa(this.TagListenerDict, t, B)
            }
        }
        var r = this.VictimTagListenerDict.get(t);
        if (r) {
            for (const [d, e] of [...r])
                for (const _ of [...e]) {
                    var a = ModelManager_1.ModelManager.CreatureModel.GetEntity(d)?.Entity?.GetComponent(223),
                        n = a?.GetBuffByHandle(_);
                    a && n && a.CheckRemove(n.Config, n.GetInstigator()) && a.RemoveBuffInner(_, -1, !0, `因为施加者的tag ${f}的变化触发`)
                }
            for (const [C, e] of [...r])
                for (const v of [...e]) {
                    var u, h = ModelManager_1.ModelManager.CreatureModel.GetEntity(C)?.Entity?.GetComponent(223),
                        c = h?.GetBuffByHandle(v);
                    h && c ? (u = h.CheckActivate(c.Config, c.GetInstigator())) !== c.IsActive() && h?.OnBuffActiveChanged(c, u) : this.uSa(this.VictimTagListenerDict, t, C, v)
                }
        }
        this.BuffLock--, BaseBuffComponent_1.u__.Stop()
    }
    CheckWhenBuffChanged(t) {
        BaseBuffComponent_1.d__.Start();
        const e = this.BuffListenerDict.get(t);
        if (e) {
            this.BuffLock++;
            for (const c of [...e]) {
                var f = this.GetBuffByHandle(c);
                f && this.CheckRemove(f.Config, f.GetInstigator()) && this.RemoveBuffInner(c, -1, !0, `因为buff ${t}的变化触发`)
            }
            for (const l of [...e]) {
                var i, o = this.GetBuffByHandle(l);
                o ? (i = this.CheckActivate(o.Config, o.GetInstigator())) !== o.IsActive() && this.OnBuffActiveChanged(o, i) : this._Sa(this.BuffListenerDict, t, l)
            }
            this.BuffLock--
        }
        var s = this.VictimBuffListenerDict.get(t);
        if (s) {
            this.BuffLock++;
            for (const [B, e] of [...s])
                for (const d of [...e]) {
                    var r = ModelManager_1.ModelManager.CreatureModel.GetEntity(B)?.Entity?.GetComponent(223),
                        a = r?.GetBuffByHandle(d);
                    r && a && r.CheckRemove(a.Config, a.GetInstigator()) && r.RemoveBuffInner(d, -1, !0, `因为施加者的buff ${t}的变化触发`)
                }
            for (const [_, e] of [...s])
                for (const C of [...e]) {
                    var n, u = ModelManager_1.ModelManager.CreatureModel.GetEntity(_)?.Entity?.GetComponent(223),
                        h = u?.GetBuffByHandle(C);
                    u && h ? (n = u.CheckActivate(h.Config, h.GetInstigator())) !== h.IsActive() && u?.OnBuffActiveChanged(h, n) : this.uSa(this.VictimBuffListenerDict, t, _, C)
                }
            this.BuffLock--
        }
        BaseBuffComponent_1.d__.Stop()
    }
    AddBuffRoutineExpirationLock(t) {
        var e = this.BuffRoutineExpirationLock.get(t) ?? 0;
        this.BuffRoutineExpirationLock.set(t, e + 1)
    }
    RemoveBuffRoutineExpirationLock(t) {
        var e = this.BuffRoutineExpirationLock.get(t) ?? 0;
        e <= 1 ? this.BuffRoutineExpirationLock.delete(t) : this.BuffRoutineExpirationLock.set(t, e - 1)
    }
    HasBuffRoutineExpirationLock(t) {
        return 0 < (this.BuffRoutineExpirationLock.get(t) ?? 0)
    }
    IsPaused() {
        return !1
    }
    RefreshTimeScale() {
        var t = this.GetTimeScale(),
            e = this.IsPaused();
        for (const f of this.BuffContainer.values()) f.OnTimeScaleChanged(t, e)
    }
    OnChangeTimeDilation() {
        return this.RefreshTimeScale(), !0
    }
    NeedCheck(t) {
        return !!t && (t.Id === ActiveBuffConfigs_1.DYNAMIC_BUFF_ID || this.HasBuffAuthority())
    }
    CheckAdd(t, e, f) {
        if (f) return !0;
        if (!f && this.NeedCheck(t)) {
            if (this.DeathComponent?.IsDead() && t.EffectInfos?.some(t => 36 === t.ExtraEffectId)) return !1;
            const i = this.GetTagComponent();
            f = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity;
            const o = f?.GetComponent(218);
            if (t.Probability < CharacterAttributeTypes_1.PER_TEN_THOUSAND && RandomSystem_1.default.GetRandomPercent() > t.Probability) return !1;
            if (!i) return !1;
            if (t.AddTagIgnores?.some(t => i.HasTag(t)) || t.AddTagRequirements?.some(t => !i.HasTag(t))) return !1;
            if (this.CheckRemove(t, f)) return !1;
            if (t.RemoveTagIgnores && 0 < t.RemoveTagIgnores.length && !t.RemoveTagIgnores.some(t => i.HasTag(t))) return !1;
            e = t.RemoveTagExistAll ?? [];
            if (0 < e.length && e.every(t => i.HasTag(t))) return !1;
            f = t.RemoveTagExistAny ?? [];
            if (0 < f.length && f.some(t => i.HasTag(t))) return !1;
            if (o && (t.AddInstigatorTagIgnores?.some(t => o.HasTag(t)) || t.AddInstigatorTagRequirements?.some(t => !o.HasTag(t)))) return !1
        }
        return !this.CheckImmune(t)
    }
    CheckImmune(t) {
        for (const i of this.TagImmuneListenerDict.keys())
            if (t.GrantedTags?.some(t => GameplayTagUtils_1.GameplayTagUtils.IsChildTag(t, i)))
                for (const o of this.TagImmuneListenerDict.get(i).keys()) {
                    var e = this.BuffContainer.get(o),
                        f = e?.Config;
                    if (f && e && e.IsValid() && e.IsActive() && t.GrantedTags) {
                        f = GameplayTagUtils_1.GameplayTagUtils.HasAll(t.GrantedTags, f.ImmuneTags) && !GameplayTagUtils_1.GameplayTagUtils.HasAny(t.GrantedTags, f.ImmuneTagIgnores);
                        if (e?.IsActive() && f) return !0
                    }
                }
        return !1
    }
    HasTagRemoveCheck(t) {
        return !!(t.RemoveTagIgnores?.length || t.RemoveTagExistAll?.length || t.RemoveTagExistAny?.length) || !!t.BuffAction?.some(t => BuffTypes_1.actionTagRemove.has(t.Type))
    }
    CheckRemoveAction(t, e) {
        if (t.BuffAction) {
            const f = e?.GetComponent(218),
                i = e?.GetComponent(223),
                o = this.GetTagComponent();
            for (const s of t.BuffAction) switch (s.Type) {
                case 2:
                    if (f && s.Tags.every(t => f.HasTag(t))) return !0;
                    break;
                case 1:
                    if (f && s.Tags.some(t => f.HasTag(t))) return !0;
                    break;
                case 4:
                    if (f && s.Tags.every(t => !f.HasTag(t))) return !0;
                    break;
                case 3:
                    if (f && s.Tags.some(t => !f.HasTag(t))) return !0;
                    break;
                case 10:
                    if (i && s.Buffs.every(t => i.HasActiveBuff(t))) return !0;
                    break;
                case 9:
                    if (i && s.Buffs.some(t => i.HasActiveBuff(t))) return !0;
                    break;
                case 12:
                    if (i && s.Buffs.every(t => !i.HasActiveBuff(t))) return !0;
                    break;
                case 11:
                    if (i && s.Buffs.some(t => !i.HasActiveBuff(t))) return !0;
                    break;
                case 102:
                    if (o && s.Tags.every(t => o.HasTag(t))) return !0;
                    break;
                case 101:
                    if (o && s.Tags.some(t => o.HasTag(t))) return !0;
                    break;
                case 104:
                    if (o && s.Tags.every(t => !o.HasTag(t))) return !0;
                    break;
                case 103:
                    if (o && s.Tags.some(t => !o.HasTag(t))) return !0;
                    break;
                case 110:
                    if (s.Buffs.every(t => this.HasActiveBuff(t))) return !0;
                    break;
                case 109:
                    if (s.Buffs.some(t => this.HasActiveBuff(t))) return !0;
                    break;
                case 112:
                    if (s.Buffs.every(t => !this.HasActiveBuff(t))) return !0;
                    break;
                case 111:
                    if (s.Buffs.some(t => !this.HasActiveBuff(t))) return !0
            }
        }
        return !1
    }
    CheckInactivateAction(t, e) {
        if (t.BuffAction) {
            const f = e?.GetComponent(218),
                i = e?.GetComponent(223),
                o = this.GetTagComponent();
            for (const s of t.BuffAction) switch (s.Type) {
                case 6:
                    if (f && s.Tags.every(t => f.HasTag(t))) return !0;
                    break;
                case 5:
                    if (f && s.Tags.some(t => f.HasTag(t))) return !0;
                    break;
                case 8:
                    if (f && s.Tags.every(t => !f.HasTag(t))) return !0;
                    break;
                case 7:
                    if (f && s.Tags.some(t => !f.HasTag(t))) return !0;
                    break;
                case 14:
                    if (i && s.Buffs.every(t => i.HasActiveBuff(t))) return !0;
                    break;
                case 13:
                    if (i && s.Buffs.some(t => i.HasActiveBuff(t))) return !0;
                    break;
                case 16:
                    if (i && s.Buffs.every(t => !i.HasActiveBuff(t))) return !0;
                    break;
                case 15:
                    if (i && s.Buffs.some(t => !i.HasActiveBuff(t))) return !0;
                    break;
                case 106:
                    if (o && s.Tags.every(t => o.HasTag(t))) return !0;
                    break;
                case 105:
                    if (o && s.Tags.some(t => o.HasTag(t))) return !0;
                    break;
                case 108:
                    if (o && s.Tags.every(t => !o.HasTag(t))) return !0;
                    break;
                case 107:
                    if (o && s.Tags.some(t => !o.HasTag(t))) return !0;
                    break;
                case 114:
                    if (s.Buffs.every(t => this.HasActiveBuff(t))) return !0;
                    break;
                case 113:
                    if (s.Buffs.some(t => this.HasActiveBuff(t))) return !0;
                    break;
                case 116:
                    if (s.Buffs.every(t => !this.HasActiveBuff(t))) return !0;
                    break;
                case 115:
                    if (s.Buffs.some(t => !this.HasActiveBuff(t))) return !0
            }
        }
        return !1
    }
    CheckRemove(t, e) {
        const f = this.GetTagComponent();
        var i, o;
        return f ? !!this.CheckRemoveAction(t, e) || (e = !!t.RemoveTagIgnores?.length && !t.RemoveTagIgnores.some(t => f.HasTag(t)), i = !!t.RemoveTagExistAll?.length && t.RemoveTagExistAll.every(t => f.HasTag(t)), o = !!t.RemoveTagExistAny?.length && t.RemoveTagExistAny.some(t => f.HasTag(t)), e) || i || o : !!this.HasTagRemoveCheck(t) && (CombatLog_1.CombatLog.Warn("Buff", this.Entity, "检查buff移除条件时找不到Tag组件，默认移除", ["buffId", t.Id]), !0)
    }
    CheckActivate(t, e) {
        const f = this.GetTagComponent();
        return !(!f || t.ActivateTagIgnores?.some(t => f.HasTag(t)) || t.ActivateTagRequirements?.some(t => !f.HasTag(t)) || this.CheckInactivateAction(t, e))
    }
    SetBuffEffectCd(t, e, f) {
        let i = this.EffectTimeoutMap.get(t);
        i || this.EffectTimeoutMap.set(t, i = new Map), f <= 0 ? i.delete(e) : i.set(e, Time_1.Time.ServerCombatStopTime + f)
    }
    GetBuffEffectCd(t, e) {
        t = this.EffectTimeoutMap.get(t)?.get(e);
        return void 0 === t || t <= Time_1.Time.ServerCombatStopTime ? 0 : t - Time_1.Time.ServerCombatStopTime
    }
    CreateAnimNotifyContentWithAnimBp(t, e) {
        var f, i = this.GetSkillComponent()?.CurrentSkill,
            o = i?.MNc;
        if (-1 !== t) {
            if (o) return f = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), SkillMessageController_1.SkillMessageController.AnimNotifyRequest(this.Entity, i ? i.SkillId : 0, -1, t, o, f), f;
            CombatLog_1.CombatLog.Warn("Buff", this.Entity, "CreateANCWithAnimBp Error", ["anIndex", t], ["animName", e], ["SkillId", i?.SkillId], ["contextId", o])
        }
    }
    CreateAnimNotifyContentWithoutSkill(t, e) {
        var f;
        if (t.MontageTaskMessageId && -1 !== e) return f = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), SkillMessageController_1.SkillMessageController.AnimNotifyRequest(this.Entity, -1, -1, e, t.MontageTaskMessageId, f), f;
        CombatLog_1.CombatLog.Error("Buff", this.Entity, "CreateANCWithoutSkill Error", ["ANIndex", e], ["montageInfo", t])
    }
    CreateAnimNotifyContentWithSkill(t, e) {
        var f, i, o = this.GetSkillComponent()?.GetSkill(t.SkillId);
        if (o && void 0 !== t.MontageIndex && t.MontageTaskMessageId && -1 !== e) return o = o.SkillId, f = t.MontageTaskMessageId, i = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), SkillMessageController_1.SkillMessageController.AnimNotifyRequest(this.Entity, o, t.MontageIndex, e, f, i), i;
        CombatLog_1.CombatLog.Error("Buff", this.Entity, "CreateANCWithSkill Error", ["ANIndex", e], ["montageInfo", t])
    }
    CreateAnimNotifyContent(t, e) {
        var f = this.Entity.GetComponent(24)?.GetMontageInfo(t);
        return f ? this.GetSkillComponent()?.GetSkill(f.SkillId ?? 0) ? this.CreateAnimNotifyContentWithSkill(f, e) : this.CreateAnimNotifyContentWithoutSkill(f, e) : this.CreateAnimNotifyContentWithAnimBp(e, t)
    }
    AddBuffFromAi(t, e, f) {
        f.PreMessageId = t, this.AddBuff(e, f)
    }
    AddBuffForDebug(t, e) {
        this.AddBuff(t, {
            PreMessageId: -1n,
            ...e
        })
    }
    AddBuff(t, e) {
        var f;
        t <= ActiveBuffConfigs_1.NULL_BUFF_ID ? CombatLog_1.CombatLog.Error("Buff", this.Entity, "尝试添加buff时传入了不合法的buffId", ["buffId", t], ["创建者", e.InstigatorId], ["持有者", this.GetDebugName()]) : (f = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.CustomTypes.includes(5), e.PreMessageId || (0, CharacterBuffIds_1.checkBuffInSpecialList)(t) || f ? (e.Level = e.Level ?? ModelManager_1.ModelManager.CreatureModel.GetEntity(e.InstigatorId)?.Entity?.GetComponent(223).GetBuffLevel(t), this.HasBuffAuthority() ? this.AddBuffLocal(t, e) : this.NeedAddBuffOrder(t) && this.AddBuffOrder(t, e)) : CombatLog_1.CombatLog.Error("Buff", this.Entity, "加Buff上文无效", ["原因", e.Reason], ["buffId", t]))
    }
    AddBuffLocal(t, {
        InstigatorId: e = ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
        Level: f,
        OuterStackCount: i,
        ApplyType: o = Protocol_1.Aki.Protocol.uFs.Proto_Common,
        PreMessageId: s = void 0,
        MessageId: r = void 0,
        Duration: a = ActiveBuffConfigs_1.USE_INTERNAL_DURATION,
        ServerId: n = ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID,
        IsIterable: u = !0,
        IsServerOrder: h = !1,
        Reason: c,
        BulletMessageId: l = void 0,
        BornBuff: B = !1
    }) {
        var d, _;
        return this.HasBuffAuthority() ? (d = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t, c)) ? (_ = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity?.GetComponent(223), f = f ?? _?.GetBuffLevel(t) ?? ActiveBuffConfigs_1.DEFAULT_BUFF_LEVEL, this.AddBuffInner(t, d, e, f, i, o, s, r, a, void 0, n, c, !1, u, h, void 0, l, B)) : ActiveBuffConfigs_1.INVALID_BUFF_HANDLE : (CombatLog_1.CombatLog.Warn("Buff", this.Entity, "[local] 模拟端不本地添加buff", ["buffId", t], ["施加者", e], ["持有者", this.GetDebugName()], ["前置行为id", s], ["原因", c]), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE)
    }
    AddBuffOrder(t, e) {}
    AddBuffRemote(t, e, {
        InstigatorId: f = ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
        Level: i = ActiveBuffConfigs_1.DEFAULT_BUFF_LEVEL,
        OuterStackCount: o = void 0,
        ApplyType: s = Protocol_1.Aki.Protocol.uFs.Proto_Common,
        PreMessageId: r = void 0,
        MessageId: a = void 0,
        Duration: n = ActiveBuffConfigs_1.USE_INTERNAL_DURATION,
        RemainDuration: u,
        ServerId: h = ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID,
        IsActive: c,
        Reason: l,
        BornBuff: B = !1
    }) {
        t = this.AddBuffInner(t, ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t, l), f, i, o, s, r, a, n, c, h, l, !0, !0, !1, e, void 0, B), f = this.BuffContainer.get(t);
        f && void 0 !== u && f.SetRemainDuration(u)
    }
    AddIterativeBuff(e, f, i, o, s, r, a) {
        if (f) {
            let t = f.InstigatorId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID;
            a && (t = a?.CreatureDataId), this.AddBuff(e, {
                InstigatorId: t,
                Level: f.Level,
                PreMessageId: f.MessageId,
                ServerId: f.ServerId,
                OuterStackCount: i,
                IsIterable: o,
                Reason: s,
                BulletMessageId: r
            })
        } else CombatLog_1.CombatLog.Error("Buff", this.Entity, "尝试添加迭代buff失败，未找到前置buff", ["buffId", e], ["持有者", this.GetDebugName()], ["原因", s])
    }
    static GetBuffStat(t) {
        if (Stats_1.Stat.Enable) return this.Ebr.has(t) || this.Ebr.set(t, Stats_1.Stat.CreateNoFlameGraph(t.toString(), "", StatDefine_1.BATTLESTAT_GROUP)), this.Ebr.get(t)
    }
    AddBuffInner(e, f, i, o, s, r, a, n, u, h, c, l, B, d, _, C, v, t) {
        var m = BaseBuffComponent_1.GetBuffStat(e),
            g = (m?.Start(), this.BuffLock++, [
                ["buffId", e],
                ["创建者id", i],
                ["持有者", this.GetDebugName()],
                ["初始激活", h],
                ["原因", l]
            ]);
        if (!f) return CombatLog_1.CombatLog.Error("Buff", this.Entity, "[local] 添加buff时找不到配置", ...g), this.BuffLock--, m?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        r = r ?? Protocol_1.Aki.Protocol.uFs.Proto_Common;
        let p = void 0;
        if (i && i !== ActiveBuffConfigs_1.NULL_INSTIGATOR_ID && !(p = ModelManager_1.ModelManager.CreatureModel.GetEntity(i)?.Entity)) return CombatLog_1.CombatLog.Warn("Buff", this.Entity, "[local] 添加buff时找不到施加者，将被丢弃", ...g), this.BuffLock--, m?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        let b = s && 0 < s ? s : f.DefaultStackCount;
        if (!this.CheckAdd(f, i ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, B)) return p && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(p, 2, e, e, this.Entity, p, b, v), this.BuffLock--, m?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        p && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(p, 1, e, e, this.Entity, p, t);
        var y = this.GetStackableBuff(i ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, e, f.StackingType),
            t = this.CalculateBuffStackMax(e);
        if (!y) {
            let t = void 0;
            0 === f.DurationPolicy ? (C = ActiveBuffConfigs_1.SUCCESS_INSTANT_BUFF_HANDLE, u = ActiveBuffConfigs_1.INFINITY_DURATION) : C = C ?? ControllerHolder_1.ControllerHolder.BuffController.GenerateHandle();
            try {
                t = ActiveBuff_1.ActiveBuffInternal.AllocBuff(f, C, i, this, c, a, n, o, b, u, r)
            } catch (t) {
                CombatLog_1.CombatLog.ErrorWithStack("Buff", this.Entity, "Buff初始过程中发生异常", t, ...g)
            }
            if (!t) return this.BuffLock--, m?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
            BaseBuffComponent_1.NoLogBuffSet.has(e) || CombatLog_1.CombatLog.Info("Buff", this.Entity, "本地添加buff", ...g, ["handle", C], ["前置行为id", a], ["说明", f.Desc], ["是否迭代", d], ["层数", b], ["bulletMessage", v]);
            try {
                this.OnBuffAdded(t, s, r, a, u, h, c, B, d, _, l)
            } catch (t) {
                CombatLog_1.CombatLog.ErrorWithStack("Buff", this.Entity, "Buff添加中发生异常", t, ...g)
            }
            return 0 === f.DurationPolicy && ActiveBuff_1.ActiveBuffInternal.ReleaseBuff(t), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 3, e, e, C), this.BuffLock--, m?.Stop(), C
        }
        if (y.Config && (t <= 0 || !y.Config.DenyOverflowAdd || y.StackCount < t)) {
            0 < f.StackAppendCount && (b = f.StackAppendCount);
            n = y.StackCount, v = n + b, h = Math.min(v, t);
            try {
                this.OnBuffStackIncreased(y, n, h, i ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, o, s, r, a, u, c, d, _, l);
                for (const M of y.Config.EffectInfos) M.ExecutionEffect?.OnBuffAddedCallback(y, d);
                t < v && this.BuffEffectManager?.OnBuffStackOverflow(y, n, v, t)
            } catch (t) {
                CombatLog_1.CombatLog.ErrorWithStack("Buff", this.Entity, "Buff层数改变中发生异常", t, ...g)
            }
        }
        return SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 3, e, e, y.Handle), this.BuffLock--, m?.Stop(), y.Handle
    }
    RemoveBuff(t, e, f, i, o) {
        this.HasBuffAuthority() ? this.RemoveBuffLocal(t, e, f, i, o) : this.RemoveBuffOrder(t, e, f)
    }
    RemoveBuffOrder(t, e, f) {}
    RemoveBuffLocal(t, e, f, i, o) {
        if (t <= ActiveBuffConfigs_1.NULL_BUFF_ID) return CombatLog_1.CombatLog.Error("Buff", this.Entity, "尝试本地移除buff时传入了不合法的buffId", ["buffId", t], ["持有者", this.GetDebugName()], ["原因", f]), 0;
        if (!this.HasBuffAuthority()) return CombatLog_1.CombatLog.Error("Buff", this.Entity, "无法直接移除非本端控制实体持有的buff，请换用RemoveBuff接口", ["buffId", t], ["持有者", this.GetDebugName()], ["原因", f]), 0;
        let s = 0;
        for (const r of [...this.GetAllBuffById(t)]) s = this.RemoveBuffInner(r.Handle, e, !0, f, i, o);
        return s
    }
    RemoveBuffByServerId(t, e, f, i) {
        for (const o of this.GetAllBuffs()) o.ServerId === t && this.RemoveBuffInner(o.Handle, e, !0, i, f, !0)
    }
    RemoveBuffByTagLocal(e, t) {
        if (this.HasBuffAuthority()) {
            var f = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e);
            for (const i of this.BuffContainer.values()) i.Config.GrantedTags?.some(t => GameplayTagUtils_1.GameplayTagUtils.IsChildTag(t, e)) && this.RemoveBuffInner(i.Handle, -1, !0, t ?? "移除tag " + f)
        } else CombatLog_1.CombatLog.Warn("Buff", this.Entity, "尝试根据tag移除非本地控制的实体的buff，移除操作将不被执行", ["tagId", e], ["tagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["持有者", this.GetDebugName()], ["原因", t])
    }
    RemoveBuffByEffectType(t, e) {
        var f = new Set,
            i = (0, ExtraEffectDefine_1.getBuffEffectClass)(t);
        if (i) {
            for (const o of this.BuffEffectManager.GetAllEffects()) o instanceof i && f.add(o.BuffId);
            for (const s of f.values()) this.RemoveBuff(s, -1, e)
        }
    }
    RemoveBuffByHandle(t, e = -1, f, i, o) {
        var s;
        return this.HasBuffAuthority() || (s = this.GetBuffByHandle(t)) && 0 < s.Id && CombatLog_1.CombatLog.Warn("Buff", this.Entity, "尝试直接通过handle移除非本端控制buff，后续需要新增协议", ["buffId", s?.Id], ["handle", t], ["持有者", this.GetDebugName()], ["说明", s?.Config?.Desc], ["原因", f]), this.RemoveBuffByHandleLocal(t, e, f, i, o)
    }
    RemoveBuffByHandleLocal(t, e = -1, f, i, o) {
        return this.RemoveBuffInner(t, e, !0, f, i, o)
    }
    RemoveBuffWhenTimeout(t) {
        var e = t.Config.StackExpirationRemoveNumber;
        this.RemoveBuffInner(t.Handle, e, !1, "时间结束自然移除"), 0 < e && t.IsValid() && t.SetDuration()
    }
    RemoveBuffInner(t, e, f, i, o, s) {
        t = this.GetBuffByHandle(t);
        if (!t) return 0;
        this.BuffLock++;
        var r = [
                ["buffId", t.Id],
                ["持有者", this.GetDebugName()],
                ["handle", t?.Handle],
                ["说明", t?.Config.Desc],
                ["原因", i]
            ],
            a = (BaseBuffComponent_1.NoLogBuffSet.has(t.Id) || CombatLog_1.CombatLog.Info("Buff", this.Entity, "本地移除buff", ...r), t.StackCount);
        let n = e <= 0 ? 0 : Math.max(0, a - e);
        if (n <= 0) try {
            this.OnBuffRemoved(t, f, i, s, o)
        } catch (t) {
            CombatLog_1.CombatLog.ErrorWithStack("Buff", this.Entity, "Buff移除时发生异常", t, ...r)
        } else {
            !f && this.HasBuffRoutineExpirationLock(t.Id) && (n = a);
            try {
                this.OnBuffStackDecreased(t, a, n, f, i)
            } catch (t) {
                CombatLog_1.CombatLog.ErrorWithStack("Buff", this.Entity, "Buff层数降低时发生异常", t, ...r)
            }
        }
        return this.BuffLock--, a - n
    }
    GetAllBuffs() {
        var t = [];
        for (const e of this.BuffContainer.values()) this.BuffGarbageSet.has(e.Handle) || t.push(e);
        return t
    }
    GetBuffByHandle(t) {
        if (!this.BuffGarbageSet.has(t)) return this.BuffContainer.get(t)
    }
    GetPendingBuffByHandle(t) {
        return this.BuffContainer.get(t)
    }
    HasActiveBuff(t) {
        return void 0 !== this.GetActiveBuffById(t)
    }
    HasBuff(t, e = !1) {
        return !(e && this.WaitRemoveBuffResponse.has(t) || void 0 === this.GetBuffById(t))
    }
    IsPendingAddBuff(t, e = 200) {
        return !!this.PendingAddBuff.has(t) && Time_1.Time.Now - this.PendingAddBuff.get(t) < e
    }
    GetBuffApplyTarget(t, e) {
        return this
    }
    GetActiveBuffById(t) {
        var e = this.BuffIdToHandleMap.get(t);
        if (e)
            if (0 === e.size) this.BuffIdToHandleMap.delete(t);
            else
                for (const i of e) {
                    var f = this.BuffContainer.get(i);
                    if (f) {
                        if (f.IsActive() && !this.BuffGarbageSet.has(f.Handle)) return f
                    } else e.delete(i)
                }
    }
    GetBuffById(t) {
        var e = this.BuffIdToHandleMap.get(t);
        if (e)
            if (0 === e.size) this.BuffIdToHandleMap.delete(t);
            else
                for (const i of e) {
                    var f = this.BuffContainer.get(i);
                    if (f) {
                        if (!this.BuffGarbageSet.has(f.Handle)) return f
                    } else e.delete(i)
                }
    }* GetAllBuffById(t) {
        var e = this.BuffIdToHandleMap.get(t);
        if (e)
            if (0 === e.size) this.BuffIdToHandleMap.delete(t);
            else
                for (const i of e) {
                    var f = this.BuffContainer.get(i);
                    f ? this.BuffGarbageSet.has(f.Handle) || (yield f) : e.delete(i)
                }
    }
    GetBuffHandleByEffectId(t) {
        var e, f, i = new Set;
        for ([e, f] of this.BuffContainer.entries())
            if (!this.BuffGarbageSet.has(e))
                for (const o of f.Config.EffectInfos)
                    if (o.ExtraEffectId === t) {
                        i.add(e);
                        break
                    } return i
    }
    GetBuffLevel(t) {}
    GetStackableBuff(t, e, f) {
        switch (BaseBuffComponent_1.pu_.Start(), f) {
            case 2:
                var i = this.GetBuffById(e);
                return BaseBuffComponent_1.pu_.Stop(), i;
            case 1:
                var o = this.BuffIdToHandleMap.get(e);
                if (o)
                    if (0 === o.size) this.BuffIdToHandleMap.delete(e);
                    else
                        for (const r of o) {
                            var s = this.BuffContainer.get(r);
                            if (s) {
                                if (!this.BuffGarbageSet.has(s.Handle) && s.InstigatorId === t) return BaseBuffComponent_1.pu_.Stop(), s
                            } else o.delete(r)
                        }
                return void BaseBuffComponent_1.pu_.Stop();
            default:
                return void BaseBuffComponent_1.pu_.Stop()
        }
        BaseBuffComponent_1.pu_.Stop()
    }
    GetBuffTotalStackById(t, e = !1) {
        var f = this.BuffIdToHandleMap.get(t);
        if (!f) return 0;
        if (0 === f.size) return this.BuffIdToHandleMap.delete(t), 0;
        let i = 0;
        for (const s of f) {
            var o = this.BuffContainer.get(s);
            o ? this.BuffGarbageSet.has(o.Handle) || e && !o.IsActive() || (i += o.StackCount) : f.delete(s)
        }
        return i
    }
    OnBuffAdded(e, t, f, i, o, s, r, a, n, u, h) {
        if (e) {
            var c = e.Config;
            if (e.IsInstantBuff()) this.ApplyPeriodExecution(e);
            else {
                var l = e.Handle;
                this.BuffContainer.set(l, e);
                let t = this.BuffIdToHandleMap.get(e.Id);
                t || this.BuffIdToHandleMap.set(e.Id, t = new Set), t.add(l), this.MarkListenerBuff(e), this.BuffEffectManager.OnBuffAdded(e)
            }
            this.NeedCheck(e.Config) ? this.OnBuffActiveChanged(e, this.CheckActivate(e.Config, e.GetInstigator())) : void 0 === s ? CombatLog_1.CombatLog.Error("Buff", this.Entity, "buff激活状态未知", ["buffId", e.Id], ["handle", e.Handle]) : this.OnBuffActiveChanged(e, s), e.IsActive() && c && 0 < c.Period && c.ExecutePeriodicOnAdd && e.ResetPeriodTimer(TimerSystem_1.MIN_TIME * CommonDefine_1.SECOND_PER_MILLIONSECOND), Info_1.Info.IsBuildDevelopmentOrDebug && (this.Entity.GetComponent(27)?.OnBuffAdded(e), this.Entity.GetComponent(22)?.OnBuffAdded(e)), this.CheckWhenBuffChanged(e.Id);
            for (const B of e.Config.EffectInfos) B.ExecutionEffect?.OnBuffAddedCallback(e, n);
            e.OnTimeScaleChanged(this.GetTimeScale(), this.IsPaused()), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, e.Id, e.Id, 0, e.StackCount, this.Entity)
        }
    }
    ApplyPeriodExecution(t) {
        var e = t.Config,
            f = t.GetInstigatorAttributeSet();
        if (e.Modifiers && 0 < e.Modifiers.length) {
            var i = this.GetAttributeComponent();
            if (i) {
                var o, s, r = this.GetTimeScale();
                for ([o, s] of t.StateModifiers) this.HasBuffAuthority() && ActiveBuff_1.ActiveBuffInternal.ModifyStateAttribute(f, i, o, t.Level, r, t.StackCount, s)
            } else CombatLog_1.CombatLog.Warn("Buff", this.Entity, "周期buff尝试修改属性，但owner不存在", ["buffId", t.Id], ["handle", t.Handle], ["持有者", t.GetOwnerBuffComponent()?.GetDebugName()], ["施加者", t.InstigatorId])
        }
        for (const a of e.EffectInfos) a.ExecutionEffect?.OnPeriodCallback(t);
        for (const n of this.BuffEffectManager?.GetEffectsByHandle(t.Handle) ?? []) n.OnPeriodCallback()
    }
    OnBuffRemoved(t, e, f, i, o) {
        if (t) {
            var s = t.Handle,
                r = t.StackCount,
                s = (this.RemoveListenerBuff(t), this.BuffGarbageSet.add(s), t.Destroy(), this.CheckWhenBuffChanged(t.Id), this.BuffEffectManager.OnBuffRemoved(t, e), t.GetInstigatorBuffComponent());
            if ((void 0 === s || s.Valid) && this.HasBuffAuthority()) {
                s = e ? t.Config?.PrematureExpirationEffects : t.Config?.RoutineExpirationEffects;
                if (s)
                    for (const a of s) this.AddIterativeBuff(a, t, void 0, !0, `因为Buff${t.Id}移除导致的添加`);
                s = t.Config.BuffsAddedByStackCountOnRemoved;
                e && s && (e = s[r - 1]) && this.AddIterativeBuff(e, t, void 0, !0, `buff${t.Id}移除时根据buff层数获取指定buff`)
            }
            SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, t.Id, t.Id, r, 0, this.Entity)
        }
    }
    OnBuffStackDecreased(t, e, f, i, o, s = 0) {
        t && (BaseBuffComponent_1.m__.Start(), t.SetStackCount(f, s), this.CheckWhenBuffChanged(t.Id), this.BuffEffectManager.OnStackDecreased(t, f, e, i), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, t.Id, t.Id, e, f, this.Entity), BaseBuffComponent_1.m__.Stop())
    }
    OnBuffStackIncreased(t, e, f, i, o, s, r, a, n, u, h, c, l, B = 0, d = 0) {
        if (t) {
            BaseBuffComponent_1.C__.Start(), t.SetStackCount(f, d), 0 !== B || 0 !== t.Config.StackDurationRefreshPolicy || !this.NeedCheck(t.Config) && r === Protocol_1.Aki.Protocol.uFs.Proto_Common || t.SetDuration(n);
            var d = t.Config,
                _ = t.Handle;
            if (d) {
                if (t.Id, this.BuffEffectManager.OnStackIncreased(t, f, e, i), this.HasBuffAuthority()) {
                    B = 0 < t.StackLimitCount ? t.StackLimitCount : 1 / 0;
                    if (B <= e && B <= f) {
                        r = d.OverflowEffects;
                        if (r && 0 < r.length)
                            for (const C of r) this.AddIterativeBuff(C, t, void 0, !0, `Buff层数溢出时迭代添加新buff（前置buff Id=${t.Id}, handle=${_}）`);
                        t.Config.ClearStackOnOverflow && this.RemoveBuffByHandle(_, -1, "Buff层数溢出时清除")
                    }
                }
                SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, t.Id, t.Id, e, f, this.Entity)
            }
            BaseBuffComponent_1.C__.Stop()
        }
    }
    OnBuffActiveChanged(t, e) {
        t && (t.SetActivate(e), this.CheckWhenBuffChanged(t.Id), this.BuffEffectManager.OnBuffInhibitedChanged(t, !e), this.OnAnyBuffInhibitionChanged(t))
    }
    OnTagChanged(t) {
        this.CHu.has(t) ? CombatLog_1.CombatLog.Warn("Buff", this.Entity, "Tag变更循环派发", ["tagId", t]) : (this.CHu.add(t), this.CheckWhenTagChanged(t), this.CHu.delete(t))
    }
    get BuffLock() {
        return this.Mbr
    }
    set BuffLock(t) {
        if ((this.Mbr = t) <= 0 && 0 < this.BuffGarbageSet.size) {
            for (const i of this.BuffGarbageSet) {
                var e, f = this.BuffContainer.get(i);
                this.BuffContainer.delete(i), f && ((e = this.BuffIdToHandleMap.get(f.Id)) && (e.delete(i), 0 === e.size) && this.BuffIdToHandleMap.delete(f.Id), ActiveBuff_1.ActiveBuffInternal.ReleaseBuff(f))
            }
            this.BuffGarbageSet.clear()
        }
    }
    AddTrigger(t, e, f) {
        let i = this.TriggerMap.get(e);
        i || this.TriggerMap.set(e, i = []), i.push(f)
    }
    RemoveTrigger(e, t) {
        var f, t = this.TriggerMap.get(t);
        t && -1 !== (f = t.findIndex(t => t.ActiveHandleId === e)) && t.splice(f, 1)
    }
    TriggerEvents(t, e, f) {
        if (e) {
            EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnBuffTriggerEvent, t, e, f);
            t = this.TriggerMap.get(t);
            if (t)
                for (const i of [...t]) i.TryExecute(f, e)
        }
    }
    HasBuffTrigger(t) {
        return this.TriggerMap.has(t)
    }
    AddGameplayCue(t, e, f) {
        if (!t || t.length <= 0) return ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        BaseBuffComponent_1.Sbr.Start();
        var i = ControllerHolder_1.ControllerHolder.BuffController.CreateDynamicBuffRef(),
            t = (i.GameplayCueIds = t, i.Desc = f, i.DurationPolicy = 0 === e ? 0 : e < 0 ? 1 : 2, 0 < e && (i.DurationCalculationPolicy = [0], i.DurationMagnitude = [e]), this.AddBuffInner(ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, i, void 0, 1, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, e, void 0, ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID, f, !1, !0, !1, void 0));
        return BaseBuffComponent_1.Sbr.Stop(), t
    }
    static BroadcastAddBuffNotify(t, e, f) {
        BaseBuffComponent_1.Wbr.Start();
        var i = e.uVn,
            o = MathUtils_1.MathUtils.LongToNumber(e.s5n),
            s = MathUtils_1.MathUtils.LongToNumber(e.Rjn),
            t = t?.GetComponent(223),
            r = MathUtils_1.MathUtils.LongToBigInt(f?.X8n ?? -1),
            f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1);
        if (t?.Valid) {
            var a = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(o);
            if (t && a && i !== ActiveBuffConfigs_1.INVALID_BUFF_HANDLE) {
                const n = t.GetTagComponent();
                n && a.RemoveBuffWithTags?.forEach(t => {
                    n.RemoveTag(t)
                }), t.AddBuffRemote(o, i, {
                    IsActive: e.WHn,
                    InstigatorId: s,
                    Level: e.F6n,
                    ApplyType: e.xjn,
                    PreMessageId: r,
                    MessageId: f,
                    ServerId: e.wjn,
                    Duration: e.n5n,
                    OuterStackCount: e.Bjn,
                    RemainDuration: e.QEs,
                    Reason: "远端通知添加buff"
                })
            }
        }
        BaseBuffComponent_1.Wbr.Stop()
    }
    static BroadcastAddBuffFailedNotify(t, e) {
        var f = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0),
            f = ModelManager_1.ModelManager.CreatureModel.GetEntity(f)?.Entity,
            i = MathUtils_1.MathUtils.LongToNumber(e.b6n);
        t && f && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(f, 2, i, i, t, f, e.Bjn, MathUtils_1.MathUtils.LongToBigInt(e.ZG1?.JG1 ?? 0))
    }
    static BroadcastBuffStackChangedNotify(t, e) {
        var f, i, o = e.cVn,
            s = e.Gjn,
            r = t?.GetComponent(223),
            a = r?.GetBuffByHandle(o);
        r && a && (a.StackCount > s ? r.OnBuffStackDecreased(a, a.StackCount, s, !0, "远端Buff层数变化通知", e.WL1 ? 1 : 0) : a.StackCount <= s && (f = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0), i = void 0, (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(f)?.Entity) && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(i, 1, a.Id, a.Id, r.Entity, i), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(t, 3, a.Id, a.Id, o), r.OnBuffStackIncreased(a, a.StackCount, s, a.InstigatorId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, a.Level, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, a.ServerId, !1, !1, "远端Buff层数变化通知", e.$L1 ? 1 : 0, e.WL1 ? 1 : 0)), void 0 !== (f = e.n5n) && a.SetDuration(f), void 0 !== (i = e.QEs)) && a.SetRemainDuration(i)
    }
    static BroadcastRemoveBuffNotify(t, e) {
        var f = e.uVn,
            i = t?.GetComponent(223);
        i?.Valid ? i?.RemoveBuffInner(f, -1, !0, "远端通知移除buff") : CombatLog_1.CombatLog.Warn("Buff", t, "Invalid entity when processing RemoveGameplayEffectNotify", ["entity id", e.F4n], ["handle", e.uVn])
    }
    static BuffDurationNotify(t, e) {
        var f = e.cVn,
            t = t?.GetComponent(223),
            f = t?.GetBuffByHandle(f);
        t && f && (t = e.n5n, e = e.QEs, void 0 !== t && f.SetDuration(t), void 0 !== e) && f.SetRemainDuration(e)
    }
    static OrderAddBuffS2cNotify(t, e, f) {
        var i = t?.GetComponent(223),
            o = MathUtils_1.MathUtils.LongToNumber(e.s5n),
            s = MathUtils_1.MathUtils.LongToNumber(e.Rjn),
            f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1),
            r = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(o),
            a = new Protocol_1.Aki.Protocol.G4n;
        if (t && i?.Valid && r) {
            const n = i.GetTagComponent();
            n && r.RemoveBuffWithTags?.forEach(t => {
                n.RemoveTag(t)
            }), r = i.AddBuffInner(o, ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(o), s, e.F6n, e.Bjn, e.xjn, f, void 0, e.n5n, void 0, e.wjn, "远端请求添加玩家Buff(s2c)", !1, e.Pjn, !0, void 0), o = i.BuffContainer.get(r), a.uVn = r, a.WHn = !!o?.IsActive(), a.Q4n = Protocol_1.Aki.Protocol.Q4n.KRs
        } else a.Q4n = Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError;
        CombatMessage_1.CombatNet.Send(NetDefine_1.ECombatPushDataMessage.G4n, t, a, f, void 0, !0)
    }
    static OrderRemoveBuffS2cNotify(t, e, f) {
        var i = t?.GetComponent(223),
            f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1),
            i = (i?.RemoveBuffByHandle(e.uVn, e.Bjn, "远端请求移除buff(s2c)", f, !0), new Protocol_1.Aki.Protocol.O4n);
        i.Q4n = Protocol_1.Aki.Protocol.Q4n.KRs, CombatMessage_1.CombatNet.Send(NetDefine_1.ECombatPushDataMessage.O4n, t, i, f, void 0, !0)
    }
    static OrderRemoveBuffByIdS2cNotify(t, e, f) {
        var i = t?.GetComponent(223),
            o = MathUtils_1.MathUtils.LongToNumber(e.b6n),
            f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1),
            s = new Protocol_1.Aki.Protocol.N4n;
        i?.Valid ? (i.RemoveBuff(o, e.Bjn, "远端移除buff(s2c) reason=" + e.x9n, f, !0), s.Q4n = Protocol_1.Aki.Protocol.Q4n.KRs) : (CombatLog_1.CombatLog.Warn("Buff", t, "Invalid entity when processing RemoveBuffByIdS2cRequestNotify", ["entity id", t?.Id], ["buffId", o]), s.Q4n = Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError), CombatMessage_1.CombatNet.Send(NetDefine_1.ECombatPushDataMessage.N4n, t, s, f, void 0, !0)
    }
    static OrderRemoveBuffByServerIdNotify(t, e, f) {
        var i, o, s, r = t?.GetComponent(223);
        r && r.HasBuffAuthority() ? (i = e.wjn, o = e.x9n, s = e.Bjn, f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1), r.RemoveBuffByServerId(i, s, f, "远端移除buff(s2c):" + o)) : CombatLog_1.CombatLog.Error("Buff", t, "[buffComp] 服务端通知移除非主控buff", ["serverId", e.wjn], ["reason", e.x9n])
    }
    static OrderAddBuffNotify(t, e, f) {
        var i, o = t?.CheckGetComponent(223);
        o ? o && (i = MathUtils_1.MathUtils.LongToNumber(e.s5n), o.AddBuffLocal(i, {
            InstigatorId: MathUtils_1.MathUtils.LongToNumber(e.Rjn),
            Level: e.F6n,
            ApplyType: e.xjn,
            PreMessageId: f?.$8n ? MathUtils_1.MathUtils.LongToBigInt(f.$8n) : void 0,
            Duration: e.n5n,
            IsIterable: e.Pjn,
            OuterStackCount: e.Bjn,
            ServerId: e.wjn,
            IsServerOrder: !0,
            Reason: "服务端或其它客户端请求添加Buff"
        })) : CombatLog_1.CombatLog.Error("Buff", t, "收到服务端请求添加buff，但找不到对应的entity", ["entity", t], ["buffId", e.s5n], ["InstigatorId", e.Rjn])
    }
    static OrderRemoveBuffNotify(t, e) {
        var f = t?.GetComponent(223),
            i = MathUtils_1.MathUtils.LongToNumber(e.s5n);
        f ? f.RemoveBuffLocal(i, e.Bjn, "服务端或其它客户端请求本端移除buff") : (f = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(i), CombatLog_1.CombatLog.Error("Buff", t, "[order] 移除Buff请求找不到对应实体", ["buffId", i], ["持有者", t?.Id], ["说明", f?.Desc]))
    }
    static OrderRemoveBuffByTagsNotify(t, e) {
        var f = t?.GetComponent(223);
        if (f)
            for (const o of e.bjn) {
                var i = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(o);
                f.RemoveBuffByTagLocal(o, `远端请求根据tag ${i} 移除buff`)
            } else CombatLog_1.CombatLog.Error("Buff", t, "[order] 根据tag移除Buff请求找不到对应实体", ["tagId", e?.bjn.map(t => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t))])
    }
    static BroadcastActivateBuffNotify(t, e) {
        var f = t?.GetComponent(223),
            i = e.uVn,
            o = e.qjn,
            s = f?.GetBuffByHandle(i);
        !f || f.HasBuffAuthority() ? CombatLog_1.CombatLog.Warn("Buff", t, "主端收到了非主控端发来的buff激活状态变更请求，或找不到Buff持有者，将不做处理", ["handle", i], ["buffId", s?.Id], ["本地激活状态", o], ["远端激活状态", e.qjn]) : f.OnBuffActiveChanged(s, o)
    }
    AddBuffTimeModifier(e, f, i, o, s) {
        if (0 !== i || 0 !== o) {
            s = s ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers;
            let t = s.get(e);
            t || s.set(e, t = new Map), t.set(f, [i, o])
        }
    }
    RemoveBuffTimeModifier(t, e, f) {
        var f = f ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers,
            i = f.get(t);
        i && (i.delete(e), i.size <= 0) && f.delete(t)
    }
    CalculateDurationRate(t, e) {
        let f = this.CalculateDurationExtraRate(t, !1);
        return e && (f += e.CalculateDurationExtraRate(t, !0)), Math.max(MathUtils_1.MathUtils.SmallNumber, 1 + f * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)
    }
    CalculateDurationExtraRate(t, e) {
        var f, e = (e ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers).get(t);
        if (!e || e.size <= 0) return 0;
        let i = 0;
        for ([, f] of e.values()) i += f;
        return i
    }
    CalculatePeriodRate(t, e) {
        let f = this.CalculatePeriodExtraRate(t, !1);
        return e && (f += e.CalculatePeriodExtraRate(t, !0)), Math.max(MathUtils_1.MathUtils.SmallNumber, 1 + f * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)
    }
    CalculatePeriodExtraRate(t, e) {
        var f, e = (e ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers).get(t);
        if (!e || e.size <= 0) return 1;
        let i = 0;
        for ([f] of e.values()) i += f;
        return i
    }
    OnRefreshBuffDuration(t, e) {
        var f = Protocol_1.Aki.Protocol.GG1.create();
        f.$As = t, CombatMessage_1.CombatNet.Send(24753, this.Entity, f);
        for (const i of t)
            for (const o of this.GetAllBuffById(i)) o.SetDuration()
    }
    RefreshBuffDurationOrder(t, e) {}
    RefreshBuffDuration(t, e) {
        this.HasBuffAuthority() ? this.OnRefreshBuffDuration(t, e) : this.RefreshBuffDurationOrder(t, e)
    }
    AddBuffStackModifier(e, f, i) {
        if (this.CheckBuffStackChangeable(e) && 0 !== i) {
            let t = this.BuffStackModifiers.get(e);
            t || this.BuffStackModifiers.set(e, t = new Map), t.set(f, i), this.RefreshBuffStack(e)
        }
    }
    RemoveBuffStackModifier(t, e) {
        var f;
        this.CheckBuffStackChangeable(t) && ((f = this.BuffStackModifiers.get(t)) && (f.delete(e), f.size <= 0) && this.BuffStackModifiers.delete(t), this.RefreshBuffStack(t))
    }
    CalculateBuffStackMax(t) {
        var e = this.GetBuffById(t);
        if (!e) return 0;
        if (e.Config.StackLimitCount <= 0) return 1 / 0;
        t = this.BuffStackModifiers.get(t);
        let f = 0;
        if (t)
            for (const i of t.values()) f += i;
        return e.StackLimitCount = Math.max(1, e.Config.StackLimitCount + f), e.StackLimitCount
    }
    RefreshBuffStack(t) {
        var e, f = this.GetBuffById(t);
        f && (e = f.StackCount, (t = this.CalculateBuffStackMax(t)) < e) && (this.HasBuffAuthority() && this.BuffEffectManager?.OnBuffStackOverflow(f, e, e, t), this.OnBuffStackDecreased(f, e, t, !0, "buff层数修改器导致"))
    }
    CheckBuffStackChangeable(t) {
        t = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t);
        return !!t && 0 < t.StackLimitCount
    }
    static BroadcastTransformBuffStackNotify(t, e) {
        var t = t?.GetComponent(223),
            f = MathUtils_1.MathUtils.LongToNumber(e.b6n),
            i = MathUtils_1.MathUtils.LongToNumber(e.ITs);
        t?.AddBuffStackModifier(f, i, e.B9f)
    }
    ChangeBuffStack(t, e, f, i, o) {
        if (this.HasBuffAuthority())
            for (const a of this.GetAllBuffById(t)) {
                var s = a.StackCount,
                    r = a.StackLimitCount,
                    r = Math.min(s + i, r);
                r <= 0 ? this.RemoveBuffInner(a.Handle, -1, !0, o) : r < s ? this.OnBuffStackDecreased(a, s, r, !0, o, f) : s < r && this.OnBuffStackIncreased(a, s, r, a.InstigatorId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, a.Level, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, a.ServerId, !1, !1, o, e, f)
            }
    }
    SetDeferredCueCreationEnable(t) {
        this.C7g = t
    }
    ProcessPendingCues() {
        for (; 0 < this.p7g.length && !ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.IsTimeLimitExceeded();) {
            var t = cpp_1.KuroTime.GetMicroseconds64(),
                e = this.p7g.shift(),
                f = (e && (f = this.GetCueComponent()) && f.AddCue(e.CueId, e.Param), cpp_1.KuroTime.GetMicroseconds64());
            ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.AddCost(f - t)
        }
        for (; 0 < this.c5g.size && !ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.IsTimeLimitExceeded();) {
            var i = cpp_1.KuroTime.GetMicroseconds64(),
                o = this.c5g.values().next().value,
                o = (void 0 !== o && (this.c5g.delete(o), this.DestroyGameplayCueByBuffImmediate(o)), cpp_1.KuroTime.GetMicroseconds64());
            ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.AddCost(o - i)
        }
        for (; 0 < this.u5g.size && !ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.IsTimeLimitExceeded();) {
            var s, r = cpp_1.KuroTime.GetMicroseconds64(),
                a = this.u5g.values().next().value,
                a = (void 0 !== a && (this.u5g.delete(a), s = this.GetBuffByHandle(a)) && s.IsActive() && !this.Buff2CueMap.has(a) && this.CreateGameplayCueByBuffImmediate(s), cpp_1.KuroTime.GetMicroseconds64());
            ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.AddCost(a - r)
        }
        0 === this.u5g.size && 0 === this.c5g.size && 0 === this.p7g.length && ControllerHolder_1.ControllerHolder.BuffController.UnregisterBuffComponent(this)
    }
    CreateGameplayCueByBuff(t) {
        if (t.Config.GameplayCueIds && 0 !== t.Config.GameplayCueIds.length)
            if (this.c5g.has(t.Handle)) this.c5g.delete(t.Handle);
            else if (this.C7g) {
            if (t.IsInstantBuff()) {
                const e = t.GetInstigator();
                t.Config.GameplayCueIds.forEach(t => {
                    this.p7g.push({
                        CueId: t,
                        Param: {
                            Instant: !0,
                            Instigator: ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e)
                        }
                    })
                })
            } else this.u5g.add(t.Handle);
            ControllerHolder_1.ControllerHolder.BuffController.RegisterBuffComponent(this)
        } else this.CreateGameplayCueByBuffImmediate(t)
    }
    CreateGameplayCueByBuffImmediate(t) {
        const f = this.GetCueComponent();
        if (f && t.IsActive()) {
            const i = t.Handle;
            this.Buff2CueMap.has(i) || this.CreateSeamlessTravelCue(t, f) || t.Config.GameplayCueIds?.forEach(e => {
                e = f.AddCue(e, {
                    Buff: t,
                    Instant: t.IsInstantBuff(),
                    Instigator: ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(t.GetInstigator())
                });
                if (![GameplayCueController_1.INSTANT_CUE_HANDLE, GameplayCueController_1.INVALID_CUE_HANDLE].includes(e)) {
                    let t = this.Buff2CueMap.get(i);
                    t || this.Buff2CueMap.set(i, t = []), t.push(e)
                }
            })
        }
    }
    DestroyGameplayCueByBuff(t) {
        t = t.Handle;
        this.u5g.has(t) ? this.u5g.delete(t) : this.C7g ? this.Buff2CueMap.has(t) && (this.c5g.add(t), ControllerHolder_1.ControllerHolder.BuffController.RegisterBuffComponent(this)) : this.DestroyGameplayCueByBuffImmediate(t)
    }
    DestroyGameplayCueByBuffImmediate(t) {
        const e = this.GetCueComponent();
        var f;
        e && (f = this.Buff2CueMap.get(t)) && (f.forEach(t => {
            e.RemoveCueByHandle(t)
        }), this.Buff2CueMap.delete(t))
    }
    OnAnyBuffInhibitionChanged(t) {
        t.IsActive() ? this.CreateGameplayCueByBuff(t) : this.DestroyGameplayCueByBuff(t)
    }
    CreateSeamlessTravelCue(t, e) {
        var f = this.SeamlessTravelBuffCue?.get(t.Id);
        if (void 0 === f || 0 === f.length) return !1;
        f = f.pop();
        this.Buff2CueMap.set(t.Handle, f), CombatLog_1.CombatLog.Info("Buff", this.Entity, "[无缝加载]buff特效复用", ["buffId", t.Id], ["buffHandle", t.Handle], ["cueHandle", f]);
        for (const i of f) e.ChangeBuffHandle(i, t);
        return !0
    }
    SeamlessTravelBuffRetain(t) {
        return t.Id < 0
    }
    SeamlessTravelingRefresh() {
        CombatLog_1.CombatLog.Info("Buff", this.Entity, "[无缝加载]buff刷新");
        var t = new Set;
        for (const o of this.GetAllBuffs()) this.SeamlessTravelBuffRetain(o) || t.add(o);
        void 0 === this.SeamlessTravelBuffCue && (this.SeamlessTravelBuffCue = new Map);
        for (const s of t) {
            var e = this.Buff2CueMap.get(s.Handle);
            if (e) {
                let t = this.SeamlessTravelBuffCue.get(s.Id);
                t || this.SeamlessTravelBuffCue.set(s.Id, t = []), t.push(e), this.Buff2CueMap.delete(s.Handle)
            }
            this.RemoveBuffByHandle(s.Handle, -1, "无缝加载移除旧buff")
        }
        this.InitBornBuff();
        const f = this.GetCueComponent();
        if (f)
            for (var [, i] of this.SeamlessTravelBuffCue)
                for (const r of i) r.forEach(t => {
                    f.RemoveCueByHandle(t)
                });
        this.SeamlessTravelBuffCue.clear(), this.OnSeamlessTravelingRefreshEnd()
    }
    OnSeamlessTravelingRefreshEnd() {}
    SetBuffComponentType(t) {
        this.IHg = t
    }
    GetBuffComponentType() {
        return this.IHg
    }
    IsTeamBuffComponent() {
        return 1 === this.IHg
    }
    IsRoleBuffComponent() {
        return 2 === this.IHg
    }
    static GetCurrentEntityIds() {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0).map(t => t.Id)
    }
    static GetNewOrRemoveTeamEntityIds(e, t = !0) {
        const f = this.GetCurrentEntityIds();
        return t ? f.filter(t => !e.includes(t)) : e.filter(t => !f.includes(t))
    }
    GetTargetComponents(t, e) {
        var f = [];
        if (this.IsTeamBuffComponent())
            for (const s of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) {
                var i = s.Entity?.GetComponent(t);
                i ? f.push(i) : void 0 !== e && CombatLog_1.CombatLog.Error("Buff", this.Entity, "编队额外效果获取组件失败", ["buffId", e])
            } else {
                var o = this.GetEntity()?.GetComponent(t);
                o ? f.push(o) : void 0 !== e && CombatLog_1.CombatLog.Error("Buff", this.Entity, "非编队额外效果获取组件失败", ["buffId", e])
            }
        return f
    }
};
BaseBuffComponent.NoLogBuffSet = new Set([ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, 1101003012, 800080191, 800100003081, 1302121034, 1304700001, 640007016, 1202803014, 1202002003]), BaseBuffComponent.u__ = Stats_1.Stat.Create("BaseBuffComponent.CheckWhenTagChanged"), BaseBuffComponent.d__ = Stats_1.Stat.Create("BaseBuffComponent.CheckWhenBuffChanged"), BaseBuffComponent.Ebr = new Map, BaseBuffComponent.pu_ = Stats_1.Stat.CreateNoFlameGraph("BaseBuffComponent.GetStackableBuff"), BaseBuffComponent.m__ = Stats_1.Stat.Create("BaseBuffComponent.OnBuffStackDecreased"), BaseBuffComponent.C__ = Stats_1.Stat.Create("BaseBuffComponent.OnBuffStackIncreased"), BaseBuffComponent.Sbr = Stats_1.Stat.Create("AddBuff_Cue"), BaseBuffComponent.Wbr = Stats_1.Stat.Create("BaseBuffComponent.BroadcastAddBuffNotify"), __decorate([CombatMessage_1.CombatNet.Listen("yFn", !1)], BaseBuffComponent, "BroadcastAddBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("ev1", !1)], BaseBuffComponent, "BroadcastAddBuffFailedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("i3n", !1)], BaseBuffComponent, "BroadcastBuffStackChangedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("IFn", !1)], BaseBuffComponent, "BroadcastRemoveBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("W7l", !1)], BaseBuffComponent, "BuffDurationNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("d3n", !1)], BaseBuffComponent, "OrderAddBuffS2cNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("C3n", !1)], BaseBuffComponent, "OrderRemoveBuffS2cNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("M3n", !1)], BaseBuffComponent, "OrderRemoveBuffByIdS2cNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("rpm", !1)], BaseBuffComponent, "OrderRemoveBuffByServerIdNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("HFn", !1)], BaseBuffComponent, "OrderAddBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("jFn", !1)], BaseBuffComponent, "OrderRemoveBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("KFn", !1)], BaseBuffComponent, "OrderRemoveBuffByTagsNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("WFn", !1)], BaseBuffComponent, "BroadcastActivateBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("x9f", !1)], BaseBuffComponent, "BroadcastTransformBuffStackNotify", null), BaseBuffComponent = BaseBuffComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(223)], BaseBuffComponent), exports.BaseBuffComponent = BaseBuffComponent;
//# sourceMappingURL=BaseBuffComponent.js.map