"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlReplaceComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlReplaceComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    ShouldShow()
    {
        var e = this.FsmSourceUid ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        n = this.CurrentHovered;
        return this.InputPlatform === DangoBrawlDefine_1.EInputPlatform.Pc && this.IsHolding && (this.Dispatcher?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim, e) ?? !1) && void 0 !== n && void 0 !== this.FsmSourceUid && n.Id === this.FsmSourceUid
    }
    OnRelease(e)
    {
        this.Dispatcher?.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim; this.FsmSourceUid ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangobrawlReplaceHotKeyNotify)
    }
}
exports.DangobrawlReplaceComponent = DangobrawlReplaceComponent;
//# sourceMappingURL=DangobrawlReplaceComponent.js.map
