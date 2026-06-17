"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FlagChallengeData_1 = require("./Data/FlagChallengeData");
class FlagChallengeModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.VaC = new Map, this.NW1 = new Map, this.RmC = new Map, this.LmC = new Map,
            this.eEC = new Set
    }
    ParseActivityData(e, t) {
        let r = this.VaC.get(e);
        r || ((r = new FlagChallengeData_1.FlagChallengeData)
            .ActivityId = e, this.VaC.set(e, r)), r.ParseActivityData(t), this.UpdateTeleportData(t.pvC)
    }
    GetFlagChallengeData(e) {
        return this.VaC.get(e)
    }
    UpdateTaskData(e) {
        e.forEach(e => {
            var t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetTaskConfig(e.s5n);
            this.GetFlagChallengeData(t.ActivityId)
                ?.UpdateTaskData(e)
        })
    }
    UpdateLevelData(e) {
        e.forEach(e => {
            var t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(e.s5n);
            this.GetFlagChallengeData(t.ActivityId)
                ?.UpdateLevelData(e)
        })
    }
    UpdateStrongholdData(e) {
        e.forEach(e => {
            var t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetStrongholdConfig(e.s5n),
                t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(t
                .ChallengeLevelId);
            this.GetFlagChallengeData(t.ActivityId)
                ?.UpdateStrongholdData(t.Id, e)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeUpdateStrongholdData)
    }
    GetStrongholdData(e) {
        var t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetStrongholdConfig(e),
            t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(t.ChallengeLevelId);
        return this.GetFlagChallengeData(t.ActivityId)
            ?.GetStrongholdData(e)
    }
    UpdateRoleLevelData(e, t) {
        this.GetFlagChallengeData(e)
            .UpdateRoleLevelData(t)
    }
    CheckActivityTabRedoDotState(e) {
        return this.HasCanReceiveTask(e) || this.HasNewUnlockLevel(e)
    }
    HasCanReceiveTask(e) {
        e = this.GetFlagChallengeData(e);
        return !!e && e.HasCanReceiveTask()
    }
    SaveFormationInfo(e, t) {
        this.GetFlagChallengeData(e)
            ?.SaveFormationInfo(t)
    }
    HasNewUnlockLevel(e) {
        e = this.GetFlagChallengeData(e);
        return !!e && e.HasLevelNewlyUnlocked()
    }
    GetLevelDiffType(e, t, r) {
        var a = (r ?? this.GetFixedLevel(e)) - t,
            r = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelDiffShowConfigList();
        let n = 0;
        if (r)
            for (const i of r)
                if (a >= i.LevelDiffLower && a < i.LevelDiffUpper) {
                    2 < (n = i.LevelPattern) ? n = 2 : n < 0 && (n = 0);
                    break
                } return n
    }
    GetLevelRecommendStrongholdId(e, t, r) {
        var a = this.GetFlagChallengeData(e);
        if (r)
            for (const l of r)
                if (!a.IsAreaAllBossStrongholdPass(l)) return this.GetAreaRecommendStrongholdId(e, l);
        var n, i, r = a.GetLevelAreaDataList(t),
            o = r.length;
        for ([n, i] of r.entries())
            if (!a.IsAreaAllBossStrongholdPass(i.Id) || n === o - 1) return this.GetAreaRecommendStrongholdId(e,
                i.Id);
        return a.GetLevelStrongholdDataList(t)[0].Id
    }
    GetAreaRecommendStrongholdId(e, t) {
        e = this.GetFlagChallengeData(e)
            .GetAreaStrongholdDataList(t);
        let r = !1,
            a = void 0;
        for (const n of e)
            if (!n.IsBossStronghold())
                if (n.IsPass) a = n.Id;
                else {
                    if (n.IsUnlocked()) return n.Id;
                    r = !0
                } if (r && void 0 !== a) return a;
        for (const i of e)
            if (i.IsBossStronghold())
                if (i.IsPass) a = i.Id;
                else if (i.IsUnlocked()) return i.Id;
        return void 0 !== a ? a : e[0].Id
    }
    GetRecommendLevel(e, t = !0) {
        e = this.GetFlagChallengeData(e)
            .GetLevelDataList();
        let r = void 0;
        for (const a of e) {
            if (a.IsUnlocked()) return a.Id;
            a.IsCompleted() && (r = a)
        }
        if (t) return (r || e[0])
            .Id
    }
    GetFixedLevel(e) {
        return (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
                .ModelManager.FlagChallengeBattleModel : this.GetFlagChallengeData(e))
            .GetFixedLevel()
    }
    GetFixedLevelExp(e) {
        return (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
                .ModelManager.FlagChallengeBattleModel : this.GetFlagChallengeData(e))
            .GetFixedLevelExp()
    }
    GetCalculatedLevel(e) {
        return ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
            .ModelManager.FlagChallengeBattleModel.GetCalculatedLevel() : this.GetFlagChallengeData(e)
            .GetFixedLevel()
    }
    GetCalculatedLevelExp(e) {
        return ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
            .ModelManager.FlagChallengeBattleModel.GetCalculatedLevelExp() : this.GetFlagChallengeData(e)
            .GetFixedLevelExp()
    }
    GetTempLevel(e) {
        return (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
                .ModelManager.FlagChallengeBattleModel : this.GetFlagChallengeData(e))
            .GetTempLevel()
    }
    GetTempLevelExp(e) {
        return (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
                .ModelManager.FlagChallengeBattleModel : this.GetFlagChallengeData(e))
            .GetTempLevelExp()
    }
    GetTotalLevel(e) {
        return (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
                .ModelManager.FlagChallengeBattleModel : this.GetFlagChallengeData(e))
            .GetTotalLevel()
    }
    GetTotalLevelExp(e) {
        return (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? ModelManager_1
                .ModelManager.FlagChallengeBattleModel : this.GetFlagChallengeData(e))
            .GetTotalLevelExp()
    }
    GetLevelExp(e, t) {
        let r = this.NW1.get(e);
        r || (r = new Map, this.NW1.set(e, r));
        var a = r.get(t);
        return void 0 !== a ? a : (a = ConfigManager_1.ConfigManager.FlagChallengeConfig
            .GetRoleLevelConfigByActivityIdAndLevel(e, t), r.set(t, a.Experience), a.Experience)
    }
    GetMaxLevel(e) {
        let t = this.RmC.get(e);
        var r;
        return void 0 === t && (r = ConfigManager_1.ConfigManager.FlagChallengeConfig
            .GetRoleLevelConfigListByActivityId(e), t = r.length - 1, this.RmC.set(e, t)), t
    }
    GetMaxLevelExp(e) {
        let t = this.LmC.get(e);
        var r;
        return void 0 === t && (r = this.GetMaxLevel(e), r = ConfigManager_1.ConfigManager.FlagChallengeConfig
            .GetRoleLevelConfigByActivityIdAndLevel(e, r), t = r.Experience, this.LmC.set(e, t)), t
    }
    GetTargetLevelUpExp(e, t) {
        let r = t ?? this.GetFixedLevel(e);
        t = this.GetMaxLevel(e), r >= t && (r = t - 1), t = this.GetLevelExp(e, r), e = this.GetLevelExp(e, r +
            1);
        return Math.max(0, e - t)
    }
    GetTargetLevelExp(e, t, r) {
        t = t ?? this.GetFixedLevel(e), r = r ?? this.GetFixedLevelExp(e);
        return 1 === t || 0 === t ? r : t === this.GetMaxLevel(e) ? this.GetTargetLevelUpExp(e, t) : (e = this
            .GetLevelExp(e, t), Math.max(0, r - e))
    }
    GetTargetLevelExpProgress(e, t, r) {
        var a = t ?? this.GetFixedLevel(e);
        return a === this.GetMaxLevel(e) ? 1 : (t = this.GetTargetLevelExp(e, t, r), 0 !== (r = this
            .GetTargetLevelUpExp(e, a)) ? t / r : 0)
    }
    IsReachTargetLevel(e, t) {
        return this.GetTotalLevel(e) >= t
    }
    UpdateTeleportData(e) {
        e.forEach(e => {
            this.eEC.add(e)
        })
    }
    IsTeleportUnlock(e) {
        return this.eEC.has(e)
    }
    GetAllRoleAttrAddList(e) {
        var t, r, a = this.GetTotalLevel(e),
            n = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleGrowthConfigListByActivityId(e);
        if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "未找到角色成长配置", [
            "ActivityId", e
        ]), [];
        let i = 0,
            o = 0,
            l = 0;
        for ([t, r] of n.entries()) {
            if (a <= r.Level) break;
            var s = n[t + 1],
                s = s ? Math.min(a, s.Level) - r.Level : a - r.Level;
            i += r.LifeMaxRatio * s, o += r.AtkRatio * s, l += r.DefRatio * s
        }
        const g = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAllAttrAddIdList();
        e = [i, o, l];
        const h = [];
        return e.forEach((e, t) => {
            t = g[t], t = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(t);
            h.push({
                IconPath: t?.Icon ?? "",
                NameKey: t?.Name ?? "",
                Value: `+${e/100}%`
            })
        }), h
    }
    GetAllRoleAttrAddDesc(e) {
        var t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleGrowthConfigListByActivityId(e);
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("FlagChallenge", 97, "未找到角色成长配置", [
            "ActivityId", e
        ]), "";
        var r, a, n, i = this.GetTotalLevel(e) + 1;
        let o = void 0;
        for (let e = t.length - 1; 0 <= e; e--) {
            var l = t[e];
            if (i > l.Level) {
                o = l;
                break
            }
        }
        return o ? (r = o.LifeMaxRatio / 100, a = o.AtkRatio / 100, n = o.DefRatio / 100, StringUtils_1
            .StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "Morale_32_Buff_KeepLevel"), a + "%", r + "%", n + "%")) : (Log_1.Log.CheckError() && Log_1
            .Log.Error("FlagChallenge", 97, "未找到角色成长等级区间", ["ActivityId", e], ["Level", i]), "")
    }
}
exports.FlagChallengeModel = FlagChallengeModel;
//# sourceMappingURL=FlagChallengeModel.js.map
