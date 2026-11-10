"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DragContext = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
class DragContext
{
    constructor()
    {
        this.DragLayer = void 0;
        this.ljS = void 0;
        this.gh1 = void 0
    }
    Start()
    {}
    Stop()
    {
        this.DragLayer = void 0;
        this.gh1 = void 0;
        this.ljS = void 0
    }
    GetHoveredItem()
    {
        return this.ljS
    }
    IsHovered(e, t)
    {
        return this.ljS?.Source === e && this.ljS?.Id === t
    }
    SetHoveredItem(e, t)
    {
        this.IsHovered(e, t) || (this.ljS = Object.assign(new DangoBrawlInterface_1.DangoBrawlSelection,
        {
            Source: e,
            Id: t
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange, t, e))
    }
    ClearHoveredItem()
    {
        var e;
        void 0 !== this.ljS && (e = this.ljS.Source; this.ljS = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange, 0, e))
    }
    ClearHoveredItemIfMatch(e, t)
    {
        this.IsHovered(e, t) && (this.ljS = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange, 0, e))
    }
    GetSelection()
    {
        return this.gh1
    }
    IsSelected(e, t)
    {
        return this.gh1?.Source === e && this.gh1?.Id === t
    }
    ToggleSelection(e, t)
    {
        t < 0 || (this.IsSelected(e, t) ? this.ClearSelection() : (this.gh1 = Object.assign(new DangoBrawlInterface_1.DangoBrawlSelection,
        {
            Source: e,
            Id: t
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged)))
    }
    SetSelection(e, t)
    {
        t < 0 || this.IsSelected(e, t) || (this.gh1 = Object.assign(new DangoBrawlInterface_1.DangoBrawlSelection,
        {
            Source: e,
            Id: t
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged))
    }
    ClearSelectionIfMatch(e, t)
    {
        this.IsSelected(e, t) && (this.gh1 = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged))
    }
    ClearSelection()
    {
        void 0 !== this.gh1 && (this.gh1 = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged))
    }
}
exports.DragContext = DragContext;
//# sourceMappingURL=DragContext.js.map
