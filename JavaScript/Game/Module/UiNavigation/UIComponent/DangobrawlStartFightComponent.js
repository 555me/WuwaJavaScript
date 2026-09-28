"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlStartFightComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlStartFightComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    constructor()
    {
        super(...arguments);
        this.qQv = () =>
        {
            this.RequestRefresh()
        };
        this.lhM = (e, t) =>
        {
            this.RequestRefresh()
        }
    }
    ShouldShow()
    {
        return this.Registry?.GetBackpackView()?.IsFightBtnInteractive() ?? !1
    }
    OnRelease(e)
    {
        this.Registry?.GetBackpackView()?.ClickFightBtn()
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.lhM)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.lhM), super.OnRemoveEventListener()
    }
}
exports.DangobrawlStartFightComponent = DangobrawlStartFightComponent;
//# sourceMappingURL=DangobrawlStartFightComponent.js.map
