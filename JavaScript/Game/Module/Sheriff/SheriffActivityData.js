"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffActivityData = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityData_1 = require("../Activity/ActivityData");
SHERIFF_UNLOCK_RED_DOT_CACHE_KEY = 100;
SHERIFF_TERMINAL_FIRST_OPEN_RED_DOT_CACHE_KEY = 101;
class SheriffActivityData extends ActivityData_1.ActivityBaseData
{
    OnInit(e)
    {}
    PhraseEx(e)
    {
        this.GetIfFirstOpen() && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, SHERIFF_TERMINAL_FIRST_OPEN_RED_DOT_CACHE_KEY, 0, 0) && ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, SHERIFF_TERMINAL_FIRST_OPEN_RED_DOT_CACHE_KEY, 0, 0, 1)
    }
    GetExternalButtonRedPointName()
    {
        return "CommonActivityPage"
    }
    GetExternalButtonRedPointId()
    {
        return this.Id
    }
    GetExDataRedPointShowState()
    {
        return !!this.IsUnLock() && (!!ModelManager_1.ModelManager.SheriffModel.CheckShopRedDot() || this.IsUnlockRedDotActive())
    }
    GetTerminalRedPointShowState()
    {
        return !!this.CheckIfInShowTime() && !this.IsHiddenByConfig() && (!!this.IsTerminalFirstOpenRedDotActive() || this.GetExDataRedPointShowState())
    }
    IsTerminalFirstOpenRedDotActive()
    {
        return !!this.IsUnLock() && 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, SHERIFF_TERMINAL_FIRST_OPEN_RED_DOT_CACHE_KEY, 0, 0)
    }
    IsUnlockRedDotActive()
    {
        return !!this.IsUnLock() && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, SHERIFF_UNLOCK_RED_DOT_CACHE_KEY, 0, 0)
    }
    ReadTerminalFirstOpenRedDot()
    {
        this.AhS() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    ReadRedDot()
    {
        this.IsUnLock() && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, SHERIFF_UNLOCK_RED_DOT_CACHE_KEY, 0, 0, 1); this.AhS(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    AhS()
    {
        return !!this.IsTerminalFirstOpenRedDotActive() && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, SHERIFF_TERMINAL_FIRST_OPEN_RED_DOT_CACHE_KEY, 0, 0, 2), !0)
    }
}
exports.SheriffActivityData = SheriffActivityData;
//# sourceMappingURL=SheriffActivityData.js.map
