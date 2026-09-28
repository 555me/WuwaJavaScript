"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopState = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../../Ui/UiManager");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
class DangoBrawlShopState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    constructor()
    {
        super(...arguments);
        this.JMM = !1;
        this.nye = () =>
        {
            this.ZMM();
            this.fNv();
            this.nbS()
        }
    }
    Enter(e)
    {}
    async EnterAsync(e)
    {
        ModelManager_1.ModelManager.LoadingModel?.IsLoading ? (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye); this.JMM = !0) : await this.sbS()
    }
    async nbS()
    {
        await this.sbS()
    }
    async sbS()
    {
        var e;
        a = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        void 0 !== a && (ModelManager_1.ModelManager.DangoBrawlModel.CreateViewData(a), await UiManager_1.UiManager.OpenViewAsync("DangoBrawlBackpackView", a); a.GetShopRound() <= 1 ? (e = a.InstBase?.e8n ?? 0; a = a.InstBase?.nz0 ?? 0, await UiManager_1.UiManager.OpenViewAsync("DangoBrawlLevelDetailView", Object.assign(new DangoBrawlInterface_1.DangoBrawlLevelDetailViewOpenData,
        {
            LevelId: e,
            RetryCount: a,
            OnCloseCallback: () =>
            {
                UiManager_1.UiManager.OpenView("DangoBrawlShopStateTips")
            }
        }))) : UiManager_1.UiManager.OpenView("DangoBrawlShopStateTips"))
    }
    Exit(e)
    {}
    async ExitAsync(e)
    {
        this.ZMM(), ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()?.CancelInteractionIfAny();
        e === DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState ? await UiManager_1.UiManager.CloseAndOpenViewAsync("DangoBrawlBackpackView", "DangoBrawlLoadingView", void 0) : e !== DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle && UiManager_1.UiManager.CloseView("DangoBrawlBackpackView"), ModelManager_1.ModelManager.DangoBrawlModel.CleanViewData()
    }
    ZMM()
    {
        this.JMM && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye); this.JMM = !1)
    }
    fNv()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[ShopState] BattleManager 为空") : e.LoadEntityResource()
    }
}
exports.DangoBrawlShopState = DangoBrawlShopState;
//# sourceMappingURL=DangoBrawlShopState.js.map
