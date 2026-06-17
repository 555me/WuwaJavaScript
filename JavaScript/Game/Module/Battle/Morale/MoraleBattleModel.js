"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MoraleBattleModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
EXTRA_TEMP_MORALE_MAX_LEVEL_BUFF_ID = 632400018;
EXTRA_TEMP_MORALE_MAX_LEVEL = 100;
class MoraleBattleModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.NH1 = 0;
        this.vL1 = 0;
        this.Squ = 0;
        this.yL1 = 1;
        this.C91 = 0;
        this.p91 = 0;
        this.KN1 = 1;
        this.ML1 = !1;
        this.EL1 = !1;
        this.v91 = void 0;
        this.VH1 = void 0;
        this.NW1 = void 0;
        this.VW1 = void 0;
        this.Xdu = 0;
        this.Iyu = 1;
        this.r2u = !1;
        this.o2u = !1
    }
    OnInit()
    {

        return !0
    }
    OnLeaveLevel()
    {

        return this.v91 = void 0;
        this.VH1 = void 0;
        this.NW1 = void 0;
        this.VW1 = void 0, !(this.r2u = !1)
    }
    IsMoraleActive()
    {

        return this.ML1
    }
    SetMoraleActive(t)
    {

        this.ML1 = t
    }
    GetMoraleLevel()
    {

        return this.yL1
    }
    GetMoraleMaxLevel()
    {

        var t = this.y91();
        return t ? t.length - 1 : 1
    }
    GetLastMoraleLevel()
    {

        return this.Iyu
    }
    GetMoraleIndomitableLevel()
    {

        return this.KN1
    }
    GetTempMoraleLevel()
    {

        return this.C91
    }
    GetTempMoraleExp()
    {

        return this.p91
    }
    GetExpRatio()
    {

        return this.Xdu
    }
    GetTempMoraleMaxLevel()
    {

        var t = this.jW1();
        return t ? (this.r2u || (this.r2u = !0, ((ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity)?.GetComponent(187))?.HasBuff(EXTRA_TEMP_MORALE_MAX_LEVEL_BUFF_ID) ? this.o2u = !0 : this.o2u = !1); this.o2u ? t.length : Math.max(1, t.length - EXTRA_TEMP_MORALE_MAX_LEVEL)) : 1
    }
    GetMoraleMaxExp()
    {

        return 0 === this.Squ && (this.Squ = this.GetLevelExp(this.GetMoraleMaxLevel()));
        this.Squ
    }
    SetIsUnlockTempMoraleMaxLevel(t)
    {

        this.o2u = t
    }
    y91()
    {

        return this.v91 || (this.v91 = ConfigManager_1.ConfigManager.MoraleBattleConfig?.GetAllExpConfig() ?? []);
        this.v91
    }
    jW1()
    {

        var t;
        return !this.VH1 && (t = ConfigManager_1.ConfigManager.MoraleBattleConfig.GetMoraleConfig(this.NH1)?.BattleScoreId ?? 0; t = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreConfig(t)) && (this.VH1 = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(t.LevelGroupId));
        this.VH1
    }
    GetLevelExp(t)
    {

        var e = this.NW1?.get(t);
        if (void 0 !== e) return e;
        e = this.y91();
        if (0 <= t && t < e.length)
        {

            e = ConfigManager_1.ConfigManager.MoraleBattleConfig?.GetExpConfig(t);
            if (e) return this.NW1 || (this.NW1 = new Map);
            this.NW1.set(t, e.Experience), e.Experience
        }
        return 0
    }
    GetTempLevelExpRange(t)
    {

        const e = this.VW1?.get(t);
        if (void 0 !== e) return e;
        for (const i of this.jW1())
            if (i.Level === t || 1 === i.Level && 0 === t)
            {

                this.VW1 || (this.VW1 = new Map);
                const e = [i.LowerUpperLimits[0], i.LowerUpperLimits[1]];
                return 0 === t && (e[0] = 0, e[1] = i.LowerUpperLimits[0]);
                this.VW1.set(t, e), e
            } return [0, 0]
    }
    GetMoraleLevelUpExp(t)
    {

        let e = t ?? this.yL1;
        var t = this.GetMoraleMaxLevel();
        t = (e >= t && (e = t - 1); this.GetLevelExp(e));
        i = this.GetLevelExp(e + 1);
        return Math.max(0, i - t)
    }
    GetMoraleCurrentLevelExp()
    {

        var t;
        return 1 === this.yL1 ? this.vL1 : this.yL1 === this.GetMoraleMaxLevel() ? this.GetMoraleLevelUpExp(this.yL1 - 1) : (t = this.GetLevelExp(this.yL1 - 1), Math.max(0; this.vL1 - t))
    }
    GetMoraleCurrentExpProgress()
    {

        var t, e;
        return this.yL1 === this.GetMoraleMaxLevel() ? 1 : (t = this.GetMoraleCurrentLevelExp(), 0 !== (e = this.GetMoraleLevelUpExp()) ? t / e : 0)
    }
    GetTempMoraleLevelUpExp(t)
    {

        t = t ?? this.C91;
        t = this.GetTempLevelExpRange(t);
        return Math.max(0, t[1] - t[0])
    }
    GetTempMoraleLevelExp()
    {

        var t = this.GetTempLevelExpRange(this.C91);
        return Math.max(0; this.p91 - t[0])
    }
    GetTempMoraleExpProgress()
    {

        var t = this.GetTempMoraleLevelExp();
        e = this.GetTempMoraleLevelUpExp();
        return 0 !== e ? Math.min(1, t / e) : 0
    }
    HandleMoraleInfoNotify(t)
    {

        this.NH1 = t.RR1;
        this.Xdu = t.o_u;
        var e, i, s, r;
        h = t.g9n;
        this.EL1 || (this.y91(); this.GetMoraleMaxExp(); this.S91(t); this.EL1 = !0);
        this.IsMoraleActive() !== h && (this.SetMoraleActive(h), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleActiveChanged, h)), h ? (i = (h = this.yL1) + (e = this.C91) !== t.wR1 + t.PR1; s = Math.min(this.Squ, t.AR1); this.vL1 !== s && (r = this.vL1; this.vL1 = s; this.yL1 = t.wR1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleExpChanged, r; this.vL1, h; this.yL1)); this.p91 !== t.xR1 && (s = this.p91; this.p91 = t.xR1; this.C91 = t.PR1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleTempExpChanged, s; this.p91, e; this.C91)), i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleSumLevelChanged, h; this.yL1, e; this.C91); this.KN1 !== t.LR1 && (r = this.KN1; this.KN1 = t.LR1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleIndomitableLevelChanged, r; this.KN1)); 1 === t.x9n && (this.Iyu = h, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleBattleFail))) : this.S91(t)
    }
    S91(t)
    {

        this.vL1 = Math.min(this.Squ, t.AR1);
        this.yL1 = t.wR1;
        this.KN1 = t.LR1;
        this.C91 = t.PR1;
        this.p91 = t.xR1
    }
    GetMoraleLevelDiffType(t, e)
    {

        var i = (e ?? this.GetMoraleLevel() + this.GetTempMoraleLevel()) - t;
        e = ConfigManager_1.ConfigManager.MoraleBattleConfig.GetAllLevelDiffShowConfig();
        let s = 0;
        if (e)
            for (const r of e)
                if (i >= r.LevelDiffLower && i < r.LevelDiffUpper)
                {

                    2 < (s = r.MonsterLevelPattern) ? s = 2 : s < 0 && (s = 0);
                    break
                } return s
    }
}
exports.MoraleBattleModel = MoraleBattleModel;
//# sourceMappingURL=MoraleBattleModel.js.map
