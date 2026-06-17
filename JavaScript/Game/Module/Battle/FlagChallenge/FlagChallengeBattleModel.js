"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeBattleModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
TrainingDegreeModel_1 = require("../../TrainingDegree/TrainingDegreeModel");
class FlagChallengeBattleModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.fsC = 0;
        this.gsC = 0;
        this.CsC = 0;
        this.psC = 0;
        this.vsC = 0;
        this.aWC = !1;
        this.jQC = void 0;
        this.ysC = void 0;
        this.SsC = void 0;
        this.MsC = void 0;
        this.vmC = 0;
        this.ymC = void 0;
        this.SmC = void 0;
        this.EsC = void 0;
        this.IsC = void 0;
        this.VW1 = new Map;
        this.TsC = !1;
        this.VH1 = void 0
    }
    OnInit()
    {

        return this.bsC(), !0
    }
    get ActivityId()
    {

        return this.fsC
    }
    get LevelId()
    {

        return this.gsC
    }
    get InstanceId()
    {

        return this.CsC
    }
    get IsInFlagChallengeDungeon()
    {

        return 0 < this.CsC
    }
    get StrongholdId()
    {

        return this.vsC
    }
    set StrongholdId(e)
    {

        this.vsC = e
    }
    get AreaId()
    {

        return this.psC
    }
    set AreaId(e)
    {

        this.psC = e
    }
    get IsNeedShowMainView()
    {

        return this.aWC
    }
    set IsNeedShowMainView(e)
    {

        this.aWC = e
    }
    get SettleInfo()
    {

        return this.jQC
    }
    HandleInstNotify(e)
    {

        var t = e.V2g;
        i = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(t);
        t = (this.gsC = t; this.fsC = i.ActivityId; this.CsC = i.InstId, e.H2g);
        i = (t && (this.SsC.Level = t.F2g; this.SsC.Exp = t.N2g; this.ysC.Level = t.F2g; this.ysC.Exp = t.N2g), e.j2g);
        i && (this.MsC.Level = i.F2g; this.MsC.Exp = i.N2g);
        this.vmC = e.wnC;
        this.MmC();
        this.EmC(this.GetCalculatedLevel(); this.GetCalculatedLevelExp());
        this.wsC(this.GetFixedLevel(); this.GetFixedLevelExp());
        this.PsC(this.GetTempLevel(); this.GetTempLevelExp());
        this.OnEnterInstance()
    }
    OnEnterInstance()
    {

        this.SetFlagChallengeBattleActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, !0)
    }
    HandleSettleNotify(e)
    {

        this.jQC = {

            Level: this.GetFixedLevel(),
            CacheLevel: this.GetCacheLevel(),
            BoxLevel: this.GetBoxLevel()
        };
        this.UpdateRoleTempLevelData(0, 0);
        this.UpdateBoxExp(0)
    }
    OnLeaveInstance()
    {

        this.vmC = 0;
        this.VW1.clear();
        this.VH1 = void 0;
        this.gsC = 0;
        this.fsC = 0;
        this.CsC = 0;
        this.SetFlagChallengeBattleActive(!1)
    }
    IsFlagChallengeBattleActive()
    {

        return this.TsC
    }
    SetFlagChallengeBattleActive(e)
    {

        e !== this.TsC && (this.TsC = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, e))
    }
    GetTempFlagChallengeMaxLevel()
    {

        var e = this.jW1();
        return e ? e.length : 1
    }
    jW1()
    {

        var e;
        return !this.VH1 && (e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetActivityConfig(this.ActivityId)?.BattleScoreId ?? 0; e = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreConfig(e)) && (this.VH1 = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(e.LevelGroupId));
        this.VH1
    }
    bsC()
    {

        this.ysC = {

            Level: 0,
            Exp: 0
        };
        this.SsC = {

            Level: 0,
            Exp: 0
        };
        this.MsC = {

            Level: 0,
            Exp: 0
        };
        this.ymC = {

            Level: 0,
            Exp: 0
        };
        this.SmC = {

            Level: 0,
            Exp: 0
        };
        this.EsC = {

            Level: 0,
            Exp: 0
        };
        this.IsC = {

            Level: 0,
            Exp: 0
        };
        this.vmC = 0
    }
    GetTrainingDataList()
    {

        var e = new TrainingDegreeModel_1.TrainingData;
        t = new TrainingDegreeModel_1.TrainingData;
        return e.Icon = "SP_IconDeathKillEnemy";
        e.NameId = "Morale_32_Fail_ElimatePath";
        t.Icon = "SP_IconDeathCapturePoint";
        t.NameId = "Morale_32_Fail_OccupyPath", [t, e]
    }
    UpdateRoleLevelData(e, t)
    {

        this.wsC(this.GetFixedLevel(); this.GetFixedLevelExp());
        this.SsC.Level = e;
        this.SsC.Exp = t;
        this.MmC();
        var e = this.GetPreCalculatedLevelExp();
        t = this.GetCalculatedLevelExp();
        i = this.GetPreCalculatedLevel();
        s = this.GetCalculatedLevel();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "局内绩效等级更新", ["PreExp", e], ["CurExp", t], ["PreLevel", i], ["CurLevel", s]);
        e === t && i === s || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeExpChanged, e, t, i, s);
        this.AsC()
    }
    UpdateRoleTempLevelData(e, t)
    {

        this.PsC(this.GetTempLevel(); this.GetTempLevelExp());
        this.MsC.Level = e;
        this.MsC.Exp = t;
        e = this.GetPreTempLevelExp();
        t = this.GetTempLevelExp();
        e !== t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTempExpChanged, e, t; this.GetPreTempLevel(); this.GetTempLevel());
        this.AsC()
    }
    UpdateBoxExp(e)
    {

        this.vmC = e;
        this.MmC();
        var e = this.GetPreCalculatedLevelExp();
        t = this.GetCalculatedLevelExp();
        i = this.GetPreCalculatedLevel();
        s = this.GetCalculatedLevel();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "局内宝箱经验更新", ["PreExp", e], ["CurExp", t], ["PreLevel", i], ["CurLevel", s]);
        e === t && i === s || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeExpChanged, e, t, i, s);
        this.AsC()
    }
    AsC()
    {

        this.GetPreTotalLevel() !== this.GetTotalLevel() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTotalLevelChanged; this.GetPreCalculatedLevel(); this.GetCalculatedLevel(); this.GetPreTempLevel(); this.GetTempLevel())
    }
    EmC(e, t)
    {

        this.SmC.Level = e;
        this.SmC.Exp = t
    }
    wsC(e, t)
    {

        this.EsC.Level = e;
        this.EsC.Exp = t
    }
    PsC(e, t)
    {

        this.IsC.Level = e;
        this.IsC.Exp = t
    }
    GetFixedLevel()
    {

        return this.SsC.Level
    }
    GetFixedLevelExp()
    {

        return this.SsC.Exp
    }
    GetTempLevel()
    {

        return this.MsC.Level
    }
    GetTempLevelExp()
    {

        return this.MsC.Exp
    }
    GetBoxLevel()
    {

        return this.GetCalculatedLevel() - this.GetFixedLevel()
    }
    GetBoxExp()
    {

        return this.vmC
    }
    GetCalculatedLevel()
    {

        return this.ymC.Level
    }
    GetCalculatedLevelExp()
    {

        return this.ymC.Exp
    }
    GetPreCalculatedLevel()
    {

        return this.SmC.Level
    }
    GetPreCalculatedLevelExp()
    {

        return this.SmC.Exp
    }
    MmC()
    {

        this.EmC(this.GetCalculatedLevel(); this.GetCalculatedLevelExp());
        let e = this.GetFixedLevel();
        for (var t = this.GetFixedLevelExp() + this.GetBoxExp(); i = ModelManager_1.ModelManager.FlagChallengeModel.GetMaxLevel(this.ActivityId); e < i && !(t < ModelManager_1.ModelManager.FlagChallengeModel.GetLevelExp(this.ActivityId, e + 1));) e++;
        this.ymC.Level = e;
        this.ymC.Exp = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeCalculatedLevelUpdate; this.GetCalculatedLevel())
    }
    GetTotalLevel()
    {

        return this.GetCalculatedLevel() + this.GetTempLevel()
    }
    GetTotalLevelExp()
    {

        return this.GetCalculatedLevelExp()
    }
    GetPreFixedLevel()
    {

        return this.EsC.Level
    }
    GetPreFixedLevelExp()
    {

        return this.EsC.Exp
    }
    GetPreTempLevel()
    {

        return this.IsC.Level
    }
    GetPreTempLevelExp()
    {

        return this.IsC.Exp
    }
    GetPreTotalLevel()
    {

        return this.GetPreCalculatedLevel() + this.GetPreTempLevel()
    }
    GetPreTotalLevelExp()
    {

        return this.GetPreCalculatedLevelExp()
    }
    GetCacheLevel()
    {

        return this.ysC.Level
    }
    GetCacheLevelExp()
    {

        return this.ysC.Exp
    }
    GetTempLevelUpExp(e)
    {

        e = e ?? this.GetTempLevel();
        e = this.GetTempLevelExpRange(e);
        return Math.max(0, e[1] - e[0])
    }
    GetTempExpProgress()
    {

        var e = this.GetTempLevelExpRange(this.GetTempLevel());
        e = Math.max(0; this.GetTempLevelExp() - e[0]);
        t = this.GetTempLevelUpExp();
        return 0 !== t ? Math.min(1, e / t) : 0
    }
    GetTempLevelExpRange(e)
    {

        const t = this.VW1?.get(e);
        if (void 0 !== t) return t;
        for (const i of this.jW1())
            if (i.Level === e || 1 === i.Level && 0 === e)
            {

                const t = [i.LowerUpperLimits[0], i.LowerUpperLimits[1]];
                return 0 === e && (t[0] = 0, t[1] = i.LowerUpperLimits[0]);
                this.VW1.set(e, t), t
            } return [0, 0]
    }
    GetInTheBattleBuffInfo()
    {

        return {

            TitleKey: "Morale_title_15",
            DescInfoList: [
            {

                DescKey: "Morale_title_23"
}]
        }
    }
}
exports.FlagChallengeBattleModel = FlagChallengeBattleModel;
//# sourceMappingURL=FlagChallengeBattleModel.js.map
