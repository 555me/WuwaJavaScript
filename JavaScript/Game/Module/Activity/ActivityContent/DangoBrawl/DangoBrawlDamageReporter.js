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
        this.sPS = new DangoBrawlBattleLogAggregator_1.DangoBrawlBattleLogAggregator
    }
    GetLog()
    {
        return this.sPS
    }
    Report(e)
    {
        var r = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        a = DangoBrawlDamageReporter.aPS(e.Source) ? e.TargetFighterUid : e.SourceFighterUid;
        a = r?.GetIsSelfByFighterUid(a) ?? !1;
        DangoBrawlDamageReporter.hPS(e.Source) ? (this.sPS.AddDamage(e, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged, a, !1)) : DangoBrawlDamageReporter.aPS(e.Source) ? (this.sPS.AddHeal(e, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged, a, !0)) : 5 !== e.Source && Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "未纳入战斗日志统计的来源", ["source", e.Source], ["sourceConfigId", e.SourceConfigId], ["value", e], ["isSelfSide", a]);
        this.lPS(e), DangoBrawlDamageReporter._PS(e.Source) && r?.PlayHitFlash(e.TargetFighterUid)
    }
    static _PS(e)
    {
        return 0 === e
    }
    lPS(e)
    {
        var r, a;
        t = this.uPS(e);
        void 0 !== t && (this.cPS(e.TargetFighterUid, t); r = t.SceneDamageConfig; t = t.UIDamageConfig, 0 !== r || 0 !== t) && (a = 4 === e.Source || 7 === e.Source || 5 === e.Source || 6 === e.Source, 0 !== r && ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.ShowSceneDamageText(r, e.TargetFighterUid, e.Value, e.IsCrit, a), 0 !== t && DangoBrawlDamageReporter.dPS(e.Source)) && (0 === e.SourceItemUid ? DangoBrawlDamageReporter.mPS(e.Source) && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[DispatchDamageText] 配置了 UI 飘字(UIDamageConfig!=0) 但来源无道具 UID(SourceItemUid=0)", ["source", e.Source], ["uiDamageConfigId", t], ["targetFighterUid", e.TargetFighterUid]) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDamageUiText, e, t))
    }
    static mPS(e)
    {
        return 6 !== e && 2 !== e && 3 !== e && 7 !== e && 5 !== e
    }
    static dPS(e)
    {
        return 1 !== e
    }
    ReportEffectShow(e, r)
    {
        var a;
        0 !== r && (void 0 === (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetEffectConfigById(r)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[ReportEffectShow] Effect 配置查不到", ["ownerFighterUid", e], ["effectId", r]) : 0 !== a.ShowId && (void 0 === (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDamageShowConfig(a.ShowId)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[ReportEffectShow] DamageShow 配置查不到", ["ownerFighterUid", e], ["effectId", r]) : this.cPS(e, a)))
    }
    cPS(e, r)
    {
        var a = r.TargetDA;
        t = r.OppositeDA;
        (a || t) && ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.ShowDamageDA(e, a, t, r.DAInternal)
    }
    uPS(e)
    {
        var r = ConfigManager_1.ConfigManager.DangoBrawlConfig;
        if (0 !== e.ShowType) return r.GetDamageShowConfig(e.ShowType);
        const a = r.GetActivityConfigById(ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityId);
        return void 0 !== a && 0 !== (e = 4 === (e = e.Source) ? a.DamageTxtHeal : 5 === e ? a.DamageTxtShield : 7 === e ? a.DamageTxtLifeSteal : a.DamageTxtNormal) ? r.GetDamageShowConfig(e) : void 0
    }
    Reset()
    {
        this.sPS.Reset()
    }
    static hPS(e)
    {
        return 0 === e || 1 === e || 8 === e || 3 === e
    }
    static aPS(e)
    {
        return 4 === e || 7 === e
    }
}
exports.DangoBrawlDamageReporter = DangoBrawlDamageReporter;
//# sourceMappingURL=DangoBrawlDamageReporter.js.map
