"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerModel = void 0;
const CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WheelTowerDefine_1 = require("./WheelTowerDefine"),
    displaySkillTypes = [11, 2, 3, 6];
class WheelTowerModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.yof = -1, this.Sof = void 0, this.Mof = -1, this.EndlessMode = !1, this.SelectedRound = -1, this.SelectedBuff = -1, this.SelectedRoleList = [], this.SelectedEnergyInfo = void 0, this.TmpSelectedRoleMap = new Map, this.T0f = new Map, this.BlockEndlessUnlockTips = !0, this.lZf = !1, this.CachedRoundInProgress = -1, this.IsTimeStopBanned = !1, this.Tof = new Map, this.bof = new Map, this.Rof = new Set, this.TmpSelectRoleId = 0
    }
    OnInit() {
        return this.$Nr(), !0
    }
    OnClear() {
        return this.wof(), !0
    }
    SetActivityId(e) {
        this.yof = e
    }
    get ActivityData() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.yof)
    }
    GetTowerConfig() {
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetTowerConfig(this.ActivityData.CycleId)
    }
    GetTeamMaxRoleCount() {
        return this.GetTowerConfig().RoleCount
    }
    GetRoleCost(e) {
        return this.Sof || (this.Sof = new Map, this.GetTowerConfig().CostEnergy.forEach((e, t) => {
            this.Sof.set(t, e)
        }), this.Mof = this.GetTowerConfig().DefaultCostEnergy), this.Sof.get(e) ?? this.Mof
    }
    GetSeasonCountDownData() {
        var e = this.ActivityData.EndOpenTime;
        let t = MathUtils_1.MathUtils.LongToNumber(e) - TimeUtil_1.TimeUtil.GetServerTime();
        var e = (t = t <= 1 ? 1 : t) >= CommonDefine_1.SECOND_PER_DAY ? 3 : t >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1,
            r = t >= CommonDefine_1.SECOND_PER_DAY ? 2 : t >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(t, e, r)
    }
    GetCurrentLevelRecord() {
        return this.ActivityData.GetLevelRecord(this.EndlessMode)
    }
    GetTotalScore() {
        return this.ActivityData.GetTotalScore(this.EndlessMode)
    }
    GetBestTotalScore() {
        return this.ActivityData.GetHistoryBestScore(this.EndlessMode)
    }
    GetLevelBuffList() {
        var e = this.GetCurrentLevelRecord().gG_;
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).NewTowerBuffs
    }
    GetLevelCanSelectBuffCount() {
        var e = this.GetCurrentLevelRecord().gG_;
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).NewTowerBuffCount
    }
    IsLevelCompleted(e) {
        return !e && !(!(e = this.ActivityData.GetLevelRecord(!1).Hif) || 0 < this.GetBossHpPercentage(e))
    }
    GetLastChallengeRound() {
        return this.GetCurrentLevelRecord().jif.length - 1
    }
    IsRoundChallenged(e) {
        return e <= this.GetLastChallengeRound()
    }
    HasChallengeAnyRound() {
        return 0 <= this.GetLastChallengeRound()
    }
    GetMaxChallengeRound() {
        var e = this.GetLastChallengeRound();
        return this.IsLastRound(e) ? e : e + 1
    }
    IsLastRound(e) {
        var t;
        return !this.EndlessMode && !((t = this.GetLastChallengeRound()) < 0 || e < t) && (t = this.GetCurrentLevelRecord(), this.GetRoundBossInfo(e).findIndex(e => 0 < e.HpPercentage) < 0 || this.IsLastRoundCheckLimit(t.gG_, e))
    }
    IsLastRoundCheckLimit(e, t) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).TeamLimit;
        return 0 !== e && t === e - 1
    }
    GetRoundBossRound(e) {
        let t = void 0;
        var r = this.GetCurrentLevelRecord(),
            i = this.IsRoundChallenged(e);
        return (t = i ? r.jif[e].Yif : r.Hif).UJ_
    }
    GetRoundBossInfo(e) {
        let t = void 0;
        var r = this.GetCurrentLevelRecord(),
            i = this.IsRoundChallenged(e);
        const n = (t = i ? r.jif[e].Yif : r.Hif).Wif,
            s = t.UJ_,
            o = this.GetBossHpPercentage(t);
        i = this.GetWaveBatch(r.gG_, n);
        const h = i.findIndex(e => e === n),
            a = [];
        return i.forEach((e, t) => {
            let r = 0;
            t === h ? r = o : t > h && (r = 100), a.push({
                WaveConfigId: e,
                Round: s,
                HpPercentage: r
            })
        }), a
    }
    GetPrevRoundBossInfo(e) {
        var t = this.GetRoundBossInfo(e);
        if (0 === e) t.forEach(e => {
            e.HpPercentage = 100
        });
        else {
            e = this.GetRoundBossInfo(e - 1);
            if (t[0].Round === e[0].Round) return e;
            t.forEach(e => {
                e.HpPercentage = 100
            })
        }
        return t
    }
    GetRecordPrevBossHpPercentage(t, r, i) {
        var n = this.GetCurrentLevelRecord();
        for (let e = Math.min(t, n.jif.length); 0 <= e; e--) {
            var s = n.jif[e].Yif;
            if (s?.Wif === r && s?.UJ_ === i) return this.GetBossHpPercentage(s)
        }
        return 100
    }
    GetBossHpPercentage(e) {
        return e.$7s ? 0 : (e = e.Qif, MathUtils_1.MathUtils.Clamp(e / 100, .01, 100))
    }
    GetWaveBatch(e, t) {
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(t).Wave,
            r = WheelTowerDefine_1.LEVEL_BOSS_NUM,
            t = Math.floor((t - 1) / r) * r + 1,
            i = t + r - 1,
            n = [];
        for (let e = t; e <= i; e++) n.push(e);
        const s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigListByLevelId(e),
            o = [];
        return n.forEach(e => {
            for (const t of s)
                if (t.Wave === e) {
                    o.push(t.Id);
                    break
                }
        }), o
    }
    GetRoundSelectBuffList(e) {
        return this.GetCurrentLevelRecord().jif[e].$As
    }
    GetRoundSelectRoleIdList(e) {
        return this.GetCurrentLevelRecord().jif[e].Xif.map(e => e.Q6n)
    }
    GetRoundScore(e) {
        return this.ActivityData.GetRoundScore(this.EndlessMode, e)
    }
    GetRoundTotalScore(e) {
        return this.ActivityData.GetRoundTotalScore(this.EndlessMode, e)
    }
    GetSelectedRoundTotalScore() {
        return this.GetRoundTotalScore(this.SelectedRound)
    }
    SetEndlessMode(e) {
        this.EndlessMode !== e && (this.EndlessMode = e, this.ResetSelectedData())
    }
    UpdateSelectRound(e, t = !1) {
        (this.SelectedRound !== e || t) && (this.ResetSelectedData(), this.SelectedEnergyInfo = this.ActivityData.GetRoundEnergyInfo(this.EndlessMode, e), this.SelectedRound = e, this.IsRoundChallenged(e)) && (this.SelectedBuff = this.GetRoundSelectBuffList(e)[0], this.SelectedRoleList = this.GetRoundSelectRoleIdList(e))
    }
    ResetSelectedData() {
        this.SelectedRound = -1, this.SelectedBuff = -1, this.SelectedRoleList.length = 0
    }
    CheckSelectTeamIsFull() {
        return this.SelectedRoleList.length >= this.GetTeamMaxRoleCount()
    }
    CheckSelectedRoleEnergyEnough() {
        var e = this.SelectedEnergyInfo;
        for (const t of this.SelectedRoleList)
            if (e.GetRoleEnergy(t) <= 0) return !1;
        return !0
    }
    CheckBuffIsSelected() {
        return 0 < this.SelectedBuff
    }
    CheckSelectedIsConflict() {
        return 0 !== this.CheckCurrentSelectConflict().length
    }
    CheckCurrentSelectConflict() {
        return this.CheckConflictList(this.SelectedRoleList)
    }
    CheckConflictList(e) {
        const t = [];
        return e.forEach(e => {
            e = this.CheckConflict(e);
            e && t.push(e)
        }), t
    }
    CheckConflict(t) {
        if (!(t <= 0)) {
            var r = this.IsTemplateRole(t);
            if (!r) {
                var i = this.SelectedEnergyInfo,
                    r = this.GetRoleInfo(t),
                    n = !i.GetWeaponCanUse(r.Weapon, t);
                let e = !1;
                for (const s of r.Phantom)
                    if (!i.GetPhantomCanUse(s, t)) {
                        e = !0;
                        break
                    } return n || e ? {
                    RoleId: t,
                    WeaponConflict: n,
                    PhantomConflict: e
                } : void 0
            }
        }
    }
    GetRoleInfo(e) {
        return {
            RoleId: e,
            Weapon: ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e).GetIncId(),
            Phantom: [...ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(e).GetIncrIdList()]
        }
    }
    TmpToSelect() {
        var t = [];
        for (let e = this.SelectedRoleList.length = 0; e < this.GetTeamMaxRoleCount(); e++) {
            var r = this.TmpSelectedRoleMap.get(e);
            void 0 !== r && t.push(r)
        }
        this.SelectedRoleList.push(...t)
    }
    SelectToTmp() {
        this.TmpSelectedRoleMap.clear(), this.SelectedRoleList.forEach((e, t) => {
            this.TmpSelectedRoleMap.set(t, e)
        })
    }
    SetTmpSelectRoleList(e) {
        this.TmpSelectedRoleMap.clear(), e.forEach((e, t) => {
            this.TmpSelectedRoleMap.set(t, e)
        })
    }
    TryAddOrDeleteRole(e) {
        var t, r = this.GetRoleSlot(e); - 1 === r ? 0 <= (t = this.Lof()) ? this.TmpSelectedRoleMap.set(t, e) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_TeamSelectFullTips") : this.TmpSelectedRoleMap.delete(r)
    }
    GetRoleSlot(t) {
        if (!(t <= 0))
            for (let e = 0; e < this.GetTeamMaxRoleCount(); e++)
                if (this.TmpSelectedRoleMap.get(e) === t) return e;
        return -1
    }
    IsSelectRole(e) {
        return 0 <= this.GetRoleSlot(e)
    }
    IsTempHasAnyEmptySlot() {
        return 0 <= this.Lof()
    }
    Lof() {
        for (let e = 0; e < this.GetTeamMaxRoleCount(); e++)
            if (!this.TmpSelectedRoleMap.has(e)) return e;
        return -1
    }
    GetRecordPopupData() {
        return this.T0f.get(this.EndlessMode)
    }
    SetRecordPopupData(e) {
        this.T0f.set(this.EndlessMode, e)
    }
    DeleteRecordPopupData() {
        this.T0f.delete(this.EndlessMode)
    }
    GetScoreResourceIdByLevel(e) {
        return WheelTowerDefine_1.levelItemMappingTable.get(e) ?? ""
    }
    GetRoundScoreLevel(e) {
        return 0
    }
    GetTotalScoreLevel(e) {
        var t, r, i = this.GetCurrentLevelRecord().gG_;
        let n = 0;
        for ([t, r] of ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(i).ScoreLevelRule) {
            if (!(e >= r)) break;
            n = t
        }
        return n
    }
    CheckInInstanceDungeon() {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), 47 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType)
    }
    GetIsEndlessUnlockedInInstance() {
        return !!this.lZf && !(this.lZf = !1)
    }
    SetIsEndlessUnlockedInInstance(e) {
        this.lZf = e
    }
    GetNextCycleRemainTime() {
        var e, t = this.ActivityData.CycleBeginTime;
        if (-1 !== t) return e = TimeUtil_1.TimeUtil.GetServerTime(), this.F0g(t - e)
    }
    F0g(e) {
        var t = (e = e <= 1 ? 1 : e) >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1,
            r = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, t, r).CountDownText
    }
    $Nr() {
        ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigList()?.forEach(e => {
            0 < e.AddBuffs.length && this.Rof.add(e.Id), 0 !== e.TemplateRoleId && (this.Tof.set(e.Id, e.TemplateRoleId), this.bof.set(e.TemplateRoleId, e.Id))
        })
    }
    wof() {
        this.Tof.clear(), this.bof.clear(), this.Rof.clear()
    }
    IsTemplateRole(e) {
        return this.bof.has(e)
    }
    GetTemplateRoleId(e) {
        return this.Tof.get(e) ?? 0
    }
    GetRealRoleId(e) {
        return this.bof.get(e) ?? 0
    }
    TryGetRealRoleId(e) {
        return this.IsTemplateRole(e) ? this.GetRealRoleId(e) : e
    }
    GetTemplateRoleDesc(e) {
        e = this.TryGetRealRoleId(e);
        return ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(e).TemplateDesc
    }
    IsEnhanceRole(e) {
        e = this.TryGetRealRoleId(e);
        return this.Rof.has(e)
    }
    GetRoleEnhanceDesc(e) {
        const r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(e),
            i = [];
        return displaySkillTypes.forEach(e => {
            var t = r.EnhanceSkillDesc.get(e),
                e = r.EnhanceSkillDescParam.get(e);
            void 0 !== t && void 0 !== e && i.push(this.Qdf(t, e.ArrayString))
        }), i
    }
    Qdf(e, t) {
        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e);
        return StringUtils_1.StringUtils.Format(e, ...t)
    }
    IsEnhanceSkill(e, t) {
        return !!this.IsEnhanceRole(e) && (t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(t).SkillType, void 0 !== this.GetRoleSkillEnhanceDescAndParam(e, t))
    }
    GetRoleSkillEnhanceDescAndParam(e, t) {
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRoleConfigByRoleId(e),
            r = e.EnhanceSkillDesc.get(t);
        if (r) {
            e = e.EnhanceSkillDescParam.get(t);
            if (e) return [r, e.ArrayString]
        }
    }
}
exports.WheelTowerModel = WheelTowerModel;
//# sourceMappingURL=WheelTowerModel.js.map