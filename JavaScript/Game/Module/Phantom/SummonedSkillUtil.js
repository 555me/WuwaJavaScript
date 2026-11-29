"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SummonedSkillUtil = exports.SummonedSkillEndConfig = exports.SummonedSkillConfig = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
SkeletalMeshEffectContext_1 = require("../../Effect/EffectContext/SkeletalMeshEffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ActiveBuffConfigs_1 = require("../../NewWorld/Character/Common/Component/Abilities/Buff/ActiveBuffConfigs");
CharacterBuffController_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterBuffController");
ExtraEffectBaseTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/ExtraEffect/ExtraEffectBaseTypes");
SkillBehaviorMisc_1 = require("../../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorMisc");
CONTEXT = "SummonedSkillUtil";
DISTANCE_CHECK_INTERVAL = 100;
class SummonedSkillConfig
{
    constructor()
    {
        this.SkillId = 0;
        this.Location = new UE.VectorDouble(0, 0, 0);
        this.Rotation = new UE.Rotator(0, 0, 0);
        this.EnableEntity = !0;
        this.SyncHitStop = !1;
        this.HideOnSkillEnd = !0;
        this.HideOnSummonerSkillEnd = !1;
        this.HideOnTagCondition = !1;
        this.Tags = [];
        this.AnyTag = !1;
        this.ReverseTagCondition = !1;
        this.HideOnDistanceCondition = !1;
        this.IgnoreZ = !1;
        this.DistanceComparison = 0;
        this.Distance = 0;
        this.DistanceRangeMin = 0;
        this.DistanceRangeMax = 0;
        this.ReverseDistanceCondition = !1;
        this.HideOnResummon = !1;
        this.BlendOnResummon = !0;
        this.ResummonBlendTime = .2;
        this.SkillEndHideDelay = 0;
        this.StartMaterial = void 0;
        this.StartEffect = void 0;
        this.EndMaterial = void 0;
        this.EndEffect = void 0;
        this.EffectLocationOffset = new UE.Vector(0, 0, 0);
        this.Reason = "SummonedSkillUtil"
    }
}
exports.SummonedSkillConfig = SummonedSkillConfig;
class SummonedSkillEndConfig
{
    constructor()
    {
        this.EndMaterial = void 0;
        this.EndEffect = void 0;
        this.EffectLocationOffset = new UE.Vector(0, 0, 0);
        this.HideDelay = 0;
        this.Reason = "SummonedSkillUtil"
    }
}
exports.SummonedSkillEndConfig = SummonedSkillEndConfig;
class SummonContext
{
    constructor(t, i, e, s, o, r, h, n, a, v)
    {
        this.Config = t;
        this.Entity = i;
        this.Summoner = e;
        this.SummonerSkill = s;
        this.SummonerMessageId = o;
        this.SkillId = r;
        this.Location = h;
        this.Rotation = n;
        this.Target = a;
        this.PreviousSkillId = v;
        this.Actor = this.Entity.GetComponent(3);
        this.Skills = this.Entity.GetComponent(46);
        this.SummonerActor = this.Summoner.GetComponent(1);
        this.Completion = new CustomPromise_1.CustomPromise;
        this.PreviousSkillMessageId = void 0;
        this.Started = !1;
        this.SkillEnded = !1;
        this.SummonerEnded = !1;
        this.TagTriggered = !1;
        this.SkillMessageId = void 0;
        this.HideScheduled = !1;
        this.HideTimer = void 0;
        this.DistanceTimer = void 0;
        this.BlendTime = 0;
        this.BlendElapsed = 0;
        this.StartLocation = void 0;
        this.StartRotation = void 0;
        this.BlendTicker = void 0;
        this.SkillEndCallback = void 0;
        this.SummonerEndCallback = void 0;
        this.SkillStartCallback = void 0;
        this.RemoteSkillStartCallback = void 0;
        this.PauseCallback = void 0;
        this.AnimInstance = void 0;
        this.MontageStartedCallback = void 0;
        this.PresentationRenderComp = void 0;
        this.MaterialHandle = 0;
        this.EndMaterialCallback = void 0;
        this.EndMaterialCompletion = void 0;
        this.EffectHandle = 0;
        this.PreparedEffectHandle = 0;
        this.PreparedEffectCompletion = void 0;
        this.PendingActorComp = void 0;
        this.PendingActorHandle = void 0;
        this.EntityEnableBeforeStart = void 0;
        this.EntityEnableDuringStart = void 0;
        this.EndPresentationStarted = !1;
        this.DebugHideReason = "";
        this.HitStopBuffComp = void 0;
        this.HitStopBuffHandle = ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        this.HitStopDeathCallback = void 0;
        this.RemoveCallback = void 0;
        this.LeaveCallback = void 0;
        this.TagCallback = void 0;
        this.Tags = [...t.Tags]
    }
}
class SummonedSkillUtil
{
    static UseSummonedSkill(t, i, e; s = void 0; o = void 0)
    {
        var r, h, n;
        return !(!t.Valid || !i.Valid || (n = i.GetComponent(3); r = i.GetComponent(46); h = t.GetComponent(1), !(n && r && h && (n.IsAutonomousProxy || r.GetSkillInfo(e.SkillId)?.AutonomouslyBySimulate))) || (h = this.tIl.get(i); n = new SummonContext(
        {
            ...e
        }, i, t, o, o?.MNc, e.SkillId, e.Location, e.Rotation, s, h?.SkillId ?? e.SkillId); this.Qwa(n, h); this.LhE(n, h), 0))
    }
    static EndSummonedSkill(t, i, e)
    {
        var s, o, r, h, n;
        return !(!t.Valid || !i.Valid || (h = i.GetComponent(3); n = i.GetComponent(46); s = t.GetComponent(1), !(h && n && s)) || (s = n.CurrentSkill; o = this.tIl.get(i); r = s?.SkillId ?? o?.SkillId ?? 0, !h.IsAutonomousProxy && !n.GetSkillInfo(r)?.AutonomouslyBySimulate) || (h = {
            ...new SummonedSkillConfig,
            SkillId: r,
            EnableEntity: !1,
            HideOnSkillEnd: !1,
            SkillEndHideDelay: Math.max(0, e.HideDelay),
            EndMaterial: e.EndMaterial,
            EndEffect: e.EndEffect,
            EffectLocationOffset: e.EffectLocationOffset,
            Reason: e.Reason
        }, (n = new SummonContext(h, i, t, void 0, void 0, r, h.Location, h.Rotation, void 0, r)).SkillMessageId = s?.MNc ?? o?.SkillMessageId; n.SkillEnded = !0; this.Qwa(n, o, !0); this.__E(n, o), 0))
    }
    static Qwa(e, t; i = !1)
    {
        t && (e.PendingActorComp = t.PendingActorComp; e.PendingActorHandle = t.PendingActorHandle; e.EntityEnableBeforeStart = t.EntityEnableBeforeStart; e.EntityEnableDuringStart = t.EntityEnableDuringStart; t.PendingActorComp = void 0; t.PendingActorHandle = void 0; t.EntityEnableBeforeStart = void 0; t.EntityEnableDuringStart = void 0);
        this.tIl.set(e.Entity, e);
        e.RemoveCallback = (t, i) =>
        {
            i.Entity !== e.Entity && i.Entity !== e.Summoner || this.RhE(e)
        };
        e.LeaveCallback = () => this.RhE(e);
        e.PauseCallback = t =>
        {
            this.whE(e.HideTimer, t);
            this.whE(e.DistanceTimer, t)
        }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, e.RemoveCallback), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DoLeaveLevel, e.LeaveCallback), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetGamePaused, e.PauseCallback), t && (t.EndPresentationStarted && !i && this.u_E(e), i && (e.PresentationRenderComp = t.PresentationRenderComp; e.MaterialHandle = t.MaterialHandle; e.EffectHandle = t.EffectHandle; e.EndPresentationStarted = t.EndPresentationStarted; t.MaterialHandle = 0; t.EffectHandle = 0); this.RhE(t))
    }
    static async __E(i, t)
    {
        try
        {
            var e;
            this.PhE(i) && i.Entity.Valid && i.Summoner.Valid ? (i.Skills.StopSkillsByIds([i.SkillId, t?.SkillId ?? i.SkillId], i.Config.Reason + ".EndSkill"), t && (await t.Completion.Promise; i.PreviousSkillId = t.Started ? t.SkillId : t.PreviousSkillId; i.PreviousSkillMessageId = t.Started ? t.SkillMessageId : t.PreviousSkillMessageId, void 0 !== i.PreviousSkillMessageId) && this.PhE(i) && i.Entity.Valid && i.Summoner.Valid && (e = i.Skills.GetSkill(i.PreviousSkillId))?.Active && e.MNc === i.PreviousSkillMessageId && (i.SkillId = i.PreviousSkillId; i.SkillMessageId = i.PreviousSkillMessageId), !(this.PhE(i) && i.Entity.Valid && i.Summoner.Valid) || this.FhE(i) ? this.RhE(i) : (this.c_E(i), i.Skills.StopSkillsByIds([i.SkillId], i.Config.Reason + ".EndSkill"); this.PhE(i) && (this.FhE(i) ? this.RhE(i) : (i.EntityEnableBeforeStart = void 0; i.EntityEnableDuringStart = void 0, i.Entity.Active ? (i.Started = !0; this.XhE(i, "主动结束伴生物技能"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, i.Config.Reason + ".执行成功", ["伴生物Id", i.Entity.Id], ["召唤者Id", i.Summoner.Id], ["技能Id", i.SkillId], ["延迟隐藏时间", i.Config.SkillEndHideDelay])) : (this.RhE(i); this.tIl.has(i.Entity) || this.FhE(i) || ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, !1, i.Config.Reason, !0)))))) : this.RhE(i)
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 117, i.Config.Reason + ".结束技能异常", t instanceof Error ? t : new Error(String(t)), ["伴生物Id", i.Entity.Id], ["技能Id", i.SkillId]);
            this.RhE(i)
        }
        finally
        {
            i.Completion.SetResult(void 0)
        }
    }
    static PhE(t)
    {
        return this.tIl.get(t.Entity) === t
    }
    static async LhE(i, t)
    {
        try
        {
            if (t && (await t.Completion.Promise; i.PreviousSkillId = t.Started ? t.SkillId : t.PreviousSkillId; i.PreviousSkillMessageId = t.Started ? t.SkillMessageId : t.PreviousSkillMessageId); this.PhE(i) && i.Entity.Valid && i.Summoner.Valid)
            {
                var e = i.Config;
                s = i.Actor;
                o = i.Skills;
                r = (o.CurrentSkill?.Active && (i.PreviousSkillId = o.CurrentSkill.SkillId; i.PreviousSkillMessageId = o.CurrentSkill.MNc); o.GetSkill(i.PreviousSkillId)?.Active || o.GetSkill(i.SkillId)?.Active);
                h = !r || e.HideOnResummon || void 0 !== i.PendingActorHandle;
                if (this.bhE(i, "开始召唤", `连续召唤=${r}, 播放开始表现=` + h), (!h || !s.Actor.bHidden && !i.Entity.HasDisableKey(2) || this.u_E(i)) && (i.StartLocation = s.ActorLocation; i.StartRotation = s.ActorRotation; i.BlendTime = r && !e.HideOnResummon && e.BlendOnResummon ? Math.max(0, e.ResummonBlendTime) : 0, o.StopSkillsByIds([i.PreviousSkillId, i.SkillId], CONTEXT + ".RestartSummonSkill"); this.PhE(i)))
                {
                    if (0 < i.BlendTime)
                    {
                        const _ = i.BlendTime;
                        i.AnimInstance = o.GetMainAnimInstance(), i.AnimInstance?.ForceSetCurrentMontageBlendTime(_);
                        i.MontageStartedCallback = () =>
                        {
                            this.PhE(i) && !i.SkillEnded && (i.AnimInstance?.ForceSetCurrentMontageBlendTime(_); this.AhE(i))
                        }, i.AnimInstance?.OnMontageStarted.Add(i.MontageStartedCallback)
                    }
                    if (r && e.HideOnResummon)
                    {
                        if (!this.PhE(i) || !i.Entity.Valid || !i.Summoner.Valid || o.CurrentSkill?.Active || o.GetSkill(i.SkillId)?.Active) return void this.RhE(i);
                        if (this.d_E(i, !0), !this.u_E(i)) return;
                        if (this.BhE(i, !1, CONTEXT + ".ResummonHide"), !this.PhE(i)) return;
                        i.EffectHandle = 0;
                        this.xhE(i);
                        i.EndPresentationStarted = !1
                    }
                    if (e.EnableEntity && this.BhE(i, !0, CONTEXT); this.PhE(i))
                        if (i.BlendTime <= 0 && !i.Location.Equals(Vector_1.Vector.ZeroVectorDouble, MathCommon_1.MathCommon.KindaSmallNumber) && s.SetActorLocationAndRotation(i.Location, i.Rotation, CONTEXT, !1), h && await this.khE(i); this.PhE(i) && i.Entity.Valid && i.Summoner.Valid && i.Entity.Active)
                            if (this.GhE(i); this.OhE(i), !this.PhE(i) || i.SkillEnded) this.RhE(i);
                            else
                            {
                                var n = await o.BeginSkillAsync(i.SkillId,
                                {
                                    Target: i.Target,
                                    Reason: CONTEXT + ".UseSummonSkill"
                                });
                                if ((i.Started = n) && (i.SkillMessageId ??= o.GetSkill(i.SkillId)?.MNc); this.PhE(i))
                                    if (n)
                                    {
                                        if (!this.qhE(i) || this.FhE(i)) this.RhE(i);
                                        else if (i.SkillEnded || o.GetSkill(i.SkillId)?.Active || this.NhE(i); this.PhE(i))
                                        {
                                            var a = i.SummonerSkill;
                                            if (!a || a.Active && a.MNc === i.SummonerMessageId || this.VhE(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, e.Reason + ".执行成功", ["伴生物Id", i.Entity.Id], ["召唤者Id", i.Summoner.Id], ["技能Id", i.SkillId], ["技能消息Id", i.SkillMessageId]), i.SkillEnded || i.EndPresentationStarted || !h || this.UhE(i, !1); this.PhE(i))
                                                if (void 0 !== i.PendingActorHandle && (i.SkillEnded || i.EndPresentationStarted)) this.RhE(i);
                                                else if (i.EntityEnableBeforeStart = void 0; i.EntityEnableDuringStart = void 0; this.DhE(i); this.PhE(i))
                                            {
                                                if (i.HideScheduled && this.HhE(i), !i.SkillEnded && 0 < i.BlendTime && !i.Location.Equals(Vector_1.Vector.ZeroVectorDouble, MathCommon_1.MathCommon.KindaSmallNumber) && (i.BlendTicker = TickSystem_1.TickSystem.Add(t => this.jhE(i, t), CONTEXT + ".Blend")), !i.SkillEnded && e.HideOnTagCondition && 0 < i.Tags.length)
                                                {
                                                    i.TagCallback = () => this.$hE(i);
                                                    var v = i.Entity.GetComponent(229);
                                                    for (const d of i.Tags) v?.AddTagAddOrRemoveListener(d, i.TagCallback);
                                                    this.$hE(i)
                                                }
                                                this.PhE(i) && !i.SkillEnded && e.HideOnDistanceCondition && !i.HideScheduled && (this.Yqr(i), !this.PhE(i) || i.HideScheduled || i.SkillEnded || (i.DistanceTimer = TimerSystem_1.TimerSystem.Forever(() => this.Yqr(i), DISTANCE_CHECK_INTERVAL, 1, void 0, CONTEXT + ".Distance"); this.whE(i.DistanceTimer, TickSystem_1.TickSystem.IsSetPaused)))
                                            }
                                        }
                                    }
                                else this.WhE(i, "技能释放失败", "BeginSkillAsync返回失败");
                                this.RhE(i)
                            }
                    else this.RhE(i)
                }
            }
            else this.RhE(i)
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 117, CONTEXT + ".技能释放异常", t instanceof Error ? t : new Error(String(t)), ["伴生物Id", i.Entity.Id], ["召唤者Id", i.Summoner.Id], ["技能Id", i.SkillId]);
            this.RhE(i)
        }
        finally
        {
            i.Completion.SetResult(void 0)
        }
    }
    static u_E(t)
    {
        if (!this.PhE(t)) return !1;
        if (void 0 === t.PendingActorHandle)
        {
            var i;
            e = t.Actor;
            if (t.PendingActorHandle = e.DisableActor(CONTEXT + ".WaitSkillStart"); t.PendingActorComp = e, !this.PhE(t)) return (i = this.tIl.get(t.Entity)) && void 0 === i.PendingActorHandle && (i.PendingActorComp = e; i.PendingActorHandle = t.PendingActorHandle; t.PendingActorComp = void 0; t.PendingActorHandle = void 0);
            this.DhE(t), !1
        }
        return !0
    }
    static BhE(t, i, e)
    {
        this.PhE(t) && (t.EntityEnableBeforeStart ??= !t.Entity.HasDisableKey(2); t.EntityEnableDuringStart = i, ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t.Entity, i, e, !0))
    }
    static DhE(t)
    {
        var i = t.PendingActorComp;
        e = t.PendingActorHandle;
        t.PendingActorComp = void 0;
        t.PendingActorHandle = void 0, i?.Valid && void 0 !== e && i.EnableActor(e)
    }
    static async khE(t)
    {
        var i = t.Config.StartEffect?.ToAssetPathName();
        if (i && "None" !== i)
        {
            var e = t.Actor;
            s = e.SkeletalMesh;
            if (s?.IsValid())
            {
                const r = new CustomPromise_1.CustomPromise;
                t.PreparedEffectCompletion = r;
                var o = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(t.Entity.Id);
                o.SkeletalMeshComp = s;
                t.PreparedEffectHandle = EffectSystem_1.EffectSystem.SpawnEffect(s; this.KhE(t, s); e.GetReplaceEffect(i) ?? i, CONTEXT + ".PrepareStartEffect", o, 3, void 0; t =>
                {
                    r.SetResult(5 === t)
                }, void 0, !0, !0);
                this.PhE(t) ? (EffectSystem_1.EffectSystem.IsValid(t.PreparedEffectHandle) || r.SetResult(!1); s = await r.Promise; t.PreparedEffectCompletion = void 0; this.PhE(t) && !s && (this.WhE(t, "出生特效准备失败", i); this.xhE(t))) : this.xhE(t)
            }
        }
    }
    static OhE(i)
    {
        var t, e, s, o;
        i.Config.SyncHitStop && (t = i.Entity.GetComponent(193); e = i.Summoner.GetComponent(193), i.Entity !== i.Summoner && t?.Valid && e?.Valid && i.Entity.GetComponent(201)?.Valid && i.Summoner.GetComponent(201)?.Valid ? t.BuffEffectManager?.FilterFirstById(85) || e.BuffEffectManager?.FilterFirstById(85) ? this.WhE(i, "跳过顿帧同步", "伴生物或召唤者已持有85号效果，保留原同步关系") : ((s = CharacterBuffController_1.default.CreateDynamicBuffRef()).Desc = CONTEXT + ".HitStopSync"; s.OnlyLocalAdd = !0; s.HasBuffEffect = !0, (o = new ExtraEffectBaseTypes_1.ExtraEffectParameters).ExtraEffectId = 85, s.EffectInfos.push(o); i.HitStopBuffHandle = t.AddBuffInner(ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, s, e.CreatureDataId, ActiveBuffConfigs_1.DEFAULT_BUFF_LEVEL, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, ActiveBuffConfigs_1.USE_INTERNAL_DURATION, void 0, ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID, s.Desc, !1, !0, !1, void 0); i.HitStopBuffComp = t, !this.PhE(i) || i.SkillEnded ? this.QhE(i) : i.HitStopBuffHandle === ActiveBuffConfigs_1.INVALID_BUFF_HANDLE ? (i.HitStopBuffComp = void 0; this.WhE(i, "顿帧同步创建失败", "动态Buff未添加成功")) : (i.HitStopDeathCallback = t =>
        {
            t !== i.Entity.Id && t !== i.Summoner.Id || this.QhE(i)
        }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead, i.HitStopDeathCallback))) : this.WhE(i, "跳过顿帧同步", "实体相同或缺少有效的Buff、顿帧组件"))
    }
    static QhE(t)
    {
        t.HitStopDeathCallback && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, t.HitStopDeathCallback); t.HitStopDeathCallback = void 0);
        var i = t.HitStopBuffHandle;
        e = t.HitStopBuffComp;
        t.HitStopBuffHandle = ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        t.HitStopBuffComp = void 0, i !== ActiveBuffConfigs_1.INVALID_BUFF_HANDLE && e?.Valid && e.GetBuffByHandle(i) && e.RemoveBuffByHandle(i, -1, CONTEXT + ".StopHitStopSync")
    }
    static VhE(t)
    {
        t.SkillEnded || t.SummonerEnded || !t.Config.HideOnSummonerSkillEnd || (t.SummonerEnded = !0; this.XhE(t, "召唤者技能结束"))
    }
    static $hE(t)
    {
        var i = t.Entity.GetComponent(229);
        this.PhE(t) && t.Started && !t.SkillEnded && !t.TagTriggered && i && (t.Config.AnyTag ? i.HasAnyTag(t.Tags) : i.HasAllTag(t.Tags)) !== t.Config.ReverseTagCondition && (t.TagTriggered = !0; this.XhE(t, "标签条件满足"))
    }
    static GhE(e)
    {
        e.SkillEndCallback = (t, i) =>
        {
            t === e.Entity.Id && i === e.SkillId && !e.SkillEnded && this.qhE(e) && (this.bhE(e, "伴生物结束事件", "事件技能Id=" + i); this.FhE(e) ? this.RhE(e) : e.Skills.GetSkill(e.SkillId)?.Active || this.NhE(e))
        }, EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.OnSkillEnd, e.SkillEndCallback), e.SummonerSkill && (e.SummonerEndCallback = (t, i) =>
        {
            this.PhE(e) && t === e.Summoner.Id && i === e.SummonerSkill.SkillId && (this.bhE(e, "召唤者结束事件", "事件技能Id=" + i); this.VhE(e))
        }, EventSystem_1.EventSystem.AddWithTarget(e.Summoner, EventDefine_1.EEventName.OnSkillEnd, e.SummonerEndCallback));
        this.c_E(e)
    }
    static c_E(e)
    {
        e.SkillStartCallback = (t, i) => this.YhE(e, t, i);
        e.RemoteSkillStartCallback = (t, i) => this.YhE(e, t, i), EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.CharUseSkill, e.SkillStartCallback), EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.CharUseSkillRemote, e.RemoteSkillStartCallback)
    }
    static YhE(t, i, e)
    {
        i === t.Entity.Id && this.qhE(t) && (this.FhE(t) ? this.RhE(t) : e === t.SkillId && (t.SkillMessageId ??= t.Skills.GetSkill(t.SkillId)?.MNc))
    }
    static FhE(t)
    {
        var i = t.Skills.GetSkill(t.SkillId);
        return void 0 !== t.SkillMessageId && !0 === i?.Active && i.MNc !== t.SkillMessageId || void 0 !== t.Skills.CurrentSkill && t.Skills.CurrentSkill.SkillId !== t.SkillId
    }
    static qhE(t)
    {
        return !(!this.PhE(t) || !(t.Entity.Valid && t.Summoner.Valid && t.Entity.Active) && (this.RhE(t), 1))
    }
    static jhE(t, i)
    {
        this.qhE(t) && (t.BlendElapsed += i / 1e3; i = Math.max(0, Math.min(1, t.BlendElapsed / t.BlendTime)), t.Actor.SetActorLocationAndRotation(UE.KismetMathLibrary.D_VLerp(t.StartLocation, t.Location, i), UE.KismetMathLibrary.RLerp(t.StartRotation, t.Rotation, i, !0), CONTEXT, !1), 1 <= i) && this.zhE(t)
    }
    static zhE(t)
    {
        t.BlendTime = 0, t.BlendTicker && (TickSystem_1.TickSystem.Remove(t.BlendTicker.Id); t.BlendTicker = void 0)
    }
    static Yqr(t)
    {
        var i, e;
        this.qhE(t) && t.Started && !t.SkillEnded && !t.HideScheduled && (e = (i = t.Config).IgnoreZ ? Vector_1.Vector.Dist2D(t.Actor.ActorLocationProxy, t.SummonerActor.ActorLocationProxy) : Vector_1.Vector.Distance(t.Actor.ActorLocationProxy, t.SummonerActor.ActorLocationProxy), (0, SkillBehaviorMisc_1.compare)(i.DistanceComparison, e, i.Distance, i.DistanceRangeMin, i.DistanceRangeMax) !== i.ReverseDistanceCondition) && this.XhE(t, "距离条件满足")
    }
    static JhE(t)
    {
        t.DistanceTimer?.Remove();
        t.DistanceTimer = void 0
    }
    static XhE(t, i)
    {
        this.PhE(t) && !t.HideScheduled && (t.HideScheduled = !0; t.DebugHideReason = i; this.bhE(t, "开始隐藏计时", i); this.JhE(t), t.Started) && this.HhE(t)
    }
    static HhE(t)
    {
        var i, e;
        !t.HideTimer && this.PhE(t) && (i = () =>
        {
            t.HideTimer = void 0;
            this.ZhE(t)
        }; e = 1e3 * t.Config.SkillEndHideDelay; t.HideTimer = e <= 0 ? TimerSystem_1.TimerSystem.Next(i, void 0, CONTEXT + ".Hide") : TimerSystem_1.TimerSystem.Delay(i, Math.max(TimerSystem_1.MIN_TIME, e), void 0, CONTEXT + ".Hide", !1); this.whE(t.HideTimer, TickSystem_1.TickSystem.IsSetPaused))
    }
    static whE(t, i)
    {
        t?.Valid() && t.IsPause() !== i && (i ? t.Pause() : t.Resume())
    }
    static async ZhE(i)
    {
        try
        {
            var t;
            this.qhE(i) && (this.FhE(i) ? this.RhE(i) : (i.SkillEnded = !0; this.elE(i); this.AhE(i); this.zhE(i); this.QhE(i); this.qhE(i) && (i.Skills.StopSkillsByIds([i.SkillId], CONTEXT + ".Hide"); this.qhE(i)) && (this.FhE(i) ? this.RhE(i) : (this.UhE(i, !0), await this.m_E(i) && this.qhE(i) && (this.FhE(i) ? this.RhE(i) : (this.d_E(i, !0); this.PhE(i) && (this.bhE(i, "执行隐藏", i.DebugHideReason); t = i.EffectHandle; i.EffectHandle = 0; this.RhE(i); this.tIl.has(i.Entity) || !i.Entity.Valid || this.FhE(i) ? t && EffectSystem_1.EffectSystem.StopEffectById(t, CONTEXT + ".CancelHide", !0, !0) : ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, !1, CONTEXT + ".Hide", !0))))))))
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 117, CONTEXT + ".退场异常", t instanceof Error ? t : new Error(String(t)), ["伴生物Id", i.Entity.Id], ["技能Id", i.SkillId]);
            this.RhE(i)
        }
    }
    static KhE(t, i)
    {
        i = i.D_K2_GetComponentToWorld();
        t = UE.KismetMathLibrary.Conv_VectorToVectorDouble(t.Config.EffectLocationOffset);
        return i.SetLocation(i.TransformPosition(t)), i
    }
    static UhE(i, e)
    {
        if (this.PhE(i) && i.Entity.Valid)
        {
            this.bhE(i, e ? "播放退场表现" : "播放出生表现", i.DebugHideReason);
            var t = e ? 0 : i.PreparedEffectHandle;
            if (e || (i.PreparedEffectHandle = 0); i.EndPresentationStarted = e; this.xhE(i); i.EffectHandle = t; this.PhE(i))
            {
                t = i.Config;
                t = e ? t.EndMaterial : t.StartMaterial;
                try
                {
                    var s = i.Actor;
                    o = s.SkeletalMesh;
                    i.PresentationRenderComp = s.Actor.CharRenderingComponent, t?.IsValid() && (!e || 1 !== t.DataType && 2 !== t.DataType ? i.MaterialHandle = i.PresentationRenderComp?.AddMaterialControllerDataWithAnimObject(t, o) ?? 0 : this.WhE(i, "结束材质配置错误", "EndMaterial需使用Timeline类型，Runtime/Manual不会自动结束，本轮跳过结束材质"));
                    this.PhE(i) ? e || this.d_E(i, !1) : this.xhE(i)
                }
                catch (t)
                {
                    Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 117, CONTEXT + ".播放材质失败", t instanceof Error ? t : new Error(String(t)), ["伴生物Id", i.Entity.Id], ["技能Id", i.SkillId], ["结束表现", e])
                }
            }
            else this.xhE(i)
        }
    }
    static d_E(i, e)
    {
        if (this.PhE(i) && i.Entity.Valid)
        {
            var s = (e ? i.Config.EndEffect : i.Config.StartEffect)?.ToAssetPathName();
            try
            {
                var t, o;
                r = i.Actor;
                h = r.SkeletalMesh;
                h?.IsValid() && s && "None" !== s && ((t = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(i.Entity.Id)).SkeletalMeshComp = h; o = r.GetReplaceEffect(s) ?? s; i.EffectHandle = e ? EffectSystem_1.EffectSystem.SpawnUnloopedEffect(h; this.KhE(i, h), o, CONTEXT, t, 3, void 0, void 0, void 0, !1, !0) : i.EffectHandle; this.PhE(i) ? i.EffectHandle && EffectSystem_1.EffectSystem.IsValid(i.EffectHandle) && (e || (EffectSystem_1.EffectSystem.ReplayEffect(i.EffectHandle, CONTEXT + ".StartPresentation"; this.KhE(i, h)), EffectSystem_1.EffectSystem.GetEffectActor(i.EffectHandle)?.K2_AttachToComponent(h, FNameUtil_1.FNameUtil.NONE, 1, 1, 1, !1)), EffectSystem_1.EffectSystem.ForceCheckPendingInit(i.EffectHandle)) : this.xhE(i))
            }
            catch (t)
            {
                Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 117, CONTEXT + ".播放特效失败", t instanceof Error ? t : new Error(String(t)), ["伴生物Id", i.Entity.Id], ["技能Id", i.SkillId], ["结束表现", e], ["特效", s])
            }
        }
    }
    static m_E(i)
    {
        if (!this.PhE(i)) return Promise.resolve(!1);
        var t = i.PresentationRenderComp;
        const e = i.MaterialHandle;
        if (e <= 0 || !t?.IsValid() || !i.Entity.Active || i.Actor.Actor.bHidden) return Promise.resolve(!0);
        const s = new CustomPromise_1.CustomPromise;
        return i.EndMaterialCompletion = s;
        i.EndMaterialCallback = t =>
        {
            t === e && i.EndMaterialCompletion === s && (this.g_E(i); i.MaterialHandle = 0; i.EndMaterialCompletion = void 0; s.SetResult(!0))
        }, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnRemoveMaterialController, i.EndMaterialCallback), t.IsMaterialControllerDataValid(e) || i.EndMaterialCallback?.(e), s.Promise
    }
    static g_E(t)
    {
        t.EndMaterialCallback && t.PresentationRenderComp && EventSystem_1.EventSystem.RemoveWithTarget(t.PresentationRenderComp, EventDefine_1.EEventName.OnRemoveMaterialController, t.EndMaterialCallback);
        t.EndMaterialCallback = void 0
    }
    static xhE(t)
    {
        var i = t.EndMaterialCompletion;
        e = (t.EndMaterialCompletion = void 0; this.g_E(t), t.PreparedEffectCompletion);
        s = (t.PreparedEffectCompletion = void 0, t.PreparedEffectHandle);
        t.PreparedEffectHandle = 0, s && EffectSystem_1.EffectSystem.StopEffectById(s, CONTEXT + ".ClearPreparedEffect", !0, !0), t.MaterialHandle && (t.PresentationRenderComp?.IsValid() && t.PresentationRenderComp.RemoveMaterialControllerData(t.MaterialHandle); t.MaterialHandle = 0);
        t.PresentationRenderComp = void 0, t.EffectHandle && (EffectSystem_1.EffectSystem.StopEffectById(t.EffectHandle, CONTEXT + ".ClearPresentation", !0, !0); t.EffectHandle = 0), e?.SetResult(!1), i?.SetResult(!1)
    }
    static NhE(t)
    {
        t.SkillEnded = !0;
        this.QhE(t);
        this.zhE(t), t.Config.HideOnSkillEnd && this.XhE(t, "伴生物技能结束");
        this.elE(t);
        this.AhE(t), t.HideScheduled || this.RhE(t)
    }
    static bhE(t, i, e)
    {
        var s = t.Skills.GetSkill(t.SkillId);
        o = t.Config;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, CONTEXT + ".生命周期诊断", ["阶段", i], ["原因", e], ["伴生物Id", t.Entity.Id], ["技能Id", t.SkillId], ["本轮技能消息Id", t.SkillMessageId], ["当前技能消息Id", s?.MNc], ["技能激活", s?.Active], ["本轮召唤者消息Id", t.SummonerMessageId], ["当前召唤者消息Id", t.SummonerSkill?.MNc], ["召唤者技能激活", t.SummonerSkill?.Active], ["当前轮";
this.PhE(t)], ["技能已结束", t.SkillEnded], ["已安排隐藏", t.HideScheduled], ["伴生物结束隐藏", o.HideOnSkillEnd], ["召唤者结束隐藏", o.HideOnSummonerSkillEnd], ["标签隐藏", o.HideOnTagCondition], ["距离隐藏", o.HideOnDistanceCondition], ["先隐藏", o.HideOnResummon], ["隐藏延迟秒", o.SkillEndHideDelay], ["等待显现句柄", t.PendingActorHandle], ["材质句柄", t.MaterialHandle], ["特效句柄", t.EffectHandle])
    }
    static AhE(t)
    {
        t.MontageStartedCallback && (t.AnimInstance?.OnMontageStarted.Remove(t.MontageStartedCallback); t.MontageStartedCallback = void 0)
    }
    static elE(t)
    {
        if (t.SkillEndCallback && (EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.OnSkillEnd, t.SkillEndCallback); t.SkillEndCallback = void 0), t.SummonerEndCallback && (EventSystem_1.EventSystem.RemoveWithTarget(t.Summoner, EventDefine_1.EEventName.OnSkillEnd, t.SummonerEndCallback); t.SummonerEndCallback = void 0); this.JhE(t), t.TagCallback)
        {
            var i = t.Entity.GetComponent(229);
            for (const e of t.Tags) i?.RemoveTagAddOrRemoveListener(e, t.TagCallback);
            t.TagCallback = void 0
        }
    }
    static WhE(t, i, e)
    {
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, t.Config.Reason + "." + i, ["伴生物Id", t.Entity.Id], ["召唤者Id", t.Summoner.Id], ["技能Id", t.SkillId], ["技能消息Id", t.SkillMessageId], ["原因", e])
    }
    static RhE(t)
    {
        t.HideTimer && this.bhE(t, "取消隐藏计时", t.DebugHideReason);
        var i = this.PhE(t);
        e = (i && this.tIl.delete(t.Entity); this.elE(t); this.AhE(t), t.RemoveCallback && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, t.RemoveCallback); t.RemoveCallback = void 0), t.LeaveCallback && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, t.LeaveCallback); t.LeaveCallback = void 0), t.SkillStartCallback && (EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharUseSkill, t.SkillStartCallback); t.SkillStartCallback = void 0), t.RemoteSkillStartCallback && (EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharUseSkillRemote, t.RemoteSkillStartCallback); t.RemoteSkillStartCallback = void 0), t.PauseCallback && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetGamePaused, t.PauseCallback); t.PauseCallback = void 0), t.HideTimer?.Remove(); t.HideTimer = void 0; this.zhE(t), t.EntityEnableBeforeStart);
        s = t.EntityEnableDuringStart;
        t.EntityEnableBeforeStart = void 0;
        t.EntityEnableDuringStart = void 0, i && void 0 !== e && void 0 !== s && t.Entity.Valid && !this.tIl.has(t.Entity) && !t.Entity.HasDisableKey(2) === s && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t.Entity, e, CONTEXT + ".CancelStart", !0);
        this.DhE(t);
        this.QhE(t);
        this.xhE(t)
    }
}(exports.SummonedSkillUtil = SummonedSkillUtil).tIl = new Map;
//# sourceMappingURL=SummonedSkillUtil.js.map
