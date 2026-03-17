"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBattleModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    TrainingDegreeModel_1 = require("../../TrainingDegree/TrainingDegreeModel");
class FlagChallengeBattleModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.qoC = 0, this.OoC = 0, this.GoC = 0, this.FoC = 0, this.NoC = 0, this.QIC = !1, this.hTC = void 0, this.VoC = void 0, this.HoC = void 0, this.joC = void 0, this.f_C = 0, this.g_C = void 0, this.C_C = void 0, this.$oC = void 0, this.WoC = void 0, this.VW1 = new Map, this.KoC = !1, this.VH1 = void 0
    }
    OnInit() {
        return this.YoC(), !0
    }
    get ActivityId() {
        return this.qoC
    }
    get LevelId() {
        return this.OoC
    }
    get InstanceId() {
        return this.GoC
    }
    get IsInFlagChallengeDungeon() {
        return 0 < this.GoC
    }
    get StrongholdId() {
        return this.NoC
    }
    set StrongholdId(e) {
        this.NoC = e
    }
    get AreaId() {
        return this.FoC
    }
    set AreaId(e) {
        this.FoC = e
    }
    get IsNeedShowMainView() {
        return this.QIC
    }
    set IsNeedShowMainView(e) {
        this.QIC = e
    }
    get SettleInfo() {
        return this.hTC
    }
    HandleInstNotify(e) {
        var t = e._qg,
            i = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(t),
            t = (this.OoC = t, this.qoC = i.ActivityId, this.GoC = i.InstId, e.uqg),
            i = (t && (this.HoC.Level = t.hqg, this.HoC.Exp = t.lqg, this.VoC.Level = t.hqg, this.VoC.Exp = t.lqg), e.cqg);
        i && (this.joC.Level = i.hqg, this.joC.Exp = i.lqg), this.f_C = e.HrC, this.p_C(), this.v_C(this.GetCalculatedLevel(), this.GetCalculatedLevelExp()), this.JoC(this.GetFixedLevel(), this.GetFixedLevelExp()), this.zoC(this.GetTempLevel(), this.GetTempLevelExp()), this.OnEnterInstance()
    }
    OnEnterInstance() {
        this.SetFlagChallengeBattleActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, !0)
    }
    HandleSettleNotify(e) {
        this.hTC = {
            Level: this.GetFixedLevel(),
            CacheLevel: this.GetCacheLevel(),
            BoxLevel: this.GetBoxLevel()
        }, this.UpdateRoleTempLevelData(0, 0), this.UpdateBoxExp(0)
    }
    OnLeaveInstance() {
        this.UpdateBoxExp(0), this.VW1.clear(), this.VH1 = void 0, this.OoC = 0, this.qoC = 0, this.GoC = 0, this.SetFlagChallengeBattleActive(!1)
    }
    IsFlagChallengeBattleActive() {
        return this.KoC
    }
    SetFlagChallengeBattleActive(e) {
        e !== this.KoC && (this.KoC = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, e))
    }
    GetTempFlagChallengeMaxLevel() {
        var e = this.jW1();
        return e ? e.length : 1
    }
    jW1() {
        var e;
        return !this.VH1 && (e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetActivityConfig(this.ActivityId)?.BattleScoreId ?? 0, e = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreConfig(e)) && (this.VH1 = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(e.LevelGroupId)), this.VH1
    }
    YoC() {
        this.VoC = {
            Level: 0,
            Exp: 0
        }, this.HoC = {
            Level: 0,
            Exp: 0
        }, this.joC = {
            Level: 0,
            Exp: 0
        }, this.g_C = {
            Level: 0,
            Exp: 0
        }, this.C_C = {
            Level: 0,
            Exp: 0
        }, this.$oC = {
            Level: 0,
            Exp: 0
        }, this.WoC = {
            Level: 0,
            Exp: 0
        }, this.f_C = 0
    }
    GetTrainingDataList() {
        var e = new TrainingDegreeModel_1.TrainingData,
            t = new TrainingDegreeModel_1.TrainingData;
        return e.Icon = "SP_IconDeathKillEnemy", e.NameId = "Morale_32_Fail_ElimatePath", t.Icon = "SP_IconDeathCapturePoint", t.NameId = "Morale_32_Fail_OccupyPath", [t, e]
    }
    UpdateRoleLevelData(e, t) {
        this.JoC(this.GetFixedLevel(), this.GetFixedLevelExp()), this.HoC.Level = e, this.HoC.Exp = t, this.p_C();
        var e = this.GetPreCalculatedLevelExp(),
            t = this.GetCalculatedLevelExp(),
            i = this.GetPreCalculatedLevel(),
            s = this.GetCalculatedLevel();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "局内绩效等级更新", ["PreExp", e], ["CurExp", t], ["PreLevel", i], ["CurLevel", s]), e === t && i === s || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeExpChanged, e, t, i, s), this.ZoC()
    }
    UpdateRoleTempLevelData(e, t) {
        this.zoC(this.GetTempLevel(), this.GetTempLevelExp()), this.joC.Level = e, this.joC.Exp = t;
        e = this.GetPreTempLevelExp(), t = this.GetTempLevelExp();
        e !== t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTempExpChanged, e, t, this.GetPreTempLevel(), this.GetTempLevel()), this.ZoC()
    }
    UpdateBoxExp(e) {
        this.f_C = e, this.p_C();
        var e = this.GetPreCalculatedLevelExp(),
            t = this.GetCalculatedLevelExp(),
            i = this.GetPreCalculatedLevel(),
            s = this.GetCalculatedLevel();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "局内宝箱经验更新", ["PreExp", e], ["CurExp", t], ["PreLevel", i], ["CurLevel", s]), e === t && i === s || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeExpChanged, e, t, i, s), this.ZoC()
    }
    ZoC() {
        this.GetPreTotalLevel() !== this.GetTotalLevel() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTotalLevelChanged, this.GetPreCalculatedLevel(), this.GetCalculatedLevel(), this.GetPreTempLevel(), this.GetTempLevel())
    }
    v_C(e, t) {
        this.C_C.Level = e, this.C_C.Exp = t
    }
    JoC(e, t) {
        this.$oC.Level = e, this.$oC.Exp = t
    }
    zoC(e, t) {
        this.WoC.Level = e, this.WoC.Exp = t
    }
    GetFixedLevel() {
        return this.HoC.Level
    }
    GetFixedLevelExp() {
        return this.HoC.Exp
    }
    GetTempLevel() {
        return this.joC.Level
    }
    GetTempLevelExp() {
        return this.joC.Exp
    }
    GetBoxLevel() {
        return this.GetCalculatedLevel() - this.GetFixedLevel()
    }
    GetBoxExp() {
        return this.f_C
    }
    GetCalculatedLevel() {
        return this.g_C.Level
    }
    GetCalculatedLevelExp() {
        return this.g_C.Exp
    }
    GetPreCalculatedLevel() {
        return this.C_C.Level
    }
    GetPreCalculatedLevelExp() {
        return this.C_C.Exp
    }
    p_C() {
        this.v_C(this.GetCalculatedLevel(), this.GetCalculatedLevelExp());
        let e = this.GetFixedLevel();
        for (var t = this.GetFixedLevelExp() + this.GetBoxExp(), i = ModelManager_1.ModelManager.FlagChallengeModel.GetMaxLevel(this.ActivityId); e < i && !(t < ModelManager_1.ModelManager.FlagChallengeModel.GetLevelExp(this.ActivityId, e + 1));) e++;
        this.g_C.Level = e, this.g_C.Exp = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeCalculatedLevelUpdate, this.GetCalculatedLevel())
    }
    GetTotalLevel() {
        return this.GetCalculatedLevel() + this.GetTempLevel()
    }
    GetTotalLevelExp() {
        return this.GetCalculatedLevelExp()
    }
    GetPreFixedLevel() {
        return this.$oC.Level
    }
    GetPreFixedLevelExp() {
        return this.$oC.Exp
    }
    GetPreTempLevel() {
        return this.WoC.Level
    }
    GetPreTempLevelExp() {
        return this.WoC.Exp
    }
    GetPreTotalLevel() {
        return this.GetPreCalculatedLevel() + this.GetPreTempLevel()
    }
    GetPreTotalLevelExp() {
        return this.GetPreCalculatedLevelExp()
    }
    GetCacheLevel() {
        return this.VoC.Level
    }
    GetCacheLevelExp() {
        return this.VoC.Exp
    }
    GetTempLevelUpExp(e) {
        e = e ?? this.GetTempLevel(), e = this.GetTempLevelExpRange(e);
        return Math.max(0, e[1] - e[0])
    }
    GetTempExpProgress() {
        var e = this.GetTempLevelExpRange(this.GetTempLevel()),
            e = Math.max(0, this.GetTempLevelExp() - e[0]),
            t = this.GetTempLevelUpExp();
        return 0 !== t ? Math.min(1, e / t) : 0
    }
    GetTempLevelExpRange(e) {
        const t = this.VW1?.get(e);
        if (void 0 !== t) return t;
        for (const i of this.jW1())
            if (i.Level === e || 1 === i.Level && 0 === e) {
                const t = [i.LowerUpperLimits[0], i.LowerUpperLimits[1]];
                return 0 === e && (t[0] = 0, t[1] = i.LowerUpperLimits[0]), this.VW1.set(e, t), t
            } return [0, 0]
    }
    GetInTheBattleBuffInfo() {
        return {
            TitleKey: "Morale_title_15",
            DescInfoList: [{
                DescKey: "Morale_title_23"
            }]
        }
    }
}
exports.FlagChallengeBattleModel = FlagChallengeBattleModel;
//# sourceMappingURL=FlagChallengeBattleModel.js.map