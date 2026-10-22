"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlJumpQucikCombineComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlCombineUtil_1 = require("../../Activity/ActivityContent/DangoBrawl/Util/DangoBrawlCombineUtil");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class DangobrawlJumpQucikCombineComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor()
    {
        super(...arguments);
        this.EIM = [DangoBrawlDefine_1.EDragSourceKind.Bag, DangoBrawlDefine_1.EDragSourceKind.Bench];
        this.IIM = (e, t) =>
        {
            this.TIM()
        };
        this.sjS = () =>
        {
            this.TIM()
        }
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.IIM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.IIM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.sjS)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.IIM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.IIM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.sjS)
    }
    OnRelease(e)
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.GetBackpackView()?.GetFirstCombineItemRootItem();
        t?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationMousePositionForView(t)
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.TIM()
    }
    TIM()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        e = void 0 !== e && 0 < DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetCombineDataListAll(e; this.EIM).length;
        this.SetVisibleMode(2, e)
    }
}
exports.DangobrawlJumpQucikCombineComponent = DangobrawlJumpQucikCombineComponent;
//# sourceMappingURL=DangobrawlJumpQucikCombineComponent.js.map
