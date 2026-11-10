"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlDamageReporter = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
DangoBrawlBattleLogAggregator_1 = require("./DangoBrawlBattleLogAggregator");
class DangoBrawlDamageReporter
{
    constructor()
    {
        this.U6S = new DangoBrawlBattleLogAggregator_1.DangoBrawlBattleLogAggregator
    }
    GetLog()
    {
        return this.U6S
    }
    Report(e)
    {
        var r = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        a = DangoBrawlDamageReporter.B6S(e.Source) ? e.TargetFighterUid : e.SourceFighterUid;
        a = r?.GetIsSelfByFighterUid(a) ?? !1;
        DangoBrawlDamageReporter.x6S(e.Source) ? (this.U6S.AddDamage(e, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged, a, !1)) : DangoBrawlDamageReporter.B6S(e.Source) ? (this.U6S.AddHeal(e, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged, a, !0)) : 5 !== e.Source && Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "未纳入战斗日志统计的来源", ["source", e.Source], ["sourceConfigId", e.SourceConfigId], ["value", e], ["isSelfSide", a]);
        this.k6S(e), DangoBrawlDamageReporter.G6S(e.Source) && r?.PlayHitFlash(e.TargetFighterUid)
    }
    static G6S(e)
    {
        return 0 === e
    }
    k6S(e)
    {
        var r, a;
        t = this.O6S(e);
        void 0 !== t && (this.q6S(e.TargetFighterUid, t); r = t.SceneDamageConfig; t = t.UIDamageConfig, 0 !== r || 0 !== t) && (a = 4 === e.Source || 7 === e.Source || 5 === e.Source || 6 === e.Source, 0 !== r && ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.ShowSceneDamageText(r, e.TargetFighterUid, e.Value, e.IsCrit, a), 0 !== t && DangoBrawlDamageReporter.F6S(e.Source)) && (0 === e.SourceItemUid ? DangoBrawlDamageReporter.N6S(e.Source) && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[DispatchDamageText] 配置了 UI 飘字(UIDamageConfig!=0) 但来源无道具 UID(SourceItemUid=0)", ["source", e.Source], ["uiDamageConfigId", t], ["targetFighterUid", e.TargetFighterUid]) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDamageUiText, e, t))
    }
    static N6S(e)
    {
        return 6 !== e && 2 !== e && 3 !== e && 7 !== e && 5 !== e
    }
    static F6S(e)
    {
        return 1 !== e
    }
    ReportEffectShow(e, r)
    {
        var a;
        0 !== r && (void 0 === (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetEffectConfigById(r)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[ReportEffectShow] Effect 配置查不到", ["ownerFighterUid", e], ["effectId", r]) : 0 !== a.ShowId && (void 0 === (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDamageShowConfig(a.ShowId)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[ReportEffectShow] DamageShow 配置查不到", ["ownerFighterUid", e], ["effectId", r]) : this.q6S(e, a)))
    }
    q6S(e, r)
    {
        var a = r.TargetDA;
        t = r.OppositeDA;
        (a || t) && ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.ShowDamageDA(e, a, t, r.DAInternal)
    }
    O6S(e)
    {
        var r = ConfigManager_1.ConfigManager.DangoBrawlConfig;
        if (0 !== e.ShowType) return r.GetDamageShowConfig(e.ShowType);
        const a = r.GetActivityConfigById(ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityId);
        return void 0 !== a && 0 !== (e = 4 === (e = e.Source) ? a.DamageTxtHeal : 5 === e ? a.DamageTxtShield : 7 === e ? a.DamageTxtLifeSteal : a.DamageTxtNormal) ? r.GetDamageShowConfig(e) : void 0
    }
    Reset()
    {
        this.U6S.Reset()
    }
    static x6S(e)
    {
        return 0 === e || 1 === e || 8 === e || 3 === e
    }
    static B6S(e)
    {
        return 4 === e || 7 === e
    }
}
exports.DangoBrawlDamageReporter = DangoBrawlDamageReporter;
//# sourceMappingURL=DangoBrawlDamageReporter.js.map
