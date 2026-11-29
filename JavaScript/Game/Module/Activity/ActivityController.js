"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputManager_1 = require("../../Ui/Input/InputManager");
UiManager_1 = require("../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
ActivityCommonDefine_1 = require("./ActivityCommonDefine");
ActivityManager_1 = require("./ActivityManager");
CHECKGAP = 6e5;
class ActivityController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.OnAddEvents();
        this.OnRegisterNetEvent(), ActivityManager_1.ActivityManager.Init();
        this.OnAddOpenViewCheckFunction(), InputManager_1.InputManager.RegisterOpenViewFunc("CommonActivityView", ActivityController.y4e), !(ActivityController.A1h = !1)
    }
    static OnClear()
    {
        return this.OnRemoveEvents();
        this.OnUnRegisterNetEvent(), ActivityManager_1.ActivityManager.Clear();
        this.R6t();
        this.OnRemoveOpenViewCheckFunction();
        ActivityController.A1h = !1;
        this.DisableRefreshTimer(), !0
    }
    static EnableRefreshTimer(e)
    {
        void 0 === this.GOe && (this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.o3i, e, void 0, void 0))
    }
    static DisableRefreshTimer()
    {
        void 0 !== this.GOe && (this.drg.clear(), TimerSystem_1.GameplayTimerSystem.Remove(this.GOe); this.GOe = void 0)
    }
    static RegisterRefreshTimerDelegate(e)
    {
        this.drg.add(e)
    }
    static UnregisterRefreshTimerDelegate(e)
    {
        this.drg.delete(e)
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("CommonActivityView", ActivityController.CheckCanOpen, "ActivityController.CheckCanOpen")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("CommonActivityView", ActivityController.CheckCanOpen)
    }
    static CheckCanOpenWithoutPrompt()
    {
        return !!ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) && 0 !== ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities().length
    }
    static ShowActivityRefreshAndBackToBattleView()
    {
        var e = () =>
        {
            UiManager_1.UiManager.ResetToBattleView()
        };
        t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115);
        t.FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    static rYa()
    {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(224);
        ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, ActivityController.Q5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, ActivityController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LocalStorageInitPlayerId, ActivityController.I4e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnReceiveActivityData, ActivityController.AFe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, ActivityController.g3e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CrossDay, ActivityController._Mo)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, ActivityController.Q5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, ActivityController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LocalStorageInitPlayerId, ActivityController.I4e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnReceiveActivityData, ActivityController.AFe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, ActivityController.g3e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CrossDay, ActivityController._Mo)
    }
    static InitActivity(e)
    {}
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(15215, ActivityController.T4e), Net_1.Net.Register(23880, ActivityController.L4e)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(15215), Net_1.Net.UnRegister(23880)
    }
    static R6t()
    {
        void 0 !== this.zaa && (TimerSystem_1.GameplayTimerSystem.Remove(this.zaa); this.zaa = void 0)
    }
    static P3e()
    {
        this.R6t();
        this.zaa = TimerSystem_1.GameplayTimerSystem.Forever(this.Zaa, CHECKGAP, void 0, void 0, void 0, !1)
    }
    static OpenActivityById(e = 0; t = 4; i = void 0, r)
    {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) ? 0 === ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities().length ? (ControllerHolder_1.ControllerHolder.ActivityController.rYa(), !1) : (UiManager_1.UiManager.IsViewOpen("CommonActivityView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewChange, e) : UiManager_1.UiManager.OpenView("CommonActivityView", [t, e, i], r), !0) : (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable"), !1)
    }
    static OpenActivityContentView(e)
    {
        ActivityManager_1.ActivityManager.GetActivityController(e.Type).OpenView(e)
    }
    static JumpToViewOrOpenPreGuideQuest(e, t; i = void 0; r = void 0)
    {
        var o = e.GetActivityOpenStatus();
        0 === o ? UiManager_1.UiManager.OpenView(t, i ?? e, r) : 1 === o && (t = e.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", t))
    }
    static JumpAndLogToView(e, t; i = void 0; r = void 0)
    {
        this.JumpToViewOrOpenPreGuideQuest(e, t, i ?? e, r), ModelManager_1.ModelManager.ActivityModel.SendActivityViewJumpClickLogData(e)
    }
    static JumpAndLogByCallback(e, t)
    {
        var i;
        1 <= t.length ? (t(i = ModelManager_1.ModelManager.ActivityModel.GetDefaultActivityViewJumpClickLogData(e)), ModelManager_1.ModelManager.ActivityModel.SendActivityViewJumpClickLogData(i)) : (t(), ModelManager_1.ModelManager.ActivityModel.SendActivityViewJumpClickLogData(e))
    }
    static RequestReadActivity(t)
    {
        var e;
        t?.GetIfFirstOpen() && ((e = new Protocol_1.Aki.Protocol.M$n).w6n = t.Id, Net_1.Net.Call(22385, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25675), ModelManager_1.ModelManager.ActivityModel.OnReceiveActivityRead(t.Id)
        })), ModelManager_1.ModelManager.ActivityModel.OnReceiveActivityRead(t.Id)
    }
    static RequestPreOpenActivity(t, i)
    {
        var e;
        t?.CanPreOpen() && ((e = new Protocol_1.Aki.Protocol.ak_).w6n = t.Id, Net_1.Net.Call(22797, e; e =>
        {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16417), i?.(!1)) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityPreOpen, t.Id), i?.(!0)) : i?.(!1)
        }))
    }
    static CreateActivityData(e)
    {
        return ActivityManager_1.ActivityManager.GetActivityController(e.h5n).CreateActivityData(e)
    }
    static IsOpeningActivityRelativeView(e)
    {
        e = ActivityManager_1.ActivityManager.GetActivityController(e);
        return !!e && e.GetIsOpeningActivityRelativeView()
    }
    static OpenActivityConditionView(e)
    {
        e && (e = new ActivityCommonDefine_1.ActivityConditionGroupData(e), UiManager_1.UiManager.OpenView("ActivityConditionView", e))
    }
    static CheckIsActivityClose(e, t)
    {
        if (t) ModelManager_1.ModelManager.ActivityModel.GetActivityById(t)?.CheckIfClose() && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView();
        else if (e)
            for (const i of ModelManager_1.ModelManager.ActivityModel.GetActivitiesByType(e))
                if (i.CheckIfClose()) return void ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
    }
}
exports.ActivityController = ActivityController, (_a = ActivityController).zaa = void 0;
ActivityController.A1h = !1;
ActivityController.GOe = void 0;
ActivityController.drg = new Set;
ActivityController.o3i = e =>
{
    if (0 !== _a.drg.size)
        for (const t of _a.drg) t(e)
};
ActivityController.y4e = () =>
{
    ActivityController.OpenActivityById(0, 3)
};
ActivityController.CheckCanOpen = () =>
{
    return ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) ? 0 !== ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities().length : (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable"), !1)
};
ActivityController.D4e = () =>
{
    ModelManager_1.ModelManager.ActivityModel.RefreshShowingActivities()
};
ActivityController.AFe = (e, t) =>
{
    ActivityController.InitActivity(e)
};
ActivityController.I4e = () =>
{
    ModelManager_1.ModelManager.ActivityModel.InitCache()
};
ActivityController.Q5e = () =>
{
    _a.P3e()
};
ActivityController.nye = () =>
{
    ActivityController.A1h || (ActivityController.A1h = !0, ControllerHolder_1.ControllerHolder.GameModeController.AddWorldDoneBlocker(_a.DRM))
};
ActivityController.DRM = async () =>
{
    await _a.RequestActivityData() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDataInitComplete)
};
ActivityController.g3e = e =>
{
    for (const i of e)
    {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i);
        if (t && ActivityController.IsOpeningActivityRelativeView(t.Type)) return void _a.ShowActivityRefreshAndBackToBattleView()
    }
};
ActivityController._Mo = () =>
{
    _a.RequestActivityData().then(e =>
    {
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 38, "[CrossDay][Activity] 跨天活动数据刷新完成"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityCrossDayRefresh))
    })
};
ActivityController.Zaa = () =>
{
    _a.RequestActivityData()
};
ActivityController.RequestActivityData = async () =>
{
    return !!ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) && new Promise(t =>
    {
        var e = new Protocol_1.Aki.Protocol.v$n;
        Net_1.Net.Call(24362, e; e =>
        {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16547), t(!1)) : (ModelManager_1.ModelManager.ActivityModel.OnReceiveMessageData(e.Yps), ModelManager_1.ModelManager.ActivityModel.InitCache(), t(!0)) : t(!1)
        })
    })
};
ActivityController.T4e = e =>
{
    ModelManager_1.ModelManager.ActivityModel.OnActivityUpdate(e.Yps), ActivityController.D4e()
};
ActivityController.L4e = e =>
{
    ModelManager_1.ModelManager.ActivityModel.OnDisableActivity(e.Jps), ActivityController.D4e()
};
//# sourceMappingURL=ActivityController.js.map
