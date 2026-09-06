"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlOpenItemTipsComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
HotKeyComponent_1 = require("./HotKeyComponent");
class DangobrawlOpenItemTipsComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnRelease(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify)
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
}
exports.DangobrawlOpenItemTipsComponent = DangobrawlOpenItemTipsComponent;
//# sourceMappingURL=DangobrawlOpenItemTipsComponent.js.map
