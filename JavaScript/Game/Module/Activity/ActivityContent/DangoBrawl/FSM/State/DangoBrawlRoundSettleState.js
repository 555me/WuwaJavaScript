"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoundSettleState = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../../Ui/UiManager");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
class DangoBrawlRoundSettleState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    constructor()
    {
        super(...arguments);
        this.IsFinalRoundRecord = void 0
    }
    Enter(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlEnterRoundSettle), ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate();
        var a;
        t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[RoundSettleState] BattleManager 为空，无法决定下一个状态") : (a = t.IsWin ?? !1, UiManager_1.UiManager.OpenView(a ? "DangoBrawlRoundSuccessSettleView" : "DangoBrawlRoundFailureSettleView"); this.IsFinalRoundRecord = t.IsFinalRound())
    }
    Tick(e)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        void 0 !== a?.FightingClock && (a.FightingClock.Tick(e), a.BattleReportPlayer?.Tick(e))
    }
    Exit(e)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        a?.ClearTimerSystem(), a?.DestroyBattleReportPlayer()
    }
}
exports.DangoBrawlRoundSettleState = DangoBrawlRoundSettleState;
//# sourceMappingURL=DangoBrawlRoundSettleState.js.map
