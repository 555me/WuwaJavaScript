"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlHotKeyComponentBase = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
HotKeyComponent_1 = require("./HotKeyComponent");
class DangobrawlHotKeyComponentBase extends HotKeyComponent_1.HotKeyComponent
{
    constructor()
    {
        super(...arguments);
        this.wOM = void 0;
        this.YeM = e =>
        {
            this.RequestRefresh()
        };
        this.ZsM = (e, t) =>
        {
            this.RequestRefresh()
        };
        this.tm = () =>
        {
            this.RequestRefresh()
        };
        this.Pgt = (e, t) =>
        {
            this.RequestRefresh()
        };
        this.Kgo = () =>
        {
            this.RequestRefresh()
        }
    }
    get Touch()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()
    }
    get Fsm()
    {
        return this.Touch?.GetInteractionFsm()
    }
    get Dispatcher()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetOperationDispatcher()
    }
    get Registry()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()
    }
    get InputPlatform()
    {
        return this.Touch?.GetInputPlatform()
    }
    get IsHolding()
    {
        return this.Fsm?.IsHolding() ?? !1
    }
    get IsSticky()
    {
        return this.Fsm?.IsSticky() ?? !1
    }
    get IsDragging()
    {
        return void 0 !== this.Touch?.DraggingUid
    }
    get DraggingUid()
    {
        return this.Touch?.DraggingUid
    }
    get FsmSourceUid()
    {
        return this.Touch?.FsmSourceUid
    }
    get CurrentOperatingUid()
    {
        return this.DraggingUid ?? this.FsmSourceUid ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    get CurrentSelection()
    {
        return this.Touch?.GetContext().GetSelection()
    }
    get CurrentHovered()
    {
        return this.Touch?.GetContext().GetHoveredItem()
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.wOM = e;
        this.SetVisibleMode(2; this.ShouldShow())
    }
    RequestRefresh()
    {
        this.wOM?.MarkRefreshHotKeyDirty()
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ZsM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ZsM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), super.OnRemoveEventListener()
    }
}
exports.DangobrawlHotKeyComponentBase = DangobrawlHotKeyComponentBase;
//# sourceMappingURL=DangobrawlHotKeyComponentBase.js.map
