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
        super(...arguments), this.nnC = 0, this.snC = 0, this.anC = 0, this.hnC = 0, this.lnC = 0, this._VC = !1, this.Y9C = void 0, this._nC = void 0, this.unC = void 0, this.cnC = void 0, this.IuC = 0, this.TuC = void 0, this.RuC = void 0, this.dnC = void 0, this.mnC = void 0, this.VW1 = new Map, this.fnC = !1, this.VH1 = void 0
    }
    OnInit() {
        return this.pnC(), !0
    }
    get ActivityId() {
        return this.nnC
    }
    get LevelId() {
        return this.snC
    }
    get InstanceId() {
        return this.anC
    }
    get IsInFlagChallengeDungeon() {
        return 0 < this.anC
    }
    get StrongholdId() {
        return this.lnC
    }
    set StrongholdId(e) {
        this.lnC = e
    }
    get AreaId() {
        return this.hnC
    }
    set AreaId(e) {
        this.hnC = e
    }
    get IsNeedShowMainView() {
        return this._VC
    }
    set IsNeedShowMainView(e) {
        this._VC = e
    }
    get SettleInfo() {
        return this.Y9C
    }
    HandleInstNotify(e) {
        var t = e.V2g,
            i = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(t),
            t = (this.snC = t, this.nnC = i.ActivityId, this.anC = i.InstId, e.H2g),
            i = (t && (this.unC.Level = t.F2g, this.unC.Exp = t.N2g, this._nC.Level = t.F2g, this._nC.Exp = t.N2g), e.j2g);
        i && (this.cnC.Level = i.F2g, this.cnC.Exp = i.N2g), this.IuC = e.voC, this.LuC(), this.buC(this.GetCalculatedLevel(), this.GetCalculatedLevelExp()), this.vnC(this.GetFixedLevel(), this.GetFixedLevelExp()), this.ynC(this.GetTempLevel(), this.GetTempLevelExp()), this.OnEnterInstance()
    }
    OnEnterInstance() {
        this.SetFlagChallengeBattleActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, !0)
    }
    HandleSettleNotify(e) {
        this.Y9C = {
            Level: this.GetFixedLevel(),
            CacheLevel: this.GetCacheLevel(),
            BoxLevel: this.GetBoxLevel()
        }, this.UpdateRoleTempLevelData(0, 0), this.UpdateBoxExp(0)
    }
    OnLeaveInstance() {
        this.IuC = 0, this.VW1.clear(), this.VH1 = void 0, this.snC = 0, this.nnC = 0, this.anC = 0, this.SetFlagChallengeBattleActive(!1)
    }
    IsFlagChallengeBattleActive() {
        return this.fnC
    }
    SetFlagChallengeBattleActive(e) {
        e !== this.fnC && (this.fnC = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, e))
    }
    GetTempFlagChallengeMaxLevel() {
        var e = this.jW1();
        return e ? e.length : 1
    }
    jW1() {
        var e;
        return !this.VH1 && (e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetActivityConfig(this.ActivityId)?.BattleScoreId ?? 0, e = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreConfig(e)) && (this.VH1 = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(e.LevelGroupId)), this.VH1
    }
    pnC() {
        this._nC = {
            Level: 0,
            Exp: 0
        }, this.unC = {
            Level: 0,
            Exp: 0
        }, this.cnC = {
            Level: 0,
            Exp: 0
        }, this.TuC = {
            Level: 0,
            Exp: 0
        }, this.RuC = {
            Level: 0,
            Exp: 0
        }, this.dnC = {
            Level: 0,
            Exp: 0
        }, this.mnC = {
            Level: 0,
            Exp: 0
        }, this.IuC = 0
    }
    GetTrainingDataList() {
        var e = new TrainingDegreeModel_1.TrainingData,
            t = new TrainingDegreeModel_1.TrainingData;
        return e.Icon = "SP_IconDeathKillEnemy", e.NameId = "Morale_32_Fail_ElimatePath", t.Icon = "SP_IconDeathCapturePoint", t.NameId = "Morale_32_Fail_OccupyPath", [t, e]
    }
    UpdateRoleLevelData(e, t) {
        this.vnC(this.GetFixedLevel(), this.GetFixedLevelExp()), this.unC.Level = e, this.unC.Exp = t, this.LuC();
        var e = this.GetPreCalculatedLevelExp(),
            t = this.GetCalculatedLevelExp(),
            i = this.GetPreCalculatedLevel(),
            s = this.GetCalculatedLevel();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "局内绩效等级更新", ["PreExp", e], ["CurExp", t], ["PreLevel", i], ["CurLevel", s]), e === t && i === s || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeExpChanged, e, t, i, s), this.SnC()
    }
    UpdateRoleTempLevelData(e, t) {
        this.ynC(this.GetTempLevel(), this.GetTempLevelExp()), this.cnC.Level = e, this.cnC.Exp = t;
        e = this.GetPreTempLevelExp(), t = this.GetTempLevelExp();
        e !== t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTempExpChanged, e, t, this.GetPreTempLevel(), this.GetTempLevel()), this.SnC()
    }
    UpdateBoxExp(e) {
        this.IuC = e, this.LuC();
        var e = this.GetPreCalculatedLevelExp(),
            t = this.GetCalculatedLevelExp(),
            i = this.GetPreCalculatedLevel(),
            s = this.GetCalculatedLevel();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "局内宝箱经验更新", ["PreExp", e], ["CurExp", t], ["PreLevel", i], ["CurLevel", s]), e === t && i === s || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeExpChanged, e, t, i, s), this.SnC()
    }
    SnC() {
        this.GetPreTotalLevel() !== this.GetTotalLevel() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTotalLevelChanged, this.GetPreCalculatedLevel(), this.GetCalculatedLevel(), this.GetPreTempLevel(), this.GetTempLevel())
    }
    buC(e, t) {
        this.RuC.Level = e, this.RuC.Exp = t
    }
    vnC(e, t) {
        this.dnC.Level = e, this.dnC.Exp = t
    }
    ynC(e, t) {
        this.mnC.Level = e, this.mnC.Exp = t
    }
    GetFixedLevel() {
        return this.unC.Level
    }
    GetFixedLevelExp() {
        return this.unC.Exp
    }
    GetTempLevel() {
        return this.cnC.Level
    }
    GetTempLevelExp() {
        return this.cnC.Exp
    }
    GetBoxLevel() {
        return this.GetCalculatedLevel() - this.GetFixedLevel()
    }
    GetBoxExp() {
        return this.IuC
    }
    GetCalculatedLevel() {
        return this.TuC.Level
    }
    GetCalculatedLevelExp() {
        return this.TuC.Exp
    }
    GetPreCalculatedLevel() {
        return this.RuC.Level
    }
    GetPreCalculatedLevelExp() {
        return this.RuC.Exp
    }
    LuC() {
        this.buC(this.GetCalculatedLevel(), this.GetCalculatedLevelExp());
        let e = this.GetFixedLevel();
        for (var t = this.GetFixedLevelExp() + this.GetBoxExp(), i = ModelManager_1.ModelManager.FlagChallengeModel.GetMaxLevel(this.ActivityId); e < i && !(t < ModelManager_1.ModelManager.FlagChallengeModel.GetLevelExp(this.ActivityId, e + 1));) e++;
        this.TuC.Level = e, this.TuC.Exp = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeCalculatedLevelUpdate, this.GetCalculatedLevel())
    }
    GetTotalLevel() {
        return this.GetCalculatedLevel() + this.GetTempLevel()
    }
    GetTotalLevelExp() {
        return this.GetCalculatedLevelExp()
    }
    GetPreFixedLevel() {
        return this.dnC.Level
    }
    GetPreFixedLevelExp() {
        return this.dnC.Exp
    }
    GetPreTempLevel() {
        return this.mnC.Level
    }
    GetPreTempLevelExp() {
        return this.mnC.Exp
    }
    GetPreTotalLevel() {
        return this.GetPreCalculatedLevel() + this.GetPreTempLevel()
    }
    GetPreTotalLevelExp() {
        return this.GetPreCalculatedLevelExp()
    }
    GetCacheLevel() {
        return this._nC.Level
    }
    GetCacheLevelExp() {
        return this._nC.Exp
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