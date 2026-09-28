"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityTrapDefenseController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivitySubViewTrapDefense_1 = require("./ActivitySubViewTrapDefense");
ActivityTrapDefenseData_1 = require("./ActivityTrapDefenseData");
class ActivityTrapDefenseController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.nye = () =>
        {
            ModelManager_1.ModelManager.TrapDefenseModel.NeedOpenActivityMainView && this.tHu()
        }
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    tHu()
    {
        var e = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
        {
            UiManager_1.UiManager.OpenView("TrapDefenseMainView")
        });
        ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)
    }
    async OnOpenSubView(e)
    {
        return "TrapDefenseMainView" === e ? (ModelManager_1.ModelManager.TrapDefenseModel.OpenMainEntryView(), Promise.resolve(!0)) : Promise.resolve(!1)
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_TowerDefenseActivityMain"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivitySubViewTrapDefense_1.ActivitySubViewTrapDefense
    }
    OnCreateActivityData(e)
    {
        return this.Data = new ActivityTrapDefenseData_1.ActivityTrapDefenseData;
        this.Data
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(28586; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "A9c", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoChallengeUpdateNotify(e)
        }), Net_1.Net.Register(29453; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "P9c", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoRewardUpdateNotify(e)
        }), Net_1.Net.Register(24748; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "D9c", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoSpecialRewardUpdateNotify(e)
        }), Net_1.Net.Register(28334; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "U9c", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoTechUpdateNotify(e)
        }), Net_1.Net.Register(19038; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "lHc", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoBdUpdateNotify(e)
        }), Net_1.Net.Register(21201; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "fbd", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoBdBuffUpdateNotify(e)
        }), Net_1.Net.Register(22033; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "yKc", ["", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoTechPointUpdateNotify(e)
        })
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(28586), Net_1.Net.UnRegister(29453), Net_1.Net.UnRegister(24748), Net_1.Net.UnRegister(28334), Net_1.Net.UnRegister(19038)
    }
    RefreshActivityRedDot()
    {
        var e = this.Data?.Id;
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e)
    }
    OnShowActivityFirstUnlockView(e)
    {
        UiManager_1.UiManager.OpenView("TrapDefenseActivityUnlockView")
    }
}
exports.ActivityTrapDefenseController = ActivityTrapDefenseController;
//# sourceMappingURL=ActivityTrapDefenseController.js.map
