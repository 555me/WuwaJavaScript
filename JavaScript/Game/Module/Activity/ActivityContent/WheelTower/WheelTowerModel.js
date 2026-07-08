"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
WheelTowerRoleEnhanceSkillItem_1 = require("./Component/EnhanceRole/WheelTowerRoleEnhanceSkillItem");
WheelTowerScoreLevelTargetItem_1 = require("./Component/RoundSelect/WheelTowerScoreLevelTargetItem");
WheelTowerDefine_1 = require("./WheelTowerDefine");
displaySkillTypes = [11, 2, 3, 6];
class WheelTowerModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.yof = -1;
        this.Sof = void 0;
        this.Mof = -1;
        this.EndlessMode = !1;
        this.SelectedRound = -1;
        this.SelectedBuff = -1;
        this.SelectedBossId = -1;
        this.SelectedRoleList = [];
        this.SelectedEnergyInfo = void 0;
        this.TmpSelectedRoleMap = new Map;
        this.F0f = new Map;
        this.V_C = new Map;
        this.BlockEndlessUnlockTips = !0;
        this.VJf = !1;
        this.CachedRoundInProgress = -1;
        this.IsTimeStopBanned = !1;
        this.Tof = new Map;
        this.bof = new Map;
        this.bXg = new Set;
        this.TmpSelectRoleId = 0;
        this.iav = void 0
    }
    OnInit()
    {
        return this.$Nr(), !0
    }
    OnClear()
    {
        return this.wof(), !0
    }
    SetActivityId(e)
    {
        this.yof = e
    }
    get ActivityData()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.yof)
    }
    GetTowerConfig()
    {
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetTowerConfig(this.ActivityData.CycleId)
    }
    GetTeamMaxRoleCount()
    {
        return this.GetTowerConfig().RoleCount
    }
    GetRoleCost(e)
    {
        return this.Sof || (this.Sof = new Map; this.GetTowerConfig().CostEnergy.forEach((e, t) =>
        {
            this.Sof.set(t, e)
        }); this.Mof = this.GetTowerConfig().DefaultCostEnergy);
        this.Sof.get(e) ?? this.Mof
    }
    GetSeasonCountDownData()
    {
        var e = this.ActivityData.EndOpenTime;
        let t = MathUtils_1.MathUtils.LongToNumber(e) - TimeUtil_1.TimeUtil.GetServerTime();
        var e = (t = t <= 1 ? 1 : t) >= CommonDefine_1.SECOND_PER_DAY ? 3 : t >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1;
        r = t >= CommonDefine_1.SECOND_PER_DAY ? 2 : t >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(t, e, r)
    }
    GetCurrentLevelRecord(e)
    {
        return void 0 === e ? this.ActivityData.GetLevelRecord(this.EndlessMode) : this.ActivityData.GetLevelRecord(e)
    }
    GetTotalScore()
    {
        return this.ActivityData.GetTotalScore(this.EndlessMode)
    }
    GetBestTotalScore()
    {
        return this.ActivityData.GetHistoryBestScore(this.EndlessMode)
    }
    GetLevelBuffList()
    {
        var e = this.GetCurrentLevelRecord().gG_;
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).NewTowerBuffs
    }
    GetLevelCanSelectBuffCount()
    {
        var e = this.GetCurrentLevelRecord().gG_;
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).NewTowerBuffCount
    }
    IsLevelCompleted(e)
    {
        return !e && !(!(e = this.ActivityData.GetLevelRecord(!1).Wif) || 0 < this.GetBossHpPercentage(e))
    }
    GetLastChallengeRound(e)
    {
        return this.GetCurrentLevelRecord(e).Qif.length - 1
    }
    IsRoundChallenged(e, t)
    {
        t = this.GetLastChallengeRound(t);
        return -1 !== t && e <= t
    }
    IsTeamRoundCanChallenge(e)
    {
        return !!this.IsRoundChallenged(e) || e <= this.GetMaxChallengeRound()
    }
    HasChallengeAnyRound(e)
    {
        return 0 <= this.GetLastChallengeRound(e)
    }
    GetMaxChallengeRound(e)
    {
        var t = this.GetLastChallengeRound(e);
        return this.IsLastRound(t, e) ? t : t + 1
    }
    IsLastRound(e, t)
    {
        var t = t ?? this.EndlessMode;
        return !t && !((t = this.GetLastChallengeRound(t)) < 0 || e < t) && (t = this.GetCurrentLevelRecord(); this.GetRoundBossInfo(e).findIndex(e => 0 < e.HpPercentage) < 0 || this.IsLastRoundCheckLimit(t.gG_, e))
    }
    IsLastRoundCheckLimit(e, t)
    {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).TeamLimit;
        return 0 !== e && t === e - 1
    }
    GetRoundBossRound(e)
    {
        let t = void 0;
        var r = this.GetCurrentLevelRecord();
        i = this.IsRoundChallenged(e);
        return (t = i ? r.Qif[e].Zif : r.Wif).UJ_
    }
    GetBossInfoByRound(e, t)
    {
        let r = void 0;
        var i = this.GetCurrentLevelRecord(t);
        t = this.IsRoundChallenged(e, t);
        return r = t ? i.Qif[e].Zif : i.Wif
    }
    GetLastBossInfo(e)
    {
        var t = this.GetLastChallengeRound(e);
        return this.GetBossInfoByRound(t, e)
    }
    GetRoundBossInfo(e, t)
    {
        let r = void 0;
        var i = this.GetCurrentLevelRecord(t);
        t = this.IsRoundChallenged(e, t);
        const n = (r = t ? i.Qif[e].Zif : i.Wif).Xif;
        o = r.UJ_;
        s = this.GetBossHpPercentage(r);
        t = this.GetWaveBatch(i.gG_, n);
        const a = t.findIndex(e => e === n);
        h = [];
        return t.forEach((e, t) =>
        {
            let r = 0;
            t === a ? r = s : t > a && (r = 100), h.push(
            {
                WaveConfigId: e,
                Round: o,
                HpPercentage: r
            })
        }), h
    }
    GetCurrentWaveId(e, t)
    {
        let r = void 0;
        var t = this.GetCurrentLevelRecord(t);
        e = e ?? this.SelectedRound;
        i = this.IsRoundChallenged(e);
        return (r = i ? t.Qif[e].Zif : t.Wif).Xif
    }
    GetBossProgress(e, t)
    {
        e = this.GetRoundBossInfo(e, t);
        t = e.filter(e => e.HpPercentage <= 0).length;
        return [t === e.length ? t : t + 1, e.length]
    }
    GetTeamKillBossInfo(e, t)
    {
        var t = t ?? this.EndlessMode;
        r = this.GetCurrentLevelRecord(t);
        r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigListByLevelId(r.gG_);
        i = this.GetBossInfoByRound(e, t);
        let n = void 0;
        o = r[0].Id;
        s = 0;
        0 < e && (n = this.GetBossInfoByRound(e - 1, t); o = n.Xif; s = MathUtils_1.MathUtils.GetRoundToNDecimalPlaces(this.GetBossHpPercentage(n), 2));
        var a = [];
        let h = -1;
        l = -1;
        u = (t && (h = r.find(e => e.Round === WheelTowerDefine_1.WHEEL_TOWER_REPEAT_WAVE_ROUND).Id; l = r.slice().reverse().find(e => e.Round === WheelTowerDefine_1.WHEEL_TOWER_REPEAT_WAVE_ROUND).Id), o);
        f = n?.UJ_ ?? r[0].Round;
        for (;;)
        {
            var d = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(u);
            f = f <= WheelTowerDefine_1.WHEEL_TOWER_REPEAT_WAVE_ROUND ? d.Round : f;
            let e = 0;
            t = 100;
            u === o && f === n?.UJ_ && (t = s);
            var c = u === i.Xif && f === i.UJ_;
            if (c && (e = this.GetBossHpPercentage(i); t = MathUtils_1.MathUtils.GetRoundToNDecimalPlaces(100 - e, 2)), d.IsShowInView && a.push(
                {
                    WaveConfigId: u,
                    Round: f,
                    HpPercentage: e,
                    LoseHpPercentage: t
                }), c) break; -
            1 !== l && u === l ? (u = h, f++) : u++
        }
        return a
    }
    GetPrevRoundBossInfo(e)
    {
        var t = this.GetRoundBossInfo(e);
        if (0 === e) t.forEach(e =>
        {
            e.HpPercentage = 100
        });
        else
        {
            e = this.GetRoundBossInfo(e - 1);
            if (t[0].Round === e[0].Round) return e;
            t.forEach(e =>
            {
                e.HpPercentage = 100
            })
        }
        return t
    }
    GetRecordPrevBossHpPercentage(t, r, i)
    {
        var n = this.GetCurrentLevelRecord();
        for (let e = Math.min(t, n.Qif.length); 0 <= e; e--)
        {
            var o = n.Qif[e].Zif;
            if (o?.Xif === r && o?.UJ_ === i) return this.GetBossHpPercentage(o)
        }
        return 100
    }
    GetBossHpPercentage(e)
    {
        return e.$7s ? 0 : (e = e.Yif, MathUtils_1.MathUtils.Clamp(e / 100, .01, 100))
    }
    GetWaveBatch(e, t)
    {
        const r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(t);
        var i = r.Round;
        n = [];
        for (const r of ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigListByLevelId(e)) r.Round === i && r.IsShowInView && n.push(r.Id);
        return n
    }
    GetRoundSelectBuffList(e)
    {
        return this.GetCurrentLevelRecord().Qif[e].$As
    }
    GetRoundSelectRoleIdList(e)
    {
        return this.GetCurrentLevelRecord().Qif[e].Jif.map(e => e.Q6n)
    }
    GetRoundScore(e)
    {
        return this.ActivityData.GetRoundScore(this.EndlessMode, e)
    }
    GetRoundTotalScore(e)
    {
        return this.ActivityData.GetRoundTotalScore(this.EndlessMode, e)
    }
    GetSelectedRoundTotalScore()
    {
        return this.GetRoundTotalScore(this.SelectedRound)
    }
    SetEndlessMode(e)
    {
        this.EndlessMode !== e && (this.EndlessMode = e; this.ResetSelectedData())
    }
    UpdateSelectRound(e; t = !1)
    {
        (this.SelectedRound !== e || t) && (this.ResetSelectedData(); this.SelectedEnergyInfo = this.ActivityData.GetRoundEnergyInfo(this.EndlessMode, e); this.SelectedRound = e; this.IsRoundChallenged(e)) && (this.SelectedBuff = this.GetRoundSelectBuffList(e)[0]; this.SelectedRoleList = this.GetRoundSelectRoleIdList(e))
    }
    ResetSelectedData()
    {
        this.SelectedRound = -1;
        this.SelectedBuff = -1;
        this.SelectedRoleList.length = 0
    }
    CheckSelectTeamIsFull()
    {
        return this.SelectedRoleList.length >= this.GetTeamMaxRoleCount()
    }
    CheckSelectedRoleEnergyEnough()
    {
        var e = this.SelectedEnergyInfo;
        for (const t of this.SelectedRoleList)
            if (e.GetRoleEnergy(t) <= 0) return !1;
        return !0
    }
    CheckBuffIsSelected()
    {
        return 0 < this.SelectedBuff
    }
    CheckSelectedIsConflict()
    {
        return 0 !== this.CheckCurrentSelectConflict().length
    }
    CheckCurrentSelectConflict()
    {
        return this.CheckConflictList(this.SelectedRoleList)
    }
    CheckConflictList(e)
    {
        const t = [];
        return e.forEach(e =>
        {
            e = this.CheckConflict(e);
            e && t.push(e)
        }), t
    }
    CheckConflict(t)
    {
        if (!(t <= 0))
        {
            var r = this.IsTemplateRole(t);
            if (!r)
            {
                var i = this.SelectedEnergyInfo;
                r = this.GetRoleInfo(t);
                n = !i.GetWeaponCanUse(r.Weapon, t);
                let e = !1;
                for (const o of r.Phantom)
                    if (!i.GetPhantomCanUse(o, t))
                    {
                        e = !0;
                        break
                    } return n || e ?
                {
                    RoleId: t,
                    WeaponConflict: n,
                    PhantomConflict: e
                } : void 0
            }
        }
    }
    GetConflictWeaponRoleId(e)
    {
        var t = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e).GetIncId();
        return this.SelectedEnergyInfo.GetWeaponOccupyRoleId(t, e)
    }
    GetRoleInfo(e)
    {
        return {
            RoleId: e,
            Weapon: ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e).GetIncId(),
            Phantom: [...ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(e).GetIncrIdList()]
        }
    }
    TmpToSelect()
    {
        var t = [];
        for (let e = this.SelectedRoleList.length = 0; e < this.GetTeamMaxRoleCount(); e++)
        {
            var r = this.TmpSelectedRoleMap.get(e);
            void 0 !== r && t.push(r)
        }
        this.SelectedRoleList.push(...t)
    }
    SelectToTmp()
    {
        this.TmpSelectedRoleMap.clear();
        this.SelectedRoleList.forEach((e, t) =>
        {
            this.TmpSelectedRoleMap.set(t, e)
        })
    }
    SetTmpSelectRoleList(e)
    {
        this.TmpSelectedRoleMap.clear(), e.forEach((e, t) =>
        {
            this.TmpSelectedRoleMap.set(t, e)
        })
    }
    TryAddOrDeleteRole(e)
    {
        var t;
        r = this.GetRoleSlot(e); -
        1 === r ? 0 <= (t = this.Lof()) ? this.TmpSelectedRoleMap.set(t, e) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_TeamSelectFullTips") : this.TmpSelectedRoleMap.delete(r)
    }
    GetRoleSlot(t)
    {
        if (!(t <= 0))
            for (let e = 0; e < this.GetTeamMaxRoleCount(); e++)
                if (this.TmpSelectedRoleMap.get(e) === t) return e;
        return -1
    }
    IsSelectRole(e)
    {
        return 0 <= this.GetRoleSlot(e)
    }
    IsTempHasAnyEmptySlot()
    {
        return 0 <= this.Lof()
    }
    Lof()
    {
        for (let e = 0; e < this.GetTeamMaxRoleCount(); e++)
            if (!this.TmpSelectedRoleMap.has(e)) return e;
        return -1
    }
    GetRecordPopupData()
    {
        return this.F0f.get(this.EndlessMode)
    }
    SetRecordPopupData(e)
    {
        this.F0f.set(this.EndlessMode, e)
    }
    DeleteRecordPopupData()
    {
        this.F0f.delete(this.EndlessMode)
    }
    GetScoreResourceIdByLevel(e)
    {
        return WheelTowerDefine_1.levelItemMappingTable.get(e) ?? ""
    }
    GetRoundScoreLevel(e)
    {
        return 0
    }
    GetTotalScoreLevel(e, t, r)
    {
        var i, n;
        r = r || this.GetCurrentLevelRecord(t).gG_;
        let o = 0;
        for ([i, n] of ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(r).ScoreLevelRule)
        {
            if (!(e >= n)) break;
            o = i
        }
        return o
    }
    GetScoreRange(e)
    {
        var t;
        r = this.GetCurrentLevelRecord().gG_;
        let i = 0;
        n = 0;
        for ([, t] of ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(r).ScoreLevelRule)
        {
            if (e < t) return [i, t];
            n = i;
            i = t
        }
        return [n, i]
    }
    GetScoreLevelList()
    {
        var e = this.GetCurrentLevelRecord().gG_;
        t = this.V_C.get(e);
        if (t) return t;
        var r, i;
        n = [];
        for ([r, i] of ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).ScoreLevelRule) 0 !== r && n.push(new WheelTowerScoreLevelTargetItem_1.WheelTowerScoreLevelTargetData(r, i));
        return this.V_C.set(e, n), n
    }
    CheckInInstanceDungeon()
    {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); 47 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType)
    }
    GetIsEndlessUnlockedInInstance()
    {
        return !!this.VJf && !(this.VJf = !1)
    }
    SetIsEndlessUnlockedInInstance(e)
    {
        this.VJf = e
    }
    GetNextCycleRemainTime()
    {
        var e;
        t = this.ActivityData.CycleBeginTime;
        if (-1 !== t) return e = TimeUtil_1.TimeUtil.GetServerTime();
        this.N0g(t - e)
    }
    GetCycleEndRemainTime()
    {
        var e;
        t = this.ActivityData.CycleEndTime;
        if (-1 !== t) return e = TimeUtil_1.TimeUtil.GetServerTime();
        this.N0g(t - e)
    }
    N0g(e)
    {
        var t = (e = e <= 1 ? 1 : e) >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1;
        r = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, t, r).CountDownText
    }
    $Nr()
    {
        ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigList()?.forEach(e =>
        {
            0 !== e.TemplateRoleId && (this.Tof.set(e.Id, e.TemplateRoleId); this.bof.set(e.TemplateRoleId, e.Id))
        })
    }
    wof()
    {
        this.Tof.clear();
        this.bof.clear();
        this.bXg.clear()
    }
    IsTemplateRole(e)
    {
        return this.bof.has(e)
    }
    GetTemplateRoleId(e)
    {
        return this.Tof.get(e) ?? 0
    }
    GetRealRoleId(e)
    {
        return this.bof.get(e) ?? 0
    }
    TryGetRealRoleId(e)
    {
        return this.IsTemplateRole(e) ? this.GetRealRoleId(e) : e
    }
    GetTemplateRoleDesc(e)
    {
        e = this.TryGetRealRoleId(e);
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(e).TemplateDesc
    }
    get EnhancedRoleSet()
    {
        var e;
        return 0 === this.bXg.size && (e = this.GetTowerConfig(); this.bXg = new Set(e.EnhanceRoleIds));
        this.bXg
    }
    GetEnhanceRoleIdList()
    {
        return [...this.EnhancedRoleSet.keys()]
    }
    GetEnhanceSkillInfoList(o)
    {
        const s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(o);
        a = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(o);
        h = [];
        return displaySkillTypes.forEach(t =>
        {
            var e, r;
            i = s.EnhanceSkillDesc.get(t);
            n = s.EnhanceSkillDescParam.get(t);
            void 0 !== i && void 0 !== n && ((e = a.find(e => e.SkillType === t)) ? ((r = new WheelTowerRoleEnhanceSkillItem_1.WheelTowerRoleEnhanceSkillData).SkillName = e.SkillName; r.SkillIcon = e.Icon; r.SkillDesc = this.hmf(i, n.ArrayString), h.push(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 71, "角色技能信息不存在", ["roleId", o], ["skillType", t]))
        }), h
    }
    IsEnhanceRole(e)
    {
        e = this.TryGetRealRoleId(e);
        return this.EnhancedRoleSet.has(e)
    }
    GetRoleEnhanceDesc(e)
    {
        const r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(e);
        i = [];
        return displaySkillTypes.forEach(e =>
        {
            var t = r.EnhanceSkillDesc.get(e);
            e = r.EnhanceSkillDescParam.get(e);
            void 0 !== t && void 0 !== e && i.push(this.hmf(t, e.ArrayString))
        }), i
    }
    hmf(e, t)
    {
        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e);
        return StringUtils_1.StringUtils.Format(e, ...t)
    }
    IsEnhanceSkill(e, t)
    {
        return !!this.IsEnhanceRole(e) && (t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(t).SkillType, void 0 !== this.GetRoleSkillEnhanceDescAndParam(e, t))
    }
    GetRoleSkillEnhanceDescAndParam(e, t)
    {
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(e);
        r = e.EnhanceSkillDesc.get(t);
        if (r)
        {
            e = e.EnhanceSkillDescParam.get(t);
            if (e) return [r, e.ArrayString]
        }
    }
    get SpecialUpRoleMap()
    {
        var e;
        return this.iav || (e = this.GetTowerConfig(); this.iav = new Map(e.SpecialUpRoleIds));
        this.iav
    }
    GetSpecialUpRoleAddEnergy(e)
    {
        return this.SpecialUpRoleMap.get(e) ?? 0
    }
    GetMedalGroupData(e)
    {
        return this.ActivityData.GetMedalGroupData(e)
    }
    GetSeasonMedalGroupList(e, t)
    {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetMedalConfigListBySeasonId(e);
        if (!e || 0 === e.length) return [];
        var r = new Set;
        for (const o of e) r.has(o.GroupId) || (0 === t ? 0 === o.CycleId : 0 < o.CycleId) && r.add(o.GroupId);
        var i = [];
        for (const s of r)
        {
            var n = this.GetMedalGroupData(s);
            n && i.push(n)
        }
        return i
    }
    GetAllSeasonMedalGroupList(e)
    {
        return [...this.GetSeasonMedalGroupList(e, 0), ...this.GetSeasonMedalGroupList(e, 1)]
    }
    GetSeasonMedalReadId(e)
    {
        return 0 === e ? 0 : ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_WheelTowerSeasonReview).Get(e) ?? 0
    }
    HasUnreadSeasonMedalRedDot(e)
    {
        if (0 !== e)
        {
            e = this.GetAllSeasonMedalGroupList(e);
            if (0 !== e.length)
            {
                var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_WheelTowerSeasonReview);
                for (const r of e)
                    if (!(0 === r.GroupId || r.CurrentMedalId <= 0) && (t.Get(r.GroupId) ?? 0) !== r.CurrentMedalId) return !0
            }
        }
        return !1
    }
    MarkSeasonMedalsRead(e)
    {
        if (0 !== e)
        {
            e = this.GetAllSeasonMedalGroupList(e);
            if (0 !== e.length)
            {
                var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_WheelTowerSeasonReview);
                for (const r of e) 0 === r.GroupId || r.CurrentMedalId <= 0 || t.Set(r.GroupId, r.CurrentMedalId)
            }
        }
    }
    CleanOldSeasonMedalsStorage(e)
    {
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetAllSeasonConfigs();
        if (t)
        {
            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_WheelTowerSeasonReview);
            for (const n of t)
                if (n.Id !== e && 0 !== n.Id)
                {
                    var i = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigListBySeasonId(n.Id);
                    if (i)
                        for (const o of i) 0 !== o.GroupId && r.Delete(o.GroupId)
                }
        }
    }
}
exports.WheelTowerModel = WheelTowerModel;
//# sourceMappingURL=WheelTowerModel.js.map
