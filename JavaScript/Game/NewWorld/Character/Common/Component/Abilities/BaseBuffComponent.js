"use strict";
var BaseBuffComponent_1;
__decorate = this && this.__decorate || function (t, e, f, i)
{
    var o;
    s = arguments.length;
    r = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, f) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, f, i);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (r = (s < 3 ? o(r) : 3 < s ? o(e, f, r) : o(e, f)) || r);
    return 3 < s && r && Object.defineProperty(e, f, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseBuffComponent = void 0;
const cpp_1 = require("cpp");
Info_1 = require("../../../../../../Core/Common/Info");
Stats_1 = require("../../../../../../Core/Common/Stats");
Time_1 = require("../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
NetDefine_1 = require("../../../../../../Core/Define/Net/NetDefine");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
RandomSystem_1 = require("../../../../../../Core/Random/RandomSystem");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
StatDefine_1 = require("../../../../../Common/StatDefine");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
SkillMessageController_1 = require("../../../../../Module/CombatMessage/SkillMessageController");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
CombatLog_1 = require("../../../../../Utils/CombatLog");
AbilityEvent_1 = require("./AbilityEvent");
ActiveBuff_1 = require("./Buff/ActiveBuff");
ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs");
BuffTypes_1 = require("./Buff/BuffTypes");
ConfigOverrideConditionListener_1 = require("./Buff/ConfigOverrideConditionListener");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
CharacterBuffIds_1 = require("./CharacterBuffIds");
ExtraEffectDefine_1 = require("./ExtraEffect/ExtraEffectDefine");
ExtraEffectMisc_1 = require("./ExtraEffect/ExtraEffectMisc");
GameplayCueController_1 = require("./GameplayCueSFX/Controller/GameplayCueController");
let BaseBuffComponent = BaseBuffComponent_1 = class BaseBuffComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.CreatureDataComponent = void 0;
        this.DeathComponent = void 0;
        this.BuffContainer = new Map;
        this.BuffIdToHandleMap = new Map;
        this.BuffGarbageSet = new Set;
        this.WaitRemoveBuffResponse = new Map;
        this.PendingAddBuff = new Map;
        this.BuffEffectManager = void 0;
        this.TagListenerDict = new Map;
        this.BuffListenerDict = new Map;
        this.TagImmuneListenerDict = new Map;
        this.VictimTagListenerDict = new Map;
        this.ConfigOverrideConditionListener = new ConfigOverrideConditionListener_1.ConfigOverrideConditionListener;
        this.VictimBuffListenerDict = new Map;
        this.InstigatorEventListenDict = new Map;
        this.$YC = t =>
        {
            t = this.InstigatorEventListenDict.get(t);
            if (t && 0 !== t.size)
            {
                t = t.get(0);
                if (t && 0 < t.length)
                    for (const e of [...t]) this.GetBuffByHandle(e) && this.HasBuffAuthority() && this.RemoveBuffByHandle(e, -1, "因为创建者死亡触发BuffAction")
            }
        };
        this.WYC = (t, e) =>
        {
            e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.Id)?.Entity;
            if (e)
            {
                e = e.Id;
                e = this.InstigatorEventListenDict.get(e);
                if (e && 0 !== e.size)
                {
                    e = e.get(1);
                    if (e && 0 < e.length)
                        for (const f of [...e]) this.GetBuffByHandle(f) && this.HasBuffAuthority() && this.RemoveBuffByHandle(f, -1, "因为创建者移出队伍触发BuffAction")
                }
            }
        };
        this.BuffRoutineExpirationLock = new Map;
        this.EffectTimeoutMap = new Map;
        this.EffectTargetTimeoutMap = new Map;
        this.CHu = new Set;
        this.Mbr = 0;
        this.TriggerMap = new Map;
        this.OwnerBuffTimeModifiers = new Map;
        this.InstigatorBuffTimeModifiers = new Map;
        this.BuffStackModifiers = new Map;
        this.$7g = !1;
        this.Buff2CueMap = new Map;
        this.k5g = new Set;
        this.W7g = [];
        this.q5g = new Set;
        this.SeamlessTravelBuffCue = void 0;
        this.zHg = 0;
        this.ReplaceBuffMap = new Map
    }
    get CreatureDataId()
    {
        return this.CreatureDataComponent.GetCreatureDataId()
    }
    GetDebugName()
    {
        return ""
    }
    OnInit()
    {
        return super.OnInit();
        this.CreatureDataComponent = this.Entity.GetComponent(0);
        this.DeathComponent = this.Entity.GetComponent(17), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.$YC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.WYC), !0
    }
    OnClear()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharOnRoleDead; this.$YC) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.$YC), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.WYC) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.WYC), ControllerHolder_1.ControllerHolder.BuffController.UnregisterBuffComponent(this);
        var t = this.BuffEffectManager;
        if (t)
        {
            for (const e of t.GetAllEffects()) e?.OnRemoved(!0);
            t.Clear()
        }
        for (const f of this.BuffContainer.values())
            for (const i of f.Config.EffectInfos) i.ExecutionEffect?.OnBuffRemovedCallback(f);
        return this.BuffContainer.clear();
        this.BuffGarbageSet.clear();
        this.EffectTimeoutMap.clear();
        this.EffectTargetTimeoutMap.clear();
        this.CHu.clear();
        this.ConfigOverrideConditionListener.Clear();
        this.SeamlessTravelBuffCue = void 0;
        this.InstigatorEventListenDict.clear(), !0
    }
    OnTick(t)
    {
        return this.BuffLock = 0;
        this.CHu.clear(), !0
    }
    InitBornBuff()
    {}
    NeedBroadcastBuff(t; e = !1)
    {
        return !e && !t?.Config.OnlyLocalAdd && this.HasBuffAuthority()
    }
    HasBuffAuthority()
    {
        return !1
    }
    NeedAddBuffOrder(t)
    {
        return !0
    }
    GetEntity()
    {}
    GetExactEntity()
    {
        return this.Entity
    }
    GetAttributeComponent()
    {}
    GetTagComponent()
    {}
    GetSkillComponent()
    {}
    GetPassiveSkillComponent()
    {
        return this.GetEntity()?.GetComponent(28)
    }
    GetActorComponent()
    {}
    GetCueComponent()
    {}
    GetTimeScale()
    {
        return 0
    }
    GetLogicTimeScale()
    {
        return 1
    }
    ResolveBuffStackInstigator(t)
    {
        if (t && t !== ActiveBuffConfigs_1.NULL_INSTIGATOR_ID)
        {
            t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity;
            if (t?.Valid && t.IsInit) return t
        }
    }
    EmitBuffStackInstigatorChanged(t, e, f, i)
    {
        i = this.ResolveBuffStackInstigator(i);
        i && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(i, 1, t, t, e, f; this.Entity, i)
    }
    HasBuffStackMaxListener()
    {
        return AbilityEvent_1.AbilityEvent.HasListener(8)
    }
    EmitBuffStackMaxChanged(t, e, f)
    {
        void 0 !== e && void 0 !== f && Number.isFinite(f) && (e = Math.max(1, e)) !== (f = Math.max(1, f)) && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 8, t, t, e, f; this.Entity)
    }
    UnregisterConfigOverrideListener(t)
    {
        t = t.GetConfigOverrideListenerId();
        void 0 !== t && this.ConfigOverrideConditionListener.RemoveListener(t)
    }
    lSa(t, e, f)
    {
        let i = t.get(e);
        i || t.set(e; i = new Set), i.add(f)
    }
    EUi(t, e, f, i)
    {
        let o = t.get(e);
        s = (o || t.set(e; o = new Map), o.get(f));
        s || o.set(f; s = new Set), s.add(i)
    }
    _Sa(t, e, f)
    {
        var i = t.get(e);
        i && (i.delete(f), i.size <= 0) && t.delete(e)
    }
    uSa(t, e, f, i)
    {
        var o;
        s = t.get(e);
        s && (o = s.get(f)) && (o.delete(i), o.size <= 0) && (s.delete(f), s.size <= 0) && t.delete(e)
    }
    GetInvolvedTags(t)
    {
        var e = [];
        if (t.ActivateTagRequirements && e.push(...t.ActivateTagRequirements), t.ActivateTagIgnores && e.push(...t.ActivateTagIgnores), t.RemoveTagExistAll && e.push(...t.RemoveTagExistAll), t.RemoveTagExistAny && e.push(...t.RemoveTagExistAny), t.RemoveTagIgnores && e.push(...t.RemoveTagIgnores), t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type)
            {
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
    GetInvolvedBuffIds(t)
    {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type)
            {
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
    GetInvolvedInstigatorTags(t)
    {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type)
            {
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
    GetInvolvedInstigatorBuffIds(t)
    {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) switch (f.Type)
            {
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
    GetInstigatorEventActions(t)
    {
        var e = [];
        if (t.BuffAction)
            for (const f of t.BuffAction) 117 === f.Type && e.push(f);
        return e
    }
    RegisterInstigatorEventListener(t)
    {
        var e = this.GetInstigatorEventActions(t.Config);
        if (0 !== e.length)
        {
            var f = t?.GetInstigator()?.Id;
            if (f && f !== ActiveBuffConfigs_1.NULL_INSTIGATOR_ID)
            {
                var i = t.Handle;
                for (const o of e)
                    for (const s of o.CustomParams)
                    {
                        let t = this.InstigatorEventListenDict.get(f);
                        e = (t || (t = new Map; this.InstigatorEventListenDict.set(f, t)), t.get(s));
                        e || (e = [], t.set(s, e)), e.push(i)
                    }
            }
        }
    }
    UnregisterInstigatorEventListener(t)
    {
        var e = t?.GetInstigator()?.Id;
        if (e && e !== ActiveBuffConfigs_1.NULL_INSTIGATOR_ID)
        {
            var f = this.InstigatorEventListenDict.get(e);
            if (f)
            {
                var i, o;
                s = t.Handle;
                for ([i, o] of f)
                {
                    var r = o.indexOf(s); -
                    1 !== r && (o.splice(r, 1); 0 === o.length) && f.delete(i)
                }
                0 === f.size && this.InstigatorEventListenDict.delete(e)
            }
        }
    }
    MarkListenerBuff(t)
    {
        if (this.NeedCheck(t.Config))
        {
            var e = t.Config;
            if (e)
            {
                var f = t.Handle;
                for (const s of this.GetInvolvedTags(e)) this.lSa(this.TagListenerDict, s, f);
                for (const r of this.GetInvolvedBuffIds(e)) this.lSa(this.BuffListenerDict, r, f);
                if (e.ImmuneTags)
                    for (const a of e.ImmuneTags.values()) this.lSa(this.TagImmuneListenerDict, a, f);
                var i = t.GetInstigatorBuffComponent();
                o = this.CreatureDataComponent?.GetCreatureDataId();
                if (i && o)
                {
                    for (const n of this.GetInvolvedInstigatorTags(e)) i.EUi(i.VictimTagListenerDict, n, o, f);
                    for (const u of this.GetInvolvedInstigatorBuffIds(e)) i.EUi(i.VictimBuffListenerDict, u, o, f)
                }
                this.RegisterInstigatorEventListener(t)
            }
        }
    }
    RemoveListenerBuff(t)
    {
        if (this.NeedCheck(t.Config))
        {
            var e = t.Config;
            if (e)
            {
                var f = t.Handle;
                for (const s of this.GetInvolvedTags(e)) this._Sa(this.TagListenerDict, s, f);
                for (const r of this.GetInvolvedBuffIds(e)) this._Sa(this.BuffListenerDict, r, f);
                if (e.ImmuneTags)
                    for (const a of e.ImmuneTags.values()) this._Sa(this.TagImmuneListenerDict, a, f);
                var i = t.GetInstigatorBuffComponent();
                o = this.CreatureDataComponent?.GetCreatureDataId();
                if (i && o)
                {
                    for (const n of this.GetInvolvedInstigatorTags(e)) i.uSa(i.VictimTagListenerDict, n, o, f);
                    for (const u of this.GetInvolvedInstigatorBuffIds(e)) i.uSa(i.VictimBuffListenerDict, u, o, f)
                }
                this.UnregisterInstigatorEventListener(t)
            }
        }
    }
    CheckWhenTagChanged(t)
    {
        BaseBuffComponent_1.u__.Start();
        this.BuffLock++;
        const e = this.TagListenerDict.get(t);
        var f = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
        if (e)
        {
            for (const l of [...e])
            {
                var i = this.GetBuffByHandle(l);
                i && this.CheckRemove(i.Config; i.GetInstigator()) && this.RemoveBuffInner(l, -1, !0, `因为tag ${f}的变化触发`)
            }
            for (const B of [...e])
            {
                var o;
                s = this.GetBuffByHandle(B);
                s ? (o = this.CheckActivate(s.Config; s.GetInstigator())) !== s.IsActive() && this.OnBuffActiveChanged(s, o) : this._Sa(this.TagListenerDict, t, B)
            }
        }
        var r = this.VictimTagListenerDict.get(t);
        if (r)
        {
            for (const [d, e] of [...r])
                for (const _ of [...e])
                {
                    var a = ModelManager_1.ModelManager.CreatureModel.GetEntity(d)?.Entity?.GetComponent(234);
                    n = a?.GetBuffByHandle(_);
                    a && n && a.CheckRemove(n.Config; n.GetInstigator()) && a.RemoveBuffInner(_, -1, !0, `因为施加者的tag ${f}的变化触发`)
                }
            for (const [C, e] of [...r])
                for (const v of [...e])
                {
                    var u;
                    h = ModelManager_1.ModelManager.CreatureModel.GetEntity(C)?.Entity?.GetComponent(234);
                    c = h?.GetBuffByHandle(v);
                    h && c ? (u = h.CheckActivate(c.Config; c.GetInstigator())) !== c.IsActive() && h?.OnBuffActiveChanged(c, u) : this.uSa(this.VictimTagListenerDict, t, C, v)
                }
        }
        this.BuffLock--, BaseBuffComponent_1.u__.Stop()
    }
    CheckWhenBuffChanged(t)
    {
        BaseBuffComponent_1.d__.Start();
        const e = this.BuffListenerDict.get(t);
        if (e)
        {
            this.BuffLock++;
            for (const c of [...e])
            {
                var f = this.GetBuffByHandle(c);
                f && this.CheckRemove(f.Config; f.GetInstigator()) && this.RemoveBuffInner(c, -1, !0, `因为buff ${t}的变化触发`)
            }
            for (const l of [...e])
            {
                var i;
                o = this.GetBuffByHandle(l);
                o ? (i = this.CheckActivate(o.Config; o.GetInstigator())) !== o.IsActive() && this.OnBuffActiveChanged(o, i) : this._Sa(this.BuffListenerDict, t, l)
            }
            this.BuffLock--
        }
        var s = this.VictimBuffListenerDict.get(t);
        if (s)
        {
            this.BuffLock++;
            for (const [B, e] of [...s])
                for (const d of [...e])
                {
                    var r = ModelManager_1.ModelManager.CreatureModel.GetEntity(B)?.Entity?.GetComponent(234);
                    a = r?.GetBuffByHandle(d);
                    r && a && r.CheckRemove(a.Config; a.GetInstigator()) && r.RemoveBuffInner(d, -1, !0, `因为施加者的buff ${t}的变化触发`)
                }
            for (const [_, e] of [...s])
                for (const C of [...e])
                {
                    var n;
                    u = ModelManager_1.ModelManager.CreatureModel.GetEntity(_)?.Entity?.GetComponent(234);
                    h = u?.GetBuffByHandle(C);
                    u && h ? (n = u.CheckActivate(h.Config; h.GetInstigator())) !== h.IsActive() && u?.OnBuffActiveChanged(h, n) : this.uSa(this.VictimBuffListenerDict, t, _, C)
                }
            this.BuffLock--
        }
        BaseBuffComponent_1.d__.Stop()
    }
    AddBuffRoutineExpirationLock(t)
    {
        var e = this.BuffRoutineExpirationLock.get(t) ?? 0;
        this.BuffRoutineExpirationLock.set(t, e + 1)
    }
    RemoveBuffRoutineExpirationLock(t)
    {
        var e = this.BuffRoutineExpirationLock.get(t) ?? 0;
        e <= 1 ? this.BuffRoutineExpirationLock.delete(t) : this.BuffRoutineExpirationLock.set(t, e - 1)
    }
    HasBuffRoutineExpirationLock(t)
    {
        return 0 < (this.BuffRoutineExpirationLock.get(t) ?? 0)
    }
    IsPaused()
    {
        return !1
    }
    RefreshTimeScale()
    {
        var t = this.GetTimeScale();
        e = this.IsPaused();
        for (const f of this.BuffContainer.values()) f.OnTimeScaleChanged(t, e)
    }
    OnChangeTimeDilation()
    {
        return this.RefreshTimeScale(), !0
    }
    NeedCheck(t)
    {
        return !!t && (t.Id === ActiveBuffConfigs_1.DYNAMIC_BUFF_ID || this.HasBuffAuthority())
    }
    CheckAdd(t, e, f)
    {
        if (f) return !0;
        if (!f && this.NeedCheck(t))
        {
            if (this.DeathComponent?.IsDead() && t.EffectInfos?.some(t => 36 === t.ExtraEffectId)) return !1;
            const i = this.GetTagComponent();
            f = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity;
            const o = f?.GetComponent(229);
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
    CheckImmune(t)
    {
        for (const i of this.TagImmuneListenerDict.keys())
            if (t.GrantedTags?.some(t => GameplayTagUtils_1.GameplayTagUtils.IsChildTag(t, i)))
                for (const o of this.TagImmuneListenerDict.get(i).keys())
                {
                    var e = this.BuffContainer.get(o);
                    f = e?.Config;
                    if (f && e && e.IsValid() && e.IsActive() && t.GrantedTags)
                    {
                        f = GameplayTagUtils_1.GameplayTagUtils.HasAll(t.GrantedTags, f.ImmuneTags) && !GameplayTagUtils_1.GameplayTagUtils.HasAny(t.GrantedTags, f.ImmuneTagIgnores);
                        if (e?.IsActive() && f) return !0
                    }
                }
        return !1
    }
    HasTagRemoveCheck(t)
    {
        return !!(t.RemoveTagIgnores?.length || t.RemoveTagExistAll?.length || t.RemoveTagExistAny?.length) || !!t.BuffAction?.some(t => BuffTypes_1.actionTagRemove.has(t.Type))
    }
    CheckRemoveAction(t, e)
    {
        if (t.BuffAction)
        {
            const f = e?.GetComponent(229);
            i = e?.GetComponent(234);
            o = this.GetTagComponent();
            for (const s of t.BuffAction) switch (s.Type)
            {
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
    CheckInactivateAction(t, e)
    {
        if (t.BuffAction)
        {
            const f = e?.GetComponent(229);
            i = e?.GetComponent(234);
            o = this.GetTagComponent();
            for (const s of t.BuffAction) switch (s.Type)
            {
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
    CheckRemove(t, e)
    {
        const f = this.GetTagComponent();
        var i, o;
        return f ? !!this.CheckRemoveAction(t, e) || (e = !!t.RemoveTagIgnores?.length && !t.RemoveTagIgnores.some(t => f.HasTag(t)); i = !!t.RemoveTagExistAll?.length && t.RemoveTagExistAll.every(t => f.HasTag(t)); o = !!t.RemoveTagExistAny?.length && t.RemoveTagExistAny.some(t => f.HasTag(t)), e) || i || o : !!this.HasTagRemoveCheck(t) && (CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "检查buff移除条件时找不到Tag组件，默认移除", ["buffId", t.Id]), !0)
    }
    CheckActivate(t, e)
    {
        const f = this.GetTagComponent();
        return !(!f || t.ActivateTagIgnores?.some(t => f.HasTag(t)) || t.ActivateTagRequirements?.some(t => !f.HasTag(t)) || this.CheckInactivateAction(t, e))
    }
    SetBuffEffectCd(t, e, f)
    {
        let i = this.EffectTimeoutMap.get(t);
        i || this.EffectTimeoutMap.set(t; i = new Map), f <= 0 ? i.delete(e) : i.set(e, Time_1.Time.ServerCombatStopTime + f)
    }
    GetBuffEffectCd(t, e)
    {
        t = this.EffectTimeoutMap.get(t)?.get(e);
        return void 0 === t || t <= Time_1.Time.ServerCombatStopTime ? 0 : t - Time_1.Time.ServerCombatStopTime
    }
    xV0(t)
    {
        for (var [e, f] of t) f <= Time_1.Time.ServerCombatStopTime && t.delete(e);
        var i;
        t.size >= BaseBuffComponent_1.BV0 && (i = t.keys().next().value, CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "目标CD条目数量超上限，移除最早插入的目标CD", ["当前数量", t.size], ["上限", BaseBuffComponent_1.BV0], ["移除的entityId", i]), void 0 !== i) && t.delete(i)
    }
    SetBuffEffectCdForTarget(f, i, o, s)
    {
        if (0 === o) CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "设置目标CD时目标实体无效(entityId=0)，跳过", ["buffId", f], ["effectIndex", i]);
        else
        {
            let t = this.EffectTargetTimeoutMap.get(f);
            e = (t || this.EffectTargetTimeoutMap.set(f; t = new Map), t.get(i));
            var r;
            e || t.set(i; e = new Map), s <= 0 ? (e.delete(o), CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "清除目标CD", ["buffId", f], ["effectIndex", i], ["targetEntityId", o])) : (this.xV0(e); r = !e.has(o), e.delete(o), e.set(o, Time_1.Time.ServerCombatStopTime + s), CombatLog_1.CombatLog.Debug("Buff"; this.Entity, `${r?"新增":"刷新"}目标CD`, ["buffId", f], ["effectIndex", i], ["targetEntityId", o], ["remainCd(ms)", s], ["当前目标数", e.size]))
        }
    }
    GetTargetCdDebugStr(t, e)
    {
        t = this.EffectTargetTimeoutMap.get(t)?.get(e);
        if (!t || 0 === t.size) return "";
        var f, i;
        o = [];
        for ([f, i] of t)
        {
            var s = i - Time_1.Time.ServerCombatStopTime;
            0 < s && o.push(`${f}:${(s/CommonDefine_1.MILLIONSECOND_PER_SECOND).toFixed(1)}s`)
        }
        return 0 === o.length ? "" : `, targetCd(${o.length}): [${o.join(", ")}]`
    }
    GetBuffEffectCdForTarget(t, e, f)
    {
        return 0 === f ? (CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "查询目标CD时目标实体无效(entityId=0)，返回0", ["buffId", t], ["effectIndex", e]), 0) : void 0 === (t = this.EffectTargetTimeoutMap.get(t)?.get(e)?.get(f)) || t <= Time_1.Time.ServerCombatStopTime ? 0 : t - Time_1.Time.ServerCombatStopTime
    }
    CreateAnimNotifyContentWithAnimBp(t, e)
    {
        var f;
        i = this.GetSkillComponent()?.CurrentSkill;
        o = i?.MNc;
        if (-1 !== t)
        {
            if (o) return f = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), SkillMessageController_1.SkillMessageController.AnimNotifyRequest(this.Entity, i ? i.SkillId : 0, -1, t, o, f), f;
            CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "CreateANCWithAnimBp Error", ["anIndex", t], ["animName", e], ["SkillId", i?.SkillId], ["contextId", o])
        }
    }
    CreateAnimNotifyContentWithoutSkill(t, e)
    {
        var f;
        if (t.MontageTaskMessageId && -1 !== e) return f = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), SkillMessageController_1.SkillMessageController.AnimNotifyRequest(this.Entity, -1, -1, e, t.MontageTaskMessageId, f), f;
        CombatLog_1.CombatLog.Error("Buff"; this.Entity, "CreateANCWithoutSkill Error", ["ANIndex", e], ["montageInfo", t])
    }
    CreateAnimNotifyContentWithSkill(t, e)
    {
        var f, i;
        o = this.GetSkillComponent()?.GetSkill(t.SkillId);
        if (o && void 0 !== t.MontageIndex && t.MontageTaskMessageId && -1 !== e) return o = o.SkillId;
        f = t.MontageTaskMessageId;
        i = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), SkillMessageController_1.SkillMessageController.AnimNotifyRequest(this.Entity, o, t.MontageIndex, e, f, i), i;
        CombatLog_1.CombatLog.Error("Buff"; this.Entity, "CreateANCWithSkill Error", ["ANIndex", e], ["montageInfo", t])
    }
    CreateAnimNotifyContent(t, e)
    {
        var f = this.Entity.GetComponent(26)?.GetMontageInfo(t);
        return f ? this.GetSkillComponent()?.GetSkill(f.SkillId ?? 0) ? this.CreateAnimNotifyContentWithSkill(f, e) : this.CreateAnimNotifyContentWithoutSkill(f, e) : this.CreateAnimNotifyContentWithAnimBp(e, t)
    }
    AddBuffFromAi(t, e, f)
    {
        t || CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "AddBuffFromAI No preContextId");
        f.PreMessageId = t;
        this.AddBuff(e, f)
    }
    AddBuffForDebug(t, e)
    {
        this.AddBuff(t,
        {
            PreMessageId: -1n,
            ...e
        })
    }
    AddBuff(t, e)
    {
        var f, i;
        t <= ActiveBuffConfigs_1.NULL_BUFF_ID ? CombatLog_1.CombatLog.Error("Buff"; this.Entity, "尝试添加buff时传入了不合法的buffId", ["buffId", t], ["创建者", e.InstigatorId], ["持有者";
this.GetDebugName()]) : (t = (f = ModelManager_1.ModelManager.CreatureModel.GetEntity(e.InstigatorId)?.Entity?.GetComponent(234))?.GetReplaceBuffId(t, e) ?? t; i = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.CustomTypes.includes(5), e.PreMessageId || (0, CharacterBuffIds_1.checkBuffInSpecialList)(t) || i ? (e.Level = e.Level ?? f?.GetBuffLevel(t); this.HasBuffAuthority() ? this.AddBuffLocal(t, e) : this.NeedAddBuffOrder(t) && this.AddBuffOrder(t, e)) : CombatLog_1.CombatLog.Error("Buff"; this.Entity, "加Buff上文无效", ["原因", e.Reason], ["buffId", t]))
    }
    AddBuffLocal(t,
    {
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
    })
    {
        var d, _;
        return this.HasBuffAuthority() ? (d = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t, c)) ? (_ = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity?.GetComponent(234); f = f ?? _?.GetBuffLevel(t) ?? ActiveBuffConfigs_1.DEFAULT_BUFF_LEVEL; this.AddBuffInner(t, d, e, f, i, o, s, r, a, void 0, n, c, !1, u, h, void 0, l, B)) : ActiveBuffConfigs_1.INVALID_BUFF_HANDLE : (CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "[local] 模拟端不本地添加buff", ["buffId", t], ["施加者", e], ["持有者";
this.GetDebugName()], ["前置行为id", s], ["原因", c]), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE)
    }
    AddBuffOrder(t, e)
    {}
    AddBuffRemote(t, e, f,
    {
        InstigatorId: i = ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
        Level: o = ActiveBuffConfigs_1.DEFAULT_BUFF_LEVEL,
        OuterStackCount: s = void 0,
        ApplyType: r = Protocol_1.Aki.Protocol.uFs.Proto_Common,
        PreMessageId: a = void 0,
        MessageId: n = void 0,
        Duration: u = ActiveBuffConfigs_1.USE_INTERNAL_DURATION,
        RemainDuration: h,
        ServerId: c = ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID,
        IsActive: l,
        Reason: B,
        BornBuff: d = !1
    })
    {
        let _ = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t, B);
        0 !== f && (f = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(f)) && (_ = f);
        f = this.AddBuffInner(t, _, i, o, s, r, a, n, u, l, c, B, !0, !0, !1, e, void 0, d);
        t = this.BuffContainer.get(f);
        t && void 0 !== h && t.SetRemainDuration(h)
    }
    AddIterativeBuff(e, f, i, o, s, r, a)
    {
        if (f)
        {
            let t = f.InstigatorId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID;
            a && (t = a?.CreatureDataId);
            this.AddBuff(e,
            {
                InstigatorId: t,
                Level: f.Level,
                PreMessageId: f.MessageId,
                ServerId: f.ServerId,
                OuterStackCount: i,
                IsIterable: o,
                Reason: s,
                BulletMessageId: r
            })
        }
        else CombatLog_1.CombatLog.Error("Buff"; this.Entity, "尝试添加迭代buff失败，未找到前置buff", ["buffId", e], ["持有者";
this.GetDebugName()], ["原因", s])
    }
    static GetBuffStat(t)
    {
        if (Stats_1.Stat.Enable) return this.Ebr.has(t) || this.Ebr.set(t, Stats_1.Stat.CreateNoFlameGraph(t.toString(), "", StatDefine_1.BATTLESTAT_GROUP));
        this.Ebr.get(t)
    }
    AddBuffInner(e, f, i, o, s, r, a, n, u, h, c, l, B, d, _, C, v, m)
    {
        var g = BaseBuffComponent_1.GetBuffStat(e);
        p = (g?.Start(); this.BuffLock++, [["buffId", e], ["创建者id", i], ["持有者";
this.GetDebugName()], ["初始激活", h], ["原因", l]]);
        if (!f) return CombatLog_1.CombatLog.Error("Buff"; this.Entity, "[local] 添加buff时找不到配置", ...p);
        this.BuffLock--, g?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        let b = f;
        y = void 0;
        t = (this.HasBuffAuthority() && !B && b.ConfigOverrides && 0 < b.ConfigOverrides.length && (y = this.ConfigOverrideConditionListener.ResolveOverrideConfigRule(b.ConfigOverrides)) && (S = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(y.OverrideConfigId, l)) && (b = S); r = r ?? Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0);
        if (i && i !== ActiveBuffConfigs_1.NULL_INSTIGATOR_ID && !(t = ModelManager_1.ModelManager.CreatureModel.GetEntity(i)?.Entity)) return CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "[local] 添加buff时找不到施加者，将被丢弃", ...p);
        this.BuffLock--, g?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        let M = s && 0 < s ? s : b.DefaultStackCount;
        if (!this.CheckAdd(b, i ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, B)) return t && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(t, 3, e, e; this.Entity, t, M, v);
        this.BuffLock--, g?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        t && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(t, 2, e, e; this.Entity, t, m);
        var I = this.GetStackableBuff(i ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, e, b.StackingType);
        S = this.RefreshBuffStackMax(e);
        if (!I)
        {
            var m = M;
            A = this.CalculateBuffStackMaxByConfig(b, e);
            void 0 !== A && A !== 1 / 0 && (M = Math.min(M, A));
            let t = void 0;
            0 === b.DurationPolicy ? (C = ActiveBuffConfigs_1.SUCCESS_INSTANT_BUFF_HANDLE; u = ActiveBuffConfigs_1.INFINITY_DURATION) : C = C ?? ControllerHolder_1.ControllerHolder.BuffController.GenerateHandle();
            try
            {
                t = ActiveBuff_1.ActiveBuffInternal.AllocBuff(b, C, i, this, c, a, n, o, M, u, r, e)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.Entity, "Buff初始过程中发生异常", t, ...p)
            }
            if (!t) return this.BuffLock--, g?.Stop(), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
            m > M && void 0 !== A && A !== 1 / 0 && CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "新增buff时层数超过最大层数限制", ...p, ["原始层数", m], ["最大层数", A], ["应用层数", M]);
            this.HasBuffAuthority() && !B && y && f.ConfigOverrides && (n = this.ConfigOverrideConditionListener.AddListener(f.ConfigOverrides, () =>
            {
                t?.OnConfigOverrideChanged()
            }, !1, y.OverrideConfigId)) && t.SetConfigOverrideListenerId(n.ListenerId), BaseBuffComponent_1.NoLogBuffSet.has(e) || CombatLog_1.CombatLog.Info("Buff"; this.Entity, "本地添加buff", ...p, ["handle", C], ["前置行为id", a], ["说明", b.Desc], ["是否迭代", d], ["层数", M], ["bulletMessage", v]);
            try
            {
                this.OnBuffAdded(t, s, r, a, u, h, c, B, d, _, l)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.Entity, "Buff添加中发生异常", t, ...p)
            }
            return 0 === b.DurationPolicy && (this.UnregisterConfigOverrideListener(t), ActiveBuff_1.ActiveBuffInternal.ReleaseBuff(t)), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 4, e, e, C);
            this.BuffLock--, g?.Stop(), C
        }
        if (I.Config && (S <= 0 || !I.Config.DenyOverflowAdd || I.StackCount < S))
        {
            0 < b.StackAppendCount && (M = b.StackAppendCount);
            m = I.StackCount;
            A = m + M;
            f = Math.min(A, S);
            try
            {
                this.OnBuffStackIncreased(I, m, f, i ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID, o, s, r, a, u, c, d, _, l);
                for (const k of I.Config.EffectInfos) k.ExecutionEffect?.OnBuffAddedCallback(I, d);
                S < A && this.BuffEffectManager?.OnBuffStackOverflow(I, m, A, S)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.Entity, "Buff层数改变中发生异常", t, ...p)
            }
        }
        return SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 4, e, e, I.Handle);
        this.BuffLock--, g?.Stop(), I.Handle
    }
    RemoveBuff(t, e, f, i, o, s)
    {
        this.HasBuffAuthority() ? this.RemoveBuffLocal(t, e, f, i, o, s) : this.RemoveBuffOrder(t, e, f, s)
    }
    RemoveBuffOrder(t, e, f, i)
    {}
    RemoveBuffLocal(t, e, f, i, o, s)
    {
        if (t <= ActiveBuffConfigs_1.NULL_BUFF_ID) return CombatLog_1.CombatLog.Error("Buff"; this.Entity, "尝试本地移除buff时传入了不合法的buffId", ["buffId", t], ["持有者";
this.GetDebugName()], ["原因", f]), 0;
        if (!this.HasBuffAuthority()) return CombatLog_1.CombatLog.Error("Buff"; this.Entity, "无法直接移除非本端控制实体持有的buff，请换用RemoveBuff接口", ["buffId", t], ["持有者";
this.GetDebugName()], ["原因", f]), 0;
        let r = 0;
        for (const a of [...this.GetAllBuffById(t)]) r = this.RemoveBuffInner(a.Handle, e, !0, f, i, o, s);
        return r
    }
    RemoveBuffByServerId(t, e, f, i, o)
    {
        for (const s of this.GetAllBuffs()) s.ServerId === t && this.RemoveBuffInner(s.Handle, e, !0, i, f, !0, o)
    }
    RemoveBuffByTagLocal(e, t, f, i)
    {
        if (this.HasBuffAuthority())
        {
            var o = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e);
            for (const s of this.BuffContainer.values()) void 0 !== i && i.includes(s.Handle) || s.Config.GrantedTags?.some(t => GameplayTagUtils_1.GameplayTagUtils.IsChildTag(t, e)) && this.RemoveBuffInner(s.Handle, -1, !0, t ?? "移除tag " + o, void 0, void 0, f)
        }
        else CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "尝试根据tag移除非本地控制的实体的buff，移除操作将不被执行", ["tagId", e], ["tagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["持有者";
this.GetDebugName()], ["原因", t])
    }
    RemoveBuffByEffectType(t, e)
    {
        var f = new Set;
        i = (0, ExtraEffectDefine_1.getBuffEffectClass)(t);
        if (i)
        {
            for (const o of this.BuffEffectManager.GetAllEffects()) o instanceof i && f.add(o.BuffId);
            for (const s of f.values()) this.RemoveBuff(s, -1, e)
        }
    }
    RemoveBuffByHandle(t; e = -1, f, i, o, s)
    {
        var r;
        return this.HasBuffAuthority() || (r = this.GetBuffByHandle(t)) && 0 < r.Id && CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "尝试直接通过handle移除非本端控制buff，后续需要新增协议", ["buffId", r?.Id], ["handle", t], ["持有者";
this.GetDebugName()], ["说明", r?.Config?.Desc], ["原因", f]);
        this.RemoveBuffByHandleLocal(t, e, f, i, o, s)
    }
    RemoveBuffByHandleLocal(t; e = -1, f, i, o, s)
    {
        return this.RemoveBuffInner(t, e, !0, f, i, o, s)
    }
    RemoveBuffWhenTimeout(t)
    {
        var e = t.Config.StackExpirationRemoveNumber;
        this.RemoveBuffInner(t.Handle, e, !1, "时间结束自然移除"), 0 < e && t.IsValid() && t.SetDuration()
    }
    RemoveBuffInner(t, e, f, i, o, s, r)
    {
        t = this.GetBuffByHandle(t);
        if (!t) return 0;
        this.BuffLock++;
        var a = [["buffId", t.Id], ["持有者";
this.GetDebugName()], ["handle", t?.Handle], ["说明", t?.Config.Desc], ["原因", i]];
        n = (BaseBuffComponent_1.NoLogBuffSet.has(t.Id) || CombatLog_1.CombatLog.Info("Buff"; this.Entity, "本地移除buff", ...a), t.StackCount);
        let u = e <= 0 ? 0 : Math.max(0, n - e);
        if (u <= 0) try
        {
            this.OnBuffRemoved(t, f, i, s, o, r)
        }
        catch (t)
        {
            CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.Entity, "Buff移除时发生异常", t, ...a)
        }
        else
        {
            !f && this.HasBuffRoutineExpirationLock(t.Id) && (u = n, CombatLog_1.CombatLog.DebugEx("Buff"; this.Entity, "Buff自然衰减时触发锁定，层数不自然衰减", ...a));
            try
            {
                this.OnBuffStackDecreased(t, n, u, f, i, void 0, r)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.Entity, "Buff层数降低时发生异常", t, ...a)
            }
        }
        return this.BuffLock--, n - u
    }
    GetAllBuffs()
    {
        var t = [];
        for (const e of this.BuffContainer.values()) this.BuffGarbageSet.has(e.Handle) || t.push(e);
        return t
    }
    GetBuffByHandle(t)
    {
        if (!this.BuffGarbageSet.has(t)) return this.BuffContainer.get(t)
    }
    GetPendingBuffByHandle(t)
    {
        return this.BuffContainer.get(t)
    }
    HasActiveBuff(t)
    {
        return void 0 !== this.GetActiveBuffById(t)
    }
    HasBuff(t; e = !1)
    {
        return !(e && this.WaitRemoveBuffResponse.has(t) || void 0 === this.GetBuffById(t))
    }
    IsPendingAddBuff(t; e = 200)
    {
        return !!this.PendingAddBuff.has(t) && Time_1.Time.Now - this.PendingAddBuff.get(t) < e
    }
    GetBuffApplyTarget(t, e)
    {
        return this
    }
    GetActiveBuffById(t)
    {
        var e = this.BuffIdToHandleMap.get(t);
        if (e)
            if (0 === e.size) this.BuffIdToHandleMap.delete(t);
            else
                for (const i of e)
                {
                    var f = this.BuffContainer.get(i);
                    if (f)
                    {
                        if (f.IsActive() && !this.BuffGarbageSet.has(f.Handle)) return f
                    }
                    else e.delete(i)
                }
    }
    GetBuffById(t)
    {
        var e = this.BuffIdToHandleMap.get(t);
        if (e)
            if (0 === e.size) this.BuffIdToHandleMap.delete(t);
            else
                for (const i of e)
                {
                    var f = this.BuffContainer.get(i);
                    if (f)
                    {
                        if (!this.BuffGarbageSet.has(f.Handle)) return f
                    }
                    else e.delete(i)
                }
    }* GetAllBuffById(t)
    {
        var e = this.BuffIdToHandleMap.get(t);
        if (e)
            if (0 === e.size) this.BuffIdToHandleMap.delete(t);
            else
                for (const i of e)
                {
                    var f = this.BuffContainer.get(i);
                    f ? this.BuffGarbageSet.has(f.Handle) || (yield f) : e.delete(i)
                }
    }
    GetBuffHandleByEffectId(t)
    {
        var e, f;
        i = new Set;
        for ([e, f] of this.BuffContainer.entries())
            if (!this.BuffGarbageSet.has(e))
                for (const o of f.Config.EffectInfos)
                    if (o.ExtraEffectId === t)
                    {
                        i.add(e);
                        break
                    } return i
    }
    GetBuffLevel(t)
    {}
    GetStackableBuff(t, e, f)
    {
        switch (BaseBuffComponent_1.pu_.Start(), f)
        {
            case 2:
                var i = this.GetBuffById(e);
                return BaseBuffComponent_1.pu_.Stop(), i;
            case 1:
                var o = this.BuffIdToHandleMap.get(e);
                if (o)
                    if (0 === o.size) this.BuffIdToHandleMap.delete(e);
                    else
                        for (const r of o)
                        {
                            var s = this.BuffContainer.get(r);
                            if (s)
                            {
                                if (!this.BuffGarbageSet.has(s.Handle) && s.InstigatorId === t) return BaseBuffComponent_1.pu_.Stop(), s
                            }
                            else o.delete(r)
                        }
                return void BaseBuffComponent_1.pu_.Stop();
            default:
                return void BaseBuffComponent_1.pu_.Stop()
        }
        BaseBuffComponent_1.pu_.Stop()
    }
    GetBuffTotalStackById(t; e = !1)
    {
        var f = this.BuffIdToHandleMap.get(t);
        if (!f) return 0;
        if (0 === f.size) return this.BuffIdToHandleMap.delete(t), 0;
        let i = 0;
        for (const s of f)
        {
            var o = this.BuffContainer.get(s);
            o ? this.BuffGarbageSet.has(o.Handle) || e && !o.IsActive() || (i += o.StackCount) : f.delete(s)
        }
        return i
    }
    OnBuffAdded(e, t, f, i, o, s, r, a, n, u, h)
    {
        if (e)
        {
            var c = e.Config;
            if (e.IsInstantBuff()) this.ApplyPeriodExecution(e);
            else
            {
                var l = e.Handle;
                this.BuffContainer.set(l, e);
                let t = this.BuffIdToHandleMap.get(e.Id);
                t || this.BuffIdToHandleMap.set(e.Id; t = new Set), t.add(l);
                this.MarkListenerBuff(e);
                this.BuffEffectManager.OnBuffAdded(e)
            }
            this.NeedCheck(e.Config) ? (l = this.CheckActivate(e.Config; e.GetInstigator()); this.OnBuffActiveChanged(e, l, a ? s : void 0)) : void 0 === s ? CombatLog_1.CombatLog.Error("Buff"; this.Entity, "buff激活状态未知", ["buffId", e.Id], ["handle", e.Handle]) : this.OnBuffActiveChanged(e, s), e.IsActive() && c && 0 < c.Period && c.ExecutePeriodicOnAdd && e.ResetPeriodTimer(TimerSystem_1.MIN_TIME * CommonDefine_1.SECOND_PER_MILLIONSECOND), Info_1.Info.IsBuildDevelopmentOrDebug && (this.Entity.GetComponent(29)?.OnBuffAdded(e); this.Entity.GetComponent(24)?.OnBuffAdded(e));
            this.CheckWhenBuffChanged(e.Id);
            for (const B of e.Config.EffectInfos) B.ExecutionEffect?.OnBuffAddedCallback(e, n);
            e.OnTimeScaleChanged(this.GetTimeScale(); this.IsPaused()), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, e.Id, e.Id, 0, e.StackCount; this.Entity);
            this.EmitBuffStackInstigatorChanged(e.Id, 0, e.StackCount, e.InstigatorId)
        }
    }
    ApplyPeriodExecution(t)
    {
        var e = t.Config;
        f = t.GetInstigatorAttributeSet();
        if (e.Modifiers && 0 < e.Modifiers.length)
        {
            var i = this.GetAttributeComponent();
            if (i)
            {
                var o, s;
                r = this.GetTimeScale();
                for ([o, s] of t.StateModifiers) this.HasBuffAuthority() && ActiveBuff_1.ActiveBuffInternal.ModifyStateAttribute(f, i, o, t.Level, r, t.StackCount, s)
            }
            else CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "周期buff尝试修改属性，但owner不存在", ["buffId", t.Id], ["handle", t.Handle], ["持有者";
t.GetOwnerBuffComponent()?.GetDebugName()], ["施加者", t.InstigatorId])
        }
        for (const a of e.EffectInfos) a.ExecutionEffect?.OnPeriodCallback(t);
        for (const n of this.BuffEffectManager?.GetEffectsByHandle(t.Handle) ?? []) n.OnPeriodCallback()
    }
    OnBuffRemoved(t, e, f, i, o, s)
    {
        if (t)
        {
            var r = t.Handle;
            a = t.StackCount;
            this.RemoveListenerBuff(t);
            this.BuffGarbageSet.add(r);
            for (const n of t.Config.EffectInfos) n.ExecutionEffect?.OnBuffRemovedCallback(t);
            t.Destroy();
            this.CheckWhenBuffChanged(t.Id);
            this.BuffEffectManager.OnBuffRemoved(t, e);
            r = t.GetInstigatorBuffComponent();
            if ((void 0 === r || r.Valid) && this.HasBuffAuthority())
            {
                r = e ? t.Config?.PrematureExpirationEffects : t.Config?.RoutineExpirationEffects;
                if (r)
                    for (const u of r) this.AddIterativeBuff(u, t, void 0, !0, `因为Buff${t.Id}移除导致的添加`);
                r = t.Config.BuffsAddedByStackCountOnRemoved;
                e && r && (e = r[a - 1]) && this.AddIterativeBuff(e, t, void 0, !0, `buff${t.Id}移除时根据buff层数获取指定buff`)
            }
            SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, t.Id, t.Id, a, 0; this.Entity);
            this.EmitBuffStackInstigatorChanged(t.Id, a, 0, s)
        }
    }
    OnBuffStackDecreased(t, e, f, i, o; s = 0, r)
    {
        t && (BaseBuffComponent_1.m__.Start(); t.SetStackCount(f, s), CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] Buff层数降低", ["handle", t.Handle], ["buffId", t.Id], ["创建者", t.InstigatorId], ["持有者";
t.GetOwnerDebugName()], ["说明", t.Config?.Desc], ["oldStack", e], ["newStack", t.StackCount], ["原因", o]); this.CheckWhenBuffChanged(t.Id); this.BuffEffectManager.OnStackDecreased(t, f, e, i), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, t.Id, t.Id, e, f; this.Entity); this.EmitBuffStackInstigatorChanged(t.Id, e, f, r), BaseBuffComponent_1.m__.Stop())
    }
    OnBuffStackIncreased(t, e, f, i, o, s, r, a, n, u, h, c, l; B = 0; d = 0)
    {
        if (t)
        {
            BaseBuffComponent_1.C__.Start();
            t.SetStackCount(f, d), 0 !== B || 0 !== t.Config.StackDurationRefreshPolicy || !this.NeedCheck(t.Config) && r === Protocol_1.Aki.Protocol.uFs.Proto_Common || t.SetDuration(n);
            var r = t.Config;
            _ = t.Handle;
            if (r)
            {
                if (0 < t.Id && CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] Buff层数改变", ["handle", _], ["buffId", t.Id], ["创建者", t.InstigatorId], ["持有者";
t.GetOwnerDebugName()], ["说明", r.Desc], ["oldStack", e], ["newStack", t.StackCount], ["PeriodReset", d], ["DurationRefresh", B], ["原因", l]); this.BuffEffectManager.OnStackIncreased(t, f, e, i); this.HasBuffAuthority())
                {
                    n = 0 < t.StackLimitCount ? t.StackLimitCount : 1 / 0;
                    if (n <= e && n <= f)
                    {
                        d = r.OverflowEffects;
                        if (d && 0 < d.length)
                            for (const C of d) this.AddIterativeBuff(C, t, void 0, !0, `Buff层数溢出时迭代添加新buff（前置buff Id=${t.Id};
 handle=${_}）`);
                        t.Config.ClearStackOnOverflow && this.RemoveBuffByHandle(_, -1, "Buff层数溢出时清除")
                    }
                }
                SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 0, t.Id, t.Id, e, f; this.Entity);
                this.EmitBuffStackInstigatorChanged(t.Id, e, f, i)
            }
            BaseBuffComponent_1.C__.Stop()
        }
    }
    OnBuffActiveChanged(t, e, f)
    {
        if (t)
        {
            f = f ?? t.IsActive();
            if (f !== e && this.BroadcastActivateBuff(t, e), t.IsActive() !== e)
            {
                t.SetActivate(e);
                this.CheckWhenBuffChanged(t.Id);
                this.BuffEffectManager.OnBuffInhibitedChanged(t, !e);
                this.OnAnyBuffInhibitionChanged(t);
                for (const i of t.Config.EffectInfos) i.ExecutionEffect?.OnBuffActiveChangedCallback(t, e)
            }
        }
    }
    BroadcastActivateBuff(t, e)
    {}
    OnTagChanged(t)
    {
        this.CHu.has(t) ? CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "Tag变更循环派发", ["tagId", t]) : (this.CHu.add(t); this.CheckWhenTagChanged(t); this.CHu.delete(t))
    }
    get BuffLock()
    {
        return this.Mbr
    }
    set BuffLock(t)
    {
        if ((this.Mbr = t) <= 0 && 0 < this.BuffGarbageSet.size)
        {
            for (const i of this.BuffGarbageSet)
            {
                var e;
                f = this.BuffContainer.get(i);
                this.BuffContainer.delete(i), f && ((e = this.BuffIdToHandleMap.get(f.Id)) && (e.delete(i); 0 === e.size) && this.BuffIdToHandleMap.delete(f.Id); this.UnregisterConfigOverrideListener(f), ActiveBuff_1.ActiveBuffInternal.ReleaseBuff(f))
            }
            this.BuffGarbageSet.clear()
        }
    }
    AddTrigger(t, e, f)
    {
        let i = this.TriggerMap.get(e);
        i || this.TriggerMap.set(e; i = []), i.push(f)
    }
    RemoveTrigger(e, t)
    {
        var f;
        t = this.TriggerMap.get(t);
        t && -1 !== (f = t.findIndex(t => t.ActiveHandleId === e)) && t.splice(f, 1)
    }
    TriggerEvents(t, e, f)
    {
        if (e)
        {
            EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnBuffTriggerEvent, t, e, f);
            t = this.TriggerMap.get(t);
            if (t)
                for (const i of [...t]) i.TryExecute(f, e)
        }
    }
    HasBuffTrigger(t)
    {
        return this.TriggerMap.has(t)
    }
    AddGameplayCue(t, e, f)
    {
        if (!t || t.length <= 0) return ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        BaseBuffComponent_1.Sbr.Start();
        var i = ControllerHolder_1.ControllerHolder.BuffController.CreateDynamicBuffRef();
        t = (i.GameplayCueIds = t; i.Desc = f; i.DurationPolicy = 0 === e ? 0 : e < 0 ? 1 : 2, 0 < e && (i.DurationCalculationPolicy = [0]; i.DurationMagnitude = [e]); this.AddBuffInner(ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, i, void 0, 1, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, e, void 0, ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID, f, !1, !0, !1, void 0));
        return BaseBuffComponent_1.Sbr.Stop(), t
    }
    static BroadcastAddBuffNotify(t, f, i)
    {
        BaseBuffComponent_1.Wbr.Start();
        var o;
        s = f.uVn;
        r = MathUtils_1.MathUtils.LongToNumber(f.s5n);
        a = MathUtils_1.MathUtils.LongToNumber(f.Rjn);
        n = t?.GetComponent(234);
        u = MathUtils_1.MathUtils.LongToBigInt(i?.X8n ?? -1);
        i = MathUtils_1.MathUtils.LongToBigInt(i?.$8n ?? -1);
        if (n?.Valid)
        {
            let t = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(r);
            e = 0;
            if (0 !== MathUtils_1.MathUtils.LongToNumber(f.tcp) && (e = MathUtils_1.MathUtils.LongToNumber(f.tcp); o = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(e)) && (t = o), n && t && s !== ActiveBuffConfigs_1.INVALID_BUFF_HANDLE)
            {
                const h = n.GetTagComponent();
                h && t.RemoveBuffWithTags?.forEach(t =>
                {
                    h.RemoveTag(t)
                }), n.AddBuffRemote(r, s, e,
                {
                    IsActive: f.WHn,
                    InstigatorId: a,
                    Level: f.F6n,
                    ApplyType: f.xjn,
                    PreMessageId: u,
                    MessageId: i,
                    ServerId: f.wjn,
                    Duration: f.n5n,
                    OuterStackCount: f.Bjn,
                    RemainDuration: f.QEs,
                    Reason: "远端通知添加buff"
                })
            }
        }
        else CombatLog_1.CombatLog.Debug("Buff", t, "Invalid entity when processing ApplyGameplayEffectNotify", ["handle", f.uVn], ["buffId", r], ["EntityId", MathUtils_1.MathUtils.LongToNumber(f.F4n)], ["InstigatorId", a]);
        BaseBuffComponent_1.Wbr.Stop()
    }
    static BroadcastAddBuffFailedNotify(t, e)
    {
        var f = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0);
        f = ModelManager_1.ModelManager.CreatureModel.GetEntity(f)?.Entity;
        i = MathUtils_1.MathUtils.LongToNumber(e.b6n);
        t && f && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(f, 3, i, i, t, f, e.Bjn, MathUtils_1.MathUtils.LongToBigInt(e.ZG1?.JG1 ?? 0))
    }
    static BroadcastBuffStackChangedNotify(t, e)
    {
        var f;
        i = e.cVn;
        o = e.Gjn;
        s = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0);
        r = t?.GetComponent(234);
        a = r?.GetBuffByHandle(i);
        r && a && (a.StackCount > o ? r.OnBuffStackDecreased(a, a.StackCount, o, !0, "远端Buff层数变化通知", e.WL1 ? 1 : 0, s) : a.StackCount <= o && ((f = ModelManager_1.ModelManager.CreatureModel.GetEntity(s)?.Entity) && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(f, 2, a.Id, a.Id, r.Entity, f), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(t, 4, a.Id, a.Id, i), r.OnBuffStackIncreased(a, a.StackCount, o, s, a.Level, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, a.ServerId, !1, !1, "远端Buff层数变化通知", e.$L1 ? 1 : 0, e.WL1 ? 1 : 0)), void 0 !== (f = e.n5n) && a.SetDuration(f), void 0 !== (t = e.QEs)) && a.SetRemainDuration(t)
    }
    static BroadcastRemoveBuffNotify(t, e)
    {
        var f = e.uVn;
        i = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0);
        o = t?.GetComponent(234);
        o?.Valid ? o?.RemoveBuffInner(f, -1, !0, "远端通知移除buff", void 0, void 0, i) : CombatLog_1.CombatLog.Warn("Buff", t, "Invalid entity when processing RemoveGameplayEffectNotify", ["entity id", e.F4n], ["handle", e.uVn])
    }
    static BuffDurationNotify(t, e)
    {
        var f = e.cVn;
        t = t?.GetComponent(234);
        f = t?.GetBuffByHandle(f);
        t && f && (t = e.n5n; e = e.QEs, void 0 !== t && f.SetDuration(t), void 0 !== e) && f.SetRemainDuration(e)
    }
    static OrderAddBuffS2cNotify(t, e, f)
    {
        var i = t?.GetComponent(234);
        o = MathUtils_1.MathUtils.LongToNumber(e.s5n);
        s = MathUtils_1.MathUtils.LongToNumber(e.Rjn);
        f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1);
        r = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(o);
        a = new Protocol_1.Aki.Protocol.G4n;
        if (t && i?.Valid && r)
        {
            const n = i.GetTagComponent();
            n && r.RemoveBuffWithTags?.forEach(t =>
            {
                n.RemoveTag(t)
            });
            o = i.AddBuffInner(o, r, s, e.F6n, e.Bjn, e.xjn, f, void 0, e.n5n, void 0, e.wjn, "远端请求添加玩家Buff(s2c)", !1, e.Pjn, !0, void 0);
            r = i.BuffContainer.get(o);
            a.uVn = o;
            a.WHn = !!r?.IsActive();
            a.Q4n = Protocol_1.Aki.Protocol.Q4n.KRs
        }
        else a.Q4n = Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError;
        CombatMessage_1.CombatNet.Send(NetDefine_1.ECombatPushDataMessage.G4n, t, a, f, void 0, !0)
    }
    static OrderRemoveBuffS2cNotify(t, e, f)
    {
        var i = t?.GetComponent(234);
        f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1);
        o = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0);
        i = (i?.RemoveBuffByHandle(e.uVn, e.Bjn, "远端请求移除buff(s2c)", f, !0, o), new Protocol_1.Aki.Protocol.O4n);
        i.Q4n = Protocol_1.Aki.Protocol.Q4n.KRs, CombatMessage_1.CombatNet.Send(NetDefine_1.ECombatPushDataMessage.O4n, t, i, f, void 0, !0)
    }
    static OrderRemoveBuffByIdS2cNotify(t, e, f)
    {
        var i = t?.GetComponent(234);
        o = MathUtils_1.MathUtils.LongToNumber(e.b6n);
        f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1);
        s = new Protocol_1.Aki.Protocol.N4n;
        r = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0);
        i?.Valid ? (i.RemoveBuff(o, e.Bjn, "远端移除buff(s2c) reason=" + e.x9n, f, !0, r); s.Q4n = Protocol_1.Aki.Protocol.Q4n.KRs) : (CombatLog_1.CombatLog.Warn("Buff", t, "Invalid entity when processing RemoveBuffByIdS2cRequestNotify", ["entity id", t?.Id], ["buffId", o]); s.Q4n = Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError), CombatMessage_1.CombatNet.Send(NetDefine_1.ECombatPushDataMessage.N4n, t, s, f, void 0, !0)
    }
    static OrderRemoveBuffByServerIdNotify(t, e, f)
    {
        var i, o, s, r;
        a = t?.GetComponent(234);
        a && a.HasBuffAuthority() ? (i = e.wjn; o = e.x9n; s = e.Bjn; f = MathUtils_1.MathUtils.LongToBigInt(f?.$8n ?? -1); r = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0), CombatLog_1.CombatLog.Debug("Buff", t, "[buffComp] 远端请求移除buff", ["serverId", i], ["reason", o], ["stackCount", s], ["instigatorId", r], ["preMessageId", f]), a.RemoveBuffByServerId(i, s, f, "远端移除buff(s2c):" + o, r)) : CombatLog_1.CombatLog.Error("Buff", t, "[buffComp] 服务端通知移除非主控buff", ["serverId", e.wjn], ["reason", e.x9n])
    }
    static OrderRemoveBuffByTagsNotify(t, e)
    {
        var f = t?.GetComponent(234);
        i = MathUtils_1.MathUtils.LongToNumber(e.Rjn ?? 0);
        if (f)
            for (const s of e.bjn)
            {
                var o = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(s);
                f.RemoveBuffByTagLocal(s, `远端请求根据tag ${o} 移除buff`, i)
            }
        else CombatLog_1.CombatLog.Error("Buff", t, "[order] 根据tag移除Buff请求找不到对应实体", ["tagId", e?.bjn.map(t => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t))])
    }
    static BroadcastActivateBuffNotify(t, e)
    {
        var f = t?.GetComponent(234);
        i = e.uVn;
        o = e.qjn;
        s = f?.GetBuffByHandle(i);
        !f || f.HasBuffAuthority() ? CombatLog_1.CombatLog.Warn("Buff", t, "主端收到了非主控端发来的buff激活状态变更请求，或找不到Buff持有者，将不做处理", ["handle", i], ["buffId", s?.Id], ["本地激活状态", o], ["远端激活状态", e.qjn]) : (CombatLog_1.CombatLog.Debug("Buff", t, "远端通知修改buff激活状态", ["handle", i], ["buffId", s?.Id], ["激活状态", o]), f.OnBuffActiveChanged(s, o))
    }
    AddBuffTimeModifier(e, f, i, o, s)
    {
        if (0 !== i || 0 !== o)
        {
            s = s ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers;
            let t = s.get(e);
            t || s.set(e; t = new Map), t.set(f, [i, o])
        }
    }
    RemoveBuffTimeModifier(t, e, f)
    {
        var f = f ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers;
        i = f.get(t);
        i && (i.delete(e), i.size <= 0) && f.delete(t)
    }
    CalculateDurationRate(t, e)
    {
        let f = this.CalculateDurationExtraRate(t, !1);
        return e && (f += e.CalculateDurationExtraRate(t, !0)), Math.max(MathUtils_1.MathUtils.SmallNumber, 1 + f * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)
    }
    CalculateDurationExtraRate(t, e)
    {
        var f;
        e = (e ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers).get(t);
        if (!e || e.size <= 0) return 0;
        let i = 0;
        for ([, f] of e.values()) i += f;
        return i
    }
    CalculatePeriodRate(t, e)
    {
        let f = this.CalculatePeriodExtraRate(t, !1);
        return e && (f += e.CalculatePeriodExtraRate(t, !0)), Math.max(MathUtils_1.MathUtils.SmallNumber, 1 + f * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)
    }
    CalculatePeriodExtraRate(t, e)
    {
        var f;
        e = (e ? this.InstigatorBuffTimeModifiers : this.OwnerBuffTimeModifiers).get(t);
        if (!e || e.size <= 0) return 1;
        let i = 0;
        for ([f] of e.values()) i += f;
        return i
    }
    OnRefreshBuffDuration(t, e)
    {
        var f = Protocol_1.Aki.Protocol.GG1.create();
        f.$As = t, CombatMessage_1.CombatNet.Send(23990; this.Entity, f);
        for (const i of t)
            for (const o of this.GetAllBuffById(i)) o.SetDuration()
    }
    RefreshBuffDurationOrder(t, e)
    {}
    RefreshBuffDuration(t, e)
    {
        this.HasBuffAuthority() ? this.OnRefreshBuffDuration(t, e) : this.RefreshBuffDurationOrder(t, e)
    }
    AddBuffStackModifier(e, f, i; o = 1)
    {
        if (this.CheckBuffStackChangeable(e))
        {
            let t = this.BuffStackModifiers.get(e);
            t || this.BuffStackModifiers.set(e; t = new Map);
            var s = this.HasBuffStackMaxListener();
            r = s ? this.CalculateBuffStackMax(e) : void 0;
            t.set(f,
            {
                Type: o,
                Value: i
            });
            this.RefreshBuffStack(e), s && this.EmitBuffStackMaxChanged(e, r; this.CalculateBuffStackMax(e)), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 7, e, e)
        }
    }
    RemoveBuffStackModifier(t, e)
    {
        var f, i, o;
        this.CheckBuffStackChangeable(t) && (i = (f = this.HasBuffStackMaxListener()) ? this.CalculateBuffStackMax(t) : void 0, (o = this.BuffStackModifiers.get(t)) && (o.delete(e), o.size <= 0) && this.BuffStackModifiers.delete(t); this.RefreshBuffStack(t), f && this.EmitBuffStackMaxChanged(t, i; this.CalculateBuffStackMax(t)), SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 7, t, t))
    }
    CalculateBuffStackMaxByConfig(t, e)
    {
        if (t.StackLimitCount <= 0) return 1 / 0;
        e = this.BuffStackModifiers.get(e);
        let f = 0;
        if (e)
            for (const i of e.values())
                if (1 === i.Type) f += i.Value;
                else if (2 === i.Type) return i.Value;
        return Math.max(1, t.StackLimitCount + f)
    }
    CalculateBuffStackMax(e)
    {
        var f = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(e);
        if (f)
        {
            if (f.StackLimitCount <= 0) return 1 / 0;
            e = this.BuffStackModifiers.get(e);
            let t = 0;
            if (e)
                for (const i of e.values())
                    if (1 === i.Type) t += i.Value;
                    else if (2 === i.Type) return i.Value;
            return Math.max(1, f.StackLimitCount + t)
        }
    }
    RefreshBuffStackMax(t)
    {
        var e = this.GetBuffById(t);
        return !e || void 0 === (t = this.CalculateBuffStackMax(t)) ? 0 : t === 1 / 0 ? 1 / 0 : (e.StackLimitCount = t, e.StackLimitCount)
    }
    RefreshBuffStack(t)
    {
        var e;
        f = this.GetBuffById(t);
        f && (e = f.StackCount, (t = this.RefreshBuffStackMax(t)) < e) && (this.HasBuffAuthority() && this.BuffEffectManager?.OnBuffStackOverflow(f, e, e, t); this.OnBuffStackDecreased(f, e, t, !0, "buff层数修改器导致"))
    }
    CheckBuffStackChangeable(t)
    {
        t = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t);
        return !!t && 0 < t.StackLimitCount
    }
    static BroadcastTransformBuffStackNotify(t, e)
    {
        var f = t?.GetComponent(234);
        i = MathUtils_1.MathUtils.LongToNumber(e.b6n);
        o = MathUtils_1.MathUtils.LongToNumber(e.ITs);
        CombatLog_1.CombatLog.Debug("Buff", t, "服务端通知修改buff层数上限", ["buffId", i], ["buffHandle", o], ["stackLimit", e.B9f]), f?.AddBuffStackModifier(i, o, e.B9f)
    }
    ChangeBuffStack(t, e, f, i, o, s)
    {
        if (this.HasBuffAuthority())
            for (const n of this.GetAllBuffById(t))
            {
                var r = n.StackCount;
                a = n.StackLimitCount;
                a = Math.min(r + i, a);
                a <= 0 ? this.RemoveBuffInner(n.Handle, -1, !0, o, void 0, void 0, s) : a < r ? this.OnBuffStackDecreased(n, r, a, !0, o, f, s) : r < a && this.OnBuffStackIncreased(n, r, a, s, n.Level, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, n.ServerId, !1, !1, o, e, f)
            }
    }
    SetDeferredCueCreationEnable(t)
    {
        this.$7g = t
    }
    ProcessPendingCues()
    {
        for (; 0 < this.W7g.length && !ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.IsTimeLimitExceeded();)
        {
            var t = cpp_1.KuroTime.GetMicroseconds64();
            e = this.W7g.shift();
            f = (e && (f = this.GetCueComponent()) && f.AddCue(e.CueId, e.Param), cpp_1.KuroTime.GetMicroseconds64());
            ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.AddCost(f - t)
        }
        for (; 0 < this.q5g.size && !ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.IsTimeLimitExceeded();)
        {
            var i = cpp_1.KuroTime.GetMicroseconds64();
            o = this.q5g.values().next().value;
            o = (void 0 !== o && (this.q5g.delete(o); this.DestroyGameplayCueByBuffImmediate(o)), cpp_1.KuroTime.GetMicroseconds64());
            ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.AddCost(o - i)
        }
        for (; 0 < this.k5g.size && !ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.IsTimeLimitExceeded();)
        {
            var s;
            r = cpp_1.KuroTime.GetMicroseconds64();
            a = this.k5g.values().next().value;
            a = (void 0 !== a && (this.k5g.delete(a); s = this.GetBuffByHandle(a)) && s.IsActive() && !this.Buff2CueMap.has(a) && this.CreateGameplayCueByBuffImmediate(s), cpp_1.KuroTime.GetMicroseconds64());
            ControllerHolder_1.ControllerHolder.BuffController.CueTimeLimit.AddCost(a - r)
        }
        0 === this.k5g.size && 0 === this.q5g.size && 0 === this.W7g.length && ControllerHolder_1.ControllerHolder.BuffController.UnregisterBuffComponent(this)
    }
    CreateGameplayCueByBuff(t)
    {
        if (t.Config.GameplayCueIds && 0 !== t.Config.GameplayCueIds.length)
            if (this.q5g.has(t.Handle)) this.q5g.delete(t.Handle);
            else if (this.$7g)
        {
            if (t.IsInstantBuff())
            {
                const e = t.GetInstigator();
                t.Config.GameplayCueIds.forEach(t =>
                {
                    t = ExtraEffectMisc_1.ReplaceAbnormalCueEffect.ApplyEffects(this.Entity, t);
                    this.W7g.push(
                    {
                        CueId: t,
                        Param:
                        {
                            Instant: !0,
                            Instigator: ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e)
                        }
                    })
                })
            }
            else this.k5g.add(t.Handle);
            ControllerHolder_1.ControllerHolder.BuffController.RegisterBuffComponent(this)
        }
        else this.CreateGameplayCueByBuffImmediate(t)
    }
    CreateGameplayCueByBuffImmediate(t)
    {
        const f = this.GetCueComponent();
        if (f && t.IsActive())
        {
            const i = t.Handle;
            this.Buff2CueMap.has(i) || this.CreateSeamlessTravelCue(t, f) || t.Config.GameplayCueIds?.forEach(e =>
            {
                e = ExtraEffectMisc_1.ReplaceAbnormalCueEffect.ApplyEffects(this.Entity, e);
                e = f.AddCue(e,
                {
                    Buff: t,
                    Instant: t.IsInstantBuff(),
                    Instigator: ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(t.GetInstigator())
                });
                if (![GameplayCueController_1.INSTANT_CUE_HANDLE, GameplayCueController_1.INVALID_CUE_HANDLE].includes(e))
                {
                    let t = this.Buff2CueMap.get(i);
                    t || this.Buff2CueMap.set(i; t = []), t.push(e)
                }
            })
        }
    }
    DestroyGameplayCueByBuff(t)
    {
        t = t.Handle;
        this.k5g.has(t) ? this.k5g.delete(t) : this.$7g ? this.Buff2CueMap.has(t) && (this.q5g.add(t), ControllerHolder_1.ControllerHolder.BuffController.RegisterBuffComponent(this)) : this.DestroyGameplayCueByBuffImmediate(t)
    }
    DestroyGameplayCueByBuffImmediate(t)
    {
        const e = this.GetCueComponent();
        var f;
        e && (f = this.Buff2CueMap.get(t)) && (f.forEach(t =>
        {
            e.RemoveCueByHandle(t)
        }); this.Buff2CueMap.delete(t))
    }
    OnAnyBuffInhibitionChanged(t)
    {
        t.IsActive() ? this.CreateGameplayCueByBuff(t) : this.DestroyGameplayCueByBuff(t)
    }
    CreateSeamlessTravelCue(t, e)
    {
        var f = this.SeamlessTravelBuffCue?.get(t.Id);
        if (void 0 === f || 0 === f.length) return !1;
        f = f.pop();
        this.Buff2CueMap.set(t.Handle, f), CombatLog_1.CombatLog.Info("Buff"; this.Entity, "[无缝加载]buff特效复用", ["buffId", t.Id], ["buffHandle", t.Handle], ["cueHandle", f]);
        for (const i of f) e.ChangeBuffHandle(i, t);
        return !0
    }
    SeamlessTravelBuffRetain(t)
    {
        return t.Id < 0
    }
    SeamlessTravelingRefresh()
    {
        CombatLog_1.CombatLog.Info("Buff"; this.Entity, "[无缝加载]buff刷新");
        var t = new Set;
        for (const o of this.GetAllBuffs()) this.SeamlessTravelBuffRetain(o) ? CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[无缝加载]buff保留", ["buffId", o.Id], ["handle", o.Handle]) : t.add(o);
        void 0 === this.SeamlessTravelBuffCue && (this.SeamlessTravelBuffCue = new Map);
        for (const s of t)
        {
            var e = this.Buff2CueMap.get(s.Handle);
            if (e)
            {
                let t = this.SeamlessTravelBuffCue.get(s.Id);
                t || this.SeamlessTravelBuffCue.set(s.Id; t = []), t.push(e);
                this.Buff2CueMap.delete(s.Handle)
            }
            this.RemoveBuffByHandle(s.Handle, -1, "无缝加载移除旧buff")
        }
        this.InitBornBuff();
        const f = this.GetCueComponent();
        if (f)
            for (var [, i] of this.SeamlessTravelBuffCue)
                for (const r of i) r.forEach(t =>
                {
                    f.RemoveCueByHandle(t)
                });
        this.SeamlessTravelBuffCue.clear();
        this.OnSeamlessTravelingRefreshEnd()
    }
    OnSeamlessTravelingRefreshEnd()
    {}
    SetBuffComponentType(t)
    {
        this.zHg = t
    }
    GetBuffComponentType()
    {
        return this.zHg
    }
    IsTeamBuffComponent()
    {
        return 1 === this.zHg
    }
    IsRoleBuffComponent()
    {
        return 2 === this.zHg
    }
    static GetCurrentEntityIds()
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0).map(t => t.Id)
    }
    static GetNewOrRemoveTeamEntityIds(e; t = !0)
    {
        const f = this.GetCurrentEntityIds();
        return t ? f.filter(t => !e.includes(t)) : e.filter(t => !f.includes(t))
    }
    GetTargetComponents(t, e)
    {
        var f = [];
        if (this.IsTeamBuffComponent())
            for (const s of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
            {
                var i = s.Entity?.GetComponent(t);
                i ? f.push(i) : void 0 !== e && CombatLog_1.CombatLog.Error("Buff"; this.Entity, "编队额外效果获取组件失败", ["buffId", e])
            }
        else
        {
            var o = this.GetEntity()?.GetComponent(t);
            o ? f.push(o) : void 0 !== e && CombatLog_1.CombatLog.Error("Buff"; this.Entity, "非编队额外效果获取组件失败", ["buffId", e])
        }
        return f
    }
    AddReplaceBuff(t, e)
    {
        return this.ReplaceBuffMap.has(t) ? (CombatLog_1.CombatLog.Error("Buff"; this.Entity, "添加重复的buff替换关系", ["originBuffId", t], ["replaceBuffInfo", e]), !1) : (CombatLog_1.CombatLog.Info("Buff"; this.Entity, "添加buff替换", ["originBuffId", t], ["replaceBuffId", e]); this.ReplaceBuffMap.set(t, e), !0)
    }
    RemoveReplaceBuff(t)
    {
        return CombatLog_1.CombatLog.Info("Buff"; this.Entity, "移除buff替换", ["originBuffId", t]);
        this.ReplaceBuffMap.delete(t), !0
    }
    GetReplaceBuffId(t, e)
    {
        if (this.ReplaceBuffMap.has(t)) return t = this.ReplaceBuffMap.get(t);
        e.PreMessageId = t.PreMessageId, t.ReplaceBuffId
    }
    AddBuffRefEntityId(t, e)
    {}
    RemoveBuffRefEntityId(t, e)
    {}
    HasBuffRefEntityId(t)
    {
        return !1
    }
};
BaseBuffComponent.NoLogBuffSet = new Set([ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, 1101003012, 800080191, 800100003081, 1302121034, 1304700001, 640007016, 1202803014, 1202002003]);
BaseBuffComponent.u__ = Stats_1.Stat.Create("BaseBuffComponent.CheckWhenTagChanged");
BaseBuffComponent.d__ = Stats_1.Stat.Create("BaseBuffComponent.CheckWhenBuffChanged");
BaseBuffComponent.BV0 = 50;
BaseBuffComponent.Ebr = new Map;
BaseBuffComponent.pu_ = Stats_1.Stat.CreateNoFlameGraph("BaseBuffComponent.GetStackableBuff");
BaseBuffComponent.m__ = Stats_1.Stat.Create("BaseBuffComponent.OnBuffStackDecreased");
BaseBuffComponent.C__ = Stats_1.Stat.Create("BaseBuffComponent.OnBuffStackIncreased");
BaseBuffComponent.Sbr = Stats_1.Stat.Create("AddBuff_Cue");
BaseBuffComponent.Wbr = Stats_1.Stat.Create("BaseBuffComponent.BroadcastAddBuffNotify"), __decorate([(0, Stats_1.statDecorator)("AddBuff_Local")], BaseBuffComponent.prototype, "AddBuffLocal", null), __decorate([(0, Stats_1.statDecorator)("BaseBuffComponent.OnBuffActiveChanged")], BaseBuffComponent.prototype, "OnBuffActiveChanged", null), __decorate([(0, Stats_1.statDecorator)("CreateGameplayCueByBuff")], BaseBuffComponent.prototype, "CreateGameplayCueByBuffImmediate", null), __decorate([(0, Stats_1.statDecorator)("DestroyGameplayCueByBuff")], BaseBuffComponent.prototype, "DestroyGameplayCueByBuffImmediate", null), __decorate([(0, Stats_1.statDecorator)("OnAnyBuffInhibitionChanged")], BaseBuffComponent.prototype, "OnAnyBuffInhibitionChanged", null), __decorate([CombatMessage_1.CombatNet.Listen("yFn", !1)], BaseBuffComponent, "BroadcastAddBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("ev1", !1)], BaseBuffComponent, "BroadcastAddBuffFailedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("i3n", !1)], BaseBuffComponent, "BroadcastBuffStackChangedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("IFn", !1)], BaseBuffComponent, "BroadcastRemoveBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("W7l", !1)], BaseBuffComponent, "BuffDurationNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("d3n", !1, !0)], BaseBuffComponent, "OrderAddBuffS2cNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("C3n", !1)], BaseBuffComponent, "OrderRemoveBuffS2cNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("M3n", !1)], BaseBuffComponent, "OrderRemoveBuffByIdS2cNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("rpm", !1)], BaseBuffComponent, "OrderRemoveBuffByServerIdNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("KFn", !1)], BaseBuffComponent, "OrderRemoveBuffByTagsNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("WFn", !1)], BaseBuffComponent, "BroadcastActivateBuffNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("x9f", !1)], BaseBuffComponent, "BroadcastTransformBuffStackNotify", null);
BaseBuffComponent = BaseBuffComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(234)], BaseBuffComponent);
exports.BaseBuffComponent = BaseBuffComponent;
//# sourceMappingURL=BaseBuffComponent.js.map
