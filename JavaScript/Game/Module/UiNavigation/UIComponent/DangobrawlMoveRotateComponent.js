"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlMoveRotateComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlMoveRotateComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    ShouldShow()
    {
        var e = this.CurrentHovered;
        e = void 0 !== e && void 0 !== this.FsmSourceUid && e.Id === this.FsmSourceUid;
        return this.InputPlatform !== DangoBrawlDefine_1.EInputPlatform.Mobile && (this.IsDragging || e)
    }
    OnRelease(e)
    {
        var t = this.DraggingUid ?? this.FsmSourceUid ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.Dispatcher?.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Rotate, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangobrawlMoveRotateHotKeyNotify)
    }
}
exports.DangobrawlMoveRotateComponent = DangobrawlMoveRotateComponent;
//# sourceMappingURL=DangobrawlMoveRotateComponent.js.map
