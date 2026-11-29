"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLoadingBattleState = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityGameplayEntitySystem_1 = require("../../../../../ActivityGamePlay/ActivityGameplayEntity/ActivityGameplayEntitySystem");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlLoadingBattleState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    constructor()
    {
        super(...arguments);
        this.nye = () =>
        {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye);
            var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
            void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[LoadingBattleState] WorldDone 时 BattleManager 为空"), ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.FinishEntityReadyPromise(!1)) : this.BtM(t)
        }
    }
    async EnterAsync(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[LoadingBattleState] BattleManager 为空") : void 0 === e.SelfEntity || void 0 === e.OpponentEntity ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[LoadingBattleState] 获取团子 Entity 失败", ["Self", e.SelfEntity], ["Opponent", e.OpponentEntity]) : (ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.CreateEntityReadyPromise("DangoBrawlActorInit"), ModelManager_1.ModelManager.LoadingModel?.IsLoading ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye) : await this.BtM(e))
    }
    async BtM(t)
    {
        await t.LoadEntityResource(), ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.FinishEntityReadyPromise(!0), await t.GetBattleFsm().ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState)
    }
    Exit(t)
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye)
    }
}
exports.DangoBrawlLoadingBattleState = DangoBrawlLoadingBattleState;
//# sourceMappingURL=DangoBrawlLoadingBattleState.js.map
