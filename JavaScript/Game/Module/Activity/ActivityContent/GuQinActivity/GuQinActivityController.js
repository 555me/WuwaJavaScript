"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuQinActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
GuQinActivityData_1 = require("./GuQinActivityData");
GuQinActivitySubView_1 = require("./GuQinActivitySubView");
class GuQinActivityController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.xpy = e =>
        {
            if (this.Data)
                for (const i of this.Data.GetTabDataMap().values())
                    for (const n of i.TaskList)
                        if (n.Id === e.vlu?.s5n)
                        {
                            var t = e.vlu.H6n;
                            if (n.TaskState === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken && t !== Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken) break;
                            n.TaskState = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Data.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Data.Id);
                            break
                        }
        };
        this.DSe = (e, t) =>
        {
            if (this.Data)
                for (const i of this.Data.GetTabDataMap().values())
                    for (const n of i.TaskList)
                        if (n.GetConfig().QuestId === e)
                        {
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Data.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Data.Id);
                            break
                        }
        }
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(22617; this.xpy)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(22617)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.DSe)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.DSe)
    }
    OnOpenView(e)
    {}
    async OnOpenSubView(e, t)
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync(e; this.Data)
    }
    OnGetActivityResource(e)
    {
        return "UiItem_QingxiaoActivityMain"
    }
    OnCreateSubPageComponent(e)
    {
        return new GuQinActivitySubView_1.GuQinActivitySubView
    }
    OnCreateActivityData(e)
    {
        return this.Data = new GuQinActivityData_1.GuQinActivityData;
        this.Data
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return UiManager_1.UiManager.IsViewOpen("GuQinActivityMainView")
    }
    RequestReward(t, i)
    {
        var e = new Protocol_1.Aki.Protocol.j0y;
        e.w6n = this.Data.Id;
        e.B6n = [t.Id], Net_1.Net.Call(29336, e; e =>
        {
            e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29336) : (t.TaskState = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken, i(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Data.Id))
        })
    }
}
exports.GuQinActivityController = GuQinActivityController;
//# sourceMappingURL=GuQinActivityController.js.map
