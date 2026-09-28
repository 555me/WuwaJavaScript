"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFightingState = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlFightingState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    constructor()
    {
        super(...arguments);
        this.ReportReady = !1
    }
    Enter(e)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e !== DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState && e !== DangoBrawlDefine_1.EDangoBrawlFsmState.LoadingBattle && (a?.InitTimerSystem(); this.ReportReady = a?.CheckDangoReady() ?? !1; this.ReportReady) && ModelManager_1.ModelManager.DangoBrawlModel.ApplyPlayRate()
    }
    async EnterAsync(e)
    {
        e !== DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState && e !== DangoBrawlDefine_1.EDangoBrawlFsmState.LoadingBattle || await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestStartFight()
    }
    SetReportReady()
    {
        var e;
        this.ReportReady || (e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(); this.ReportReady = e?.CheckDangoReady() ?? !1; this.ReportReady && (e?.InitTimerSystem(), ModelManager_1.ModelManager.DangoBrawlModel.ApplyPlayRate()))
    }
    Tick(e)
    {
        var a;
        this.IsTickValid() && ((a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()).FightingClock.Tick(e), a?.BattleReportPlayer?.Tick(e))
    }
    Exit(e)
    {
        this.ReportReady = !1
    }
    IsTickValid()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.CheckDangoReady() ?? !1
    }
}
exports.DangoBrawlFightingState = DangoBrawlFightingState;
//# sourceMappingURL=DangoBrawlFightingState.js.map
