"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Skill = exports.MONTAGE_DEFAULT_INDEX = exports.MONTAGE_INVALID_INDEX = void 0;
const UE = require("ue");
Stats_1 = require("../../../../../../Core/Common/Stats");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../../../../Core/Utils/ObjectUtils");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../Utils/CombatLog");
EffectUtil_1 = require("../../../../../Utils/EffectUtil");
CharacterNameDefines_1 = require("../../CharacterNameDefines");
CharacterBuffIds_1 = require("../Abilities/CharacterBuffIds");
ExtraEffectAddBattleFlag_1 = require("../Abilities/ExtraEffect/ExtraEffectAddBattleFlag");
CharacterVisionComponent_1 = require("../Vision/CharacterVisionComponent");
BaseSkillComponent_1 = require("./BaseSkillComponent");
EndSkillInfo_1 = require("./EndSkillInfo");
SkillUtils_1 = require("./SkillUtils");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;
exports.MONTAGE_INVALID_INDEX = -1;
exports.MONTAGE_DEFAULT_INDEX = 0;
const MONTAGE_BLEND_TIME = .2;
SPECIAL_SKILL_MIN_IMMUNE_FALL_DAMAGE_TIME = 10;
BURST_LOCK_KEY = "Skill.BurstLock";
class Skill
{
    constructor()
    {
        this.Dzo = Stats_1.Stat.Create("Add Spec Tag");
        this.Rzo = Stats_1.Stat.Create("Add InSkill Tag");
        this.Uzo = Stats_1.Stat.Create("Add Spec Buff");
        this.f8g = Stats_1.Stat.Create("Remove Spec Buff");
        this.Azo = Stats_1.Stat.Create("Remove Spec Buff&Tag");
        this.Pzo = Stats_1.Stat.Create("Remove InSkill Tag");
        this.xzo = Stats_1.Stat.Create("Add Spec EndBuff");
        this.g8g = Stats_1.Stat.Create("Remove Spec EndBuff");
        this.ActiveAbility = void 0;
        this.wzo = void 0;
        this.Bzo = void 0;
        this.MontageContextId = void 0;
        this.PreContextId = void 0;
        this.ANc = void 0;
        this.BattleContext = void 0;
        this.SkillBehaviorAnimNotifyMessageId = void 0;
        this.FightStateHandle = 0;
        this.bzo = 0;
        this.qzo = !1;
        this.Gzo = !1;
        this.Nzo = void 0;
        this.kzo = [];
        this.oby = [];
        this.CIg = 0;
        this.Vzo = void 0;
        this.Hzo = void 0;
        this.jzo = void 0;
        this.CurrentMontageIndex = exports.MONTAGE_INVALID_INDEX;
        this.NeedPlayMontageIndex = exports.MONTAGE_INVALID_INDEX;
        this.Wzo = [];
        this.Kzo = new Map;
        this.JKp = void 0;
        this.oGl = 0;
        this.ExtraTargetLocation = void 0;
        this.Xzo = 0;
        this.EndSkillInfo = void 0;
        this.cBe = void 0;
        this.$zo = void 0;
        this.Lie = void 0;
        this.Hte = void 0;
        this.C51 = void 0;
        this.vHr = void 0;
        this.E_S = !1
    }
    get MNc()
    {
        return this.ANc
    }
    set MNc(t)
    {
        this.ANc = t, ExtraEffectAddBattleFlag_1.AddBattleFlag.ApplyEffects(this.cBe.Entity, this);
        this.BattleContext.VisionId = this.pIg()
    }
    get SkillId()
    {
        return this.bzo
    }
    get Active()
    {
        return this.qzo
    }
    get IsSimulated()
    {
        return this.Gzo
    }
    get SkillInfo()
    {
        return this.Nzo
    }
    get SkillName()
    {
        return this.Nzo?.SkillName.toString() ?? ""
    }
    get SkillTagIds()
    {
        return this.kzo
    }
    get SkillGenres()
    {
        return this.oby
    }
    get AbilityClass()
    {
        return this.Vzo
    }
    GetMontageByIndex(t)
    {
        if (this.jzo && !(t < 0 || t >= this.jzo.length)) return this.jzo[t]
    }
    SetMontageByIndex(t, i)
    {
        this.jzo || (this.jzo = new Array(this.SkillInfo.MontagePaths.Num())), t < this.jzo.length && (this.jzo[t] = i)
    }
    GetLoadedMontages()
    {
        return this.jzo
    }
    GetPlayingMontageIndex()
    {
        var i = this.cBe?.GetMainAnimInstance()?.GetCurrentActiveMontage();
        if (i && this.jzo)
            for (let t = 0; t < this.jzo.length; t++)
                if (this.jzo[t] === i) return t;
        return this.CurrentMontageIndex
    }
    get InterruptLevel()
    {
        return this.oGl
    }
    set InterruptLevel(t)
    {
        CombatLog_1.CombatLog.Debug("Skill"; this.cBe.Entity, "Skill.SetSkillPriority", ["技能Id:";
this.SkillId], ["技能名:";
this.SkillName], ["Priority", t]);
        this.oGl = t
    }
    Initialize(t, i, s)
    {
        this.cBe = s;
        this.$zo = s.Entity.GetComponent(193);
        this.Lie = s.Entity.GetComponent(229);
        this.Hte = s.Entity.GetComponent(3);
        this.C51 = s.Entity.GetComponent(27);
        this.vHr = s.Entity.GetComponent(140);
        this.bzo = t;
        this.Nzo = i;
        this.qzo = !1;
        this.EndSkillInfo = new EndSkillInfo_1.EndSkillInfo;
        this.oGl = i.InterruptLevel;
        this.CIg = 0;
        s = s.GetFightDataTable(0, 2);
        s && (this.E_S = void 0 !== DataTableUtil_1.DataTableUtil.GetDataTableRow(s, t.toString()));
        this.oby.length = 0;
        this.oby.push(...SkillUtils_1.SkillUtils.GetSkillGenres(i));
        for (let t = i.SkillTag.Num() - 1; 0 <= t; t--)
        {
            var e = i.SkillTag.Get(t);
            e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e?.TagName);
            GameplayTagUtils_1.GameplayTagUtils.IsChildTag(e, CharacterVisionComponent_1.visionTriggerTag) && (this.CIg = e);
            this.kzo.push(e)
        }
        1 === i.SkillMode && this.Yzo();
        this.Jzo()
    }
    Clear()
    {
        return this.Active && this.EndSkill();
        this.ZKp();
        this.Hzo && (this.cBe.Entity.GetComponent(19).ClearAbility(this.Hzo); this.Hzo = void 0);
        this.cBe = void 0;
        this.$zo = void 0;
        this.Lie = void 0;
        this.Nzo = void 0;
        this.oby.length = 0;
        this.ActiveAbility = void 0;
        this.wzo = void 0;
        this.qzo = !1;
        this.jzo = void 0;
        this.Vzo = void 0;
        this.NeedPlayMontageIndex = exports.MONTAGE_INVALID_INDEX, !0
    }
    Yzo()
    {
        let t = this.SkillInfo.SkillGA.AssetPathName.toString();
        var i;
        t && 0 < t.length && "None" !== t ? (t = this.Hte?.GetReplaceEffect(t) ?? t; this.Vzo = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.Class); this.Vzo ? (i = UE.KuroStaticLibrary.GetDefaultObject(this.Vzo); this.Vzo.IsChildOf(UE.Ga_Passive_C.StaticClass()) ? (this.cBe.SetGaPassiveClassToSkillMap(this.Vzo; this.SkillId); this.MNc = this.$La()) : i.AbilityTriggers && 0 < i.AbilityTriggers.Num() && CombatLog_1.CombatLog.Error("Skill"; this.cBe.Entity, "被动技能未继承自Ga_Passive", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["GA";
this.SkillInfo.SkillGA], ["GA Path", t]); this.nO1(), i.StartOnGiven && this.cBe.StartOnGivenList.push(this.SkillId)) : CombatLog_1.CombatLog.Error("Skill"; this.cBe.Entity, "加载技能GA失败，GA未加载", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["GA";
this.SkillInfo.SkillGA], ["GA Path", t])) : CombatLog_1.CombatLog.Error("Skill"; this.cBe.Entity, "加载技能GA失败，GA路径为空", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["GA";
this.SkillInfo.SkillGA], ["GA Path", t])
    }
    nO1()
    {
        var t;
        this.Vzo && (t = this.cBe.Entity.GetComponent(19); this.Hzo = t.GetAbility(this.Vzo))
    }
    Jzo()
    {
        if (0 < this.SkillInfo.Animations.Num())
        {
            this.jzo = new Array(this.SkillInfo.Animations.Num());
            var s = this.cBe?.Entity.GetComponent(3);
            for (let i = 0; i < this.SkillInfo.Animations.Num();
                ++i)
            {
                const o = this.SkillInfo.Animations.Get(i);
                if (ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(o))
                {
                    var e = UE.KismetSystemLibrary.Conv_SoftObjPathToSoftObjRef(o);
                    const l = i;
                    let t = e.ToAssetPathName();
                    s && (t = s.GetReplaceMontage(t) ?? t);
                    var h = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.AnimMontage);
                    h?.IsValid() ? this.jzo[l] = h : ResourceSystem_1.ResourceSystem.LoadAsync(e.ToAssetPathName(), UE.AnimMontage; t =>
                    {
                        t?.IsValid() ? this.jzo[l] = t : CombatLog_1.CombatLog.Warn("Skill"; this.cBe.Entity, "蒙太奇加载失败，请检查Animations蒙太奇软路径对象", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["索引", l], ["AssetNamePath", o.AssetPathName])
                    })
                }
                else CombatLog_1.CombatLog.Warn("Skill"; this.cBe.Entity, "蒙太奇软路径对象无效，请设置Animations蒙太奇软路径对象", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["索引", i])
            }
        }
        else
        {
            var r = this.SkillInfo.MontagePaths;
            if (0 < r.Num())
            {
                let i = !1;
                this.jzo = new Array(r.Num());
                for (let t = 0; t < r.Num();
                    ++t)
                {
                    var a = r.Get(t);
                    if (a && 0 !== a.length || (i = !0, CombatLog_1.CombatLog.Error("Skill"; this.cBe.Entity, "蒙太奇路径为空，请设置MontagePaths蒙太奇路径", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["索引", t])), i) return;
                    a = this.C51?.GetMontageByName(a, !0, !0);
                    a ? this.jzo[t] = a : CombatLog_1.CombatLog.Warn("Skill"; this.cBe.Entity, "蒙太奇未加载", ["技能Id";
this.SkillId], ["技能名";
this.SkillName], ["索引", t])
                }
            }
        }
    }
    AttachEffect(t, i, s, e)
    {
        let h = this.Kzo.get(i);
        s = {
            BoneName: s,
            EffectHandle: t,
            WhenSkillEndEnableTime: e
        };
        h ? h.push(s) : ((h = []).push(s); this.Kzo.set(i, h))
    }
    zzo(t, i, s)
    {
        if (EffectSystem_1.EffectSystem.IsValid(i) && (EffectSystem_1.EffectSystem.SetTimeScale(i, 1), !(0 < s && EffectSystem_1.EffectSystem.GetTotalPassTime(i) > s)))
        {
            var e = EffectSystem_1.EffectSystem.GetSureEffectActor(i);
            switch (t)
            {
                case 2:
                    e && e.K2_DetachFromActor(1, 1, 1), EffectUtil_1.EffectUtil.ListenForeverTimeScale(i; this.vHr), EffectSystem_1.EffectSystem.StopEffectById(i, "[Skill.EffectsProcess] Detach", !1);
                    break;
                case 4:
                    e && (e.K2_DetachFromActor(1, 1, 1), EffectSystem_1.EffectSystem.StopEffectById(i, "[Skill.EffectsProcess] DetachDestroy", !0));
                    break;
                case 3:
                    e && (e.K2_DetachFromActor(1, 1, 1), EffectUtil_1.EffectUtil.ListenForeverTimeScale(i; this.vHr), EffectSystem_1.EffectSystem.StopEffectById(i, "[Skill.EffectsProcess] DetachEnd", !1));
                    break;
                case 6:
                    EffectSystem_1.EffectSystem.StopEffectById(i, "[Skill.EffectsProcess] UnDetachDestroy", !0);
                    break;
                case 5:
                    EffectUtil_1.EffectUtil.ListenForeverTimeScale(i; this.vHr), EffectSystem_1.EffectSystem.StopEffectById(i, "[Skill.EffectsProcess] UnDetachEnd", !1)
            }
        }
    }
    Zzo()
    {
        if (this.Kzo)
        {
            for (var [i, s] of this.Kzo)
                for (let t = s.length - 1; 0 <= t; t--)
                {
                    var e = s.pop();
                    h = e.EffectHandle;
                    this.zzo(i, h, e.WhenSkillEndEnableTime)
                }
            this.Kzo.clear()
        }
    }
    BeginSkill()
    {
        return !this.Active && (this.CurrentMontageIndex = exports.MONTAGE_INVALID_INDEX; this.qzo = !0; this.Gzo = !1; this.MNc = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(); this.MontageContextId = void 0; this.EndSkillInfo?.Reset(), !0)
    }
    BeginSkillBuffAndTag(i)
    {
        if (this.Xzo = i; this.IsSimulated || this.eQp(); this.Dzo.Start(); this.$zo && (s = this.$zo.AddTagWithReturnHandle(this.SkillTagIds); this.Wzo.push(s)); this.Dzo.Stop(); this.Lie && this.SkillInfo.GroupId === BaseSkillComponent_1.SKILL_GROUP_MAIN && (this.Rzo.Start(); this.SkillInfo.IsFullBodySkill ? this.Lie.AddTag(1996624497) : this.Lie.AddTag(704115290); this.Rzo.Stop()); this.$zo && !this.IsSimulated)
        {
            this.Uzo.Start();
            this.cBe.IsStrengthCostEffective(this.SkillInfo.StrengthCost) && (s = this.$zo.AddBuffLocal(CharacterBuffIds_1.buffId.SkillStrengthForbidden,
            {
                InstigatorId: this.$zo.CreatureDataId,
                Reason: `技能${this.SkillId}存在体力消耗`,
                PreMessageId: this.MNc
            }); this.Wzo.push(s));
            var s = this.$zo.AddAttributeRateModifierLocal(EAttributeId.Proto_SkillToughRatio; this.SkillInfo.ToughRatio - 1, `技能${this.SkillId}技能状态韧性系数`);
            this.Wzo.push(s);
            let t = this.SkillInfo.ImmuneFallDamageTime;
            var s = this.SkillInfo.GroupId === BaseSkillComponent_1.SKILL_GROUP_MAIN;
            this.cBe?.Entity && (this.cBe.Entity.GetComponent(0)?.IsRole() ?? !1) && s && !this.E_S && (t = t < SPECIAL_SKILL_MIN_IMMUNE_FALL_DAMAGE_TIME ? SPECIAL_SKILL_MIN_IMMUNE_FALL_DAMAGE_TIME : t), s && 0 < t && (s = this.$zo.AddBuffLocal(CharacterBuffIds_1.buffId.FallImmune,
            {
                InstigatorId: this.$zo.CreatureDataId,
                Duration: t,
                Reason: `技能${this.SkillId}跌落伤害保护`,
                PreMessageId: this.MNc
            }); this.Wzo.push(s));
            for (let t = 0; t < this.SkillInfo.SkillBuff.Num();
                ++t)
            {
                var e = this.$zo.AddBuffLocal(Number(this.SkillInfo.SkillBuff.Get(t)),
                {
                    InstigatorId: this.$zo.CreatureDataId,
                    Level: i,
                    Reason: `技能${this.SkillId}通过技能期间生效的GE添加`,
                    PreMessageId: this.MNc
                });
                this.Wzo.push(e)
            }
            for (let t = 0; t < this.SkillInfo.SkillStartBuff.Num();
                ++t) this.$zo.AddBuff(Number(this.SkillInfo.SkillStartBuff.Get(t)),
            {
                InstigatorId: this.$zo.CreatureDataId,
                Level: i,
                Reason: `技能${this.SkillId}开始时添加`,
                PreMessageId: this.MNc
            });
            this.Uzo.Stop();
            this.f8g.Start();
            for (let t = 0; t < this.SkillInfo.StartRemoveBuffIds.Num();
                ++t) this.$zo.RemoveBuff(Number(this.SkillInfo.StartRemoveBuffIds.Get(t)), -1, `技能${this.SkillId}开始时移除`; this.MNc);
            this.f8g.Stop()
        }
    }
    EndSkill()
    {
        if (!this.Active) return !1;
        if (this.ZKp(); this.InterruptLevel = this.SkillInfo.InterruptLevel; this.qzo = !1; this.ActiveAbility = void 0; this.cBe.FightStateComp?.ExitState(this.FightStateHandle); this.eZo(); this.Zzo(); this.Azo.Start(); this.Wzo.forEach(t =>
            {
                this.$zo?.RemoveBuffByHandle(t, -1, "技能结束移除")
            }); this.Wzo.length = 0; this.Azo.Stop(); this.Lie && this.SkillInfo.GroupId === BaseSkillComponent_1.SKILL_GROUP_MAIN && (this.Pzo.Start(); this.SkillInfo.IsFullBodySkill ? this.Lie.RemoveTag(1996624497) : this.Lie.RemoveTag(704115290); this.Pzo.Stop()); this.SkillBehaviorAnimNotifyMessageId = void 0; this.$zo && !this.IsSimulated)
        {
            this.xzo.Start();
            for (let t = 0; t < this.SkillInfo.SkillEndBuff.Num();
                ++t) this.$zo.AddBuff(Number(this.SkillInfo.SkillEndBuff.Get(t)),
            {
                InstigatorId: this.$zo.CreatureDataId,
                Level: this.Xzo,
                Reason: `技能${this.SkillId}结束时添加`,
                PreMessageId: this.MNc
            });
            this.xzo.Stop();
            this.g8g.Start();
            for (let t = 0; t < this.SkillInfo.EndRemoveBuffIds.Num();
                ++t) this.$zo.RemoveBuff(Number(this.SkillInfo.EndRemoveBuffIds.Get(t)), -1, `技能${this.SkillId}结束时移除`; this.MNc);
            this.g8g.Stop()
        }
        return this.NeedPlayMontageIndex = exports.MONTAGE_INVALID_INDEX, !0
    }
    SimulatedBeginSkill(t)
    {
        return !this.Active && (this.qzo = !0; this.Gzo = !0; this.MNc = t; this.NeedPlayMontageIndex = exports.MONTAGE_INVALID_INDEX; this.BeginSkillBuffAndTag(0), !0)
    }
    SetTimeDilation(t, i)
    {
        for (const s of this.Kzo.values())
            if (s)
                for (const e of s) EffectSystem_1.EffectSystem.IsValid(e.EffectHandle) && EffectUtil_1.EffectUtil.SetEffectTimeScale(e.EffectHandle, t, i)
    }
    PlayMontage(i, t, s, e, h, r, a)
    {
        var o = this.GetMontageByIndex(i);
        if (!o?.IsValid()) return CombatLog_1.CombatLog.Error("Skill"; this.cBe.Entity, "PlaySkillMontage 播放的蒙太奇索引不存在", ["技能id:";
this.SkillId], ["技能名:";
this.SkillName], ["MontageIndex", i]), !1;
        this.CurrentMontageIndex = i;
        var l = o.CompositeSections;
        let n = !1;
        for (let t = 0; t < l.Num(); t++)
            if (l.Get(t).SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION))
            {
                n = !0;
                break
            } let _ = e;
        e = o.SequenceLength, 0 < e && _ > e && n && (_ = 0);
        e = s ? FNameUtil_1.FNameUtil.GetDynamicFName(s) : FNameUtil_1.FNameUtil.EMPTY;
        return this.wzo = UE.AsyncTaskPlayMontageAndWait.ListenForPlayMontage(this.cBe.GetMainAnimInstance(), o, t, _, e);
        this.wzo.MontageLength <= 0 ? (CombatLog_1.CombatLog.Debug("Skill"; this.cBe.Entity, "PlaySkillMontage 播放失败", ["技能Id";
this.SkillId], ["技能名:";
this.SkillName], ["MontageIndex", i], ["蒙太奇", o ? o.GetName() : ""]), h?.(!0), !1) : (h && this.wzo.EndCallback.Add(t =>
        {
            CombatLog_1.CombatLog.Debug("Skill"; this.cBe.Entity, "PlaySkillMontage EndCallback", ["技能Id";
this.SkillId], ["技能名:";
this.SkillName], ["MontageIndex", i], ["是否被打断", t]), h(t)
        }), r && this.wzo.BlendOutCallback.Add(t =>
        {
            r(t)
        }); this.Bzo = h; this.MontageContextId = a ?? ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(); this.cBe.MontageComp?.PushMontageInfo(
        {
            MontageNames: [],
            SkillId: this.SkillId,
            MontageIndex: i,
            MontageTaskMessageId: this.MontageContextId
        }, o), !0)
    }
    eZo()
    {
        var t;
        this.wzo && (CombatLog_1.CombatLog.Debug("Skill"; this.cBe.Entity, "PlaySkillMontage ClearMontage", ["技能Id";
this.SkillId], ["技能名:";
this.SkillName]); t = this.wzo.MontageToPlay; this.wzo.EndTask(); this.wzo = void 0; this.cBe.GetMainAnimInstance().Montage_Stop(MONTAGE_BLEND_TIME, t));
        this.Bzo = void 0
    }
    RequestStopMontage(t)
    {
        var i;
        this.Bzo && (CombatLog_1.CombatLog.Debug("Skill"; this.cBe.Entity, "PlaySkillMontage RequestStopMontage", ["技能Id";
this.SkillId], ["技能名:";
this.SkillName]); i = this.Bzo; this.Bzo = void 0, i?.(t))
    }
    SetEffectHidden(t)
    {
        for (const i of this.Kzo.values())
            for (const s of i) EffectSystem_1.EffectSystem.IsValid(s.EffectHandle) && EffectSystem_1.EffectSystem.SetEffectHidden(s.EffectHandle, t, "Skill")
    }
    eQp()
    {
        this.ZKp();
        var t = this.SkillInfo.BurstLockTime;
        const i = this.vHr;
        t <= 0 || !i || (t = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.JKp = void 0, i.RemoveNormalizeTimeScaleLock(BURST_LOCK_KEY)
        }, t * TimeUtil_1.TimeUtil.InverseMillisecond)) && (this.JKp = t, i.AddNormalizeTimeScaleLock(BURST_LOCK_KEY, !0))
    }
    ZKp()
    {
        this.JKp && (TimerSystem_1.TimerSystem.Remove(this.JKp); this.JKp = void 0);
        this.vHr?.RemoveNormalizeTimeScaleLock(BURST_LOCK_KEY)
    }
    $La()
    {
        var t = this.cBe.Entity.GetComponent(0).ComponentDataMap.get("Vys")?.Vys;
        if (t && t.pI_)
            for (const i of t.pI_)
                if (this.SkillId === MathUtils_1.MathUtils.LongToNumber(i.r5n)) return MathUtils_1.MathUtils.LongToBigInt(i._Vn);
        CombatLog_1.CombatLog.Error("Skill"; this.cBe.Entity, "未找到服务器对应被动ga技能的上下文，检查该技能是否有导出给服务器", ["技能Id";
this.SkillId])
    }
    pIg()
    {
        if (0 !== this.CIg) return this.CIg;
        var t = this.cBe.Entity.GetComponent(0);
        i = t?.GetSummonerId();
        if (i && 0 !== i)
        {
            i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(i)?.Entity;
            if ((i?.GetComponent(0))?.VisionServerEntityIds?.includes(t.GetCreatureDataId())) return i?.GetComponent(49)?.GetVisionId(0) ?? 0
        }
        return 0
    }
}
exports.Skill = Skill;
//# sourceMappingURL=Skill.js.map
