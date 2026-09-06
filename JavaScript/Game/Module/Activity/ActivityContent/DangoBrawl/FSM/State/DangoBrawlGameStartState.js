"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlGameStartState = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlGameStartState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    Enter(e)
    {
        var a;
        t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[GameStartState] BattleManager 为空，无法决定下一个状态") : (a = t.IsRestoreFight ? DangoBrawlDefine_1.EDangoBrawlFsmState.LoadingBattle : DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState; t.GetBattleFsm()?.ChangeState(a))
    }
    Exit(e)
    {}
}
exports.DangoBrawlGameStartState = DangoBrawlGameStartState;
//# sourceMappingURL=DangoBrawlGameStartState.js.map
