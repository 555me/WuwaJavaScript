"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlGamepadAdapter = void 0;
const UE = require("ue");
InputDistributeController_1 = require("../../../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
class DangoBrawlGamepadAdapter
{
    constructor(t, e, i)
    {
        this.Q8S = t;
        this.X8S = e;
        this.bly = i;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Gamepad;
        this.KTe = 0;
        this.yXM = (t, e, i) =>
        {
            0 === e ? this.KTe = this.Q8S.IsDragging || this.bly.IsBlocking() ? 2 : 1 : 2 === this.KTe && (this.KTe = 0; e = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition) && (e = new UE.Vector(e.X, e.Y, 0); this.Q8S.IsDragging ? this.Q8S.EndDrag(e) : this.bly.IsSticky() ? this.X8S.Place(e) : this.bly.IsHolding() && this.Q8S.IsHoveringBlockingItem() && this.Q8S.ResumeBlockingSession(e))
        }
    }
    Start()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.yXM)
    }
    Stop()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.yXM);
        this.KTe = 0
    }
    OnTick(t)
    {
        var e = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition;
        e && (e = new UE.Vector(e.X, e.Y, 0); this.Q8S.IsDragging ? this.Q8S.UpdateDrag(e) : this.bly.IsSticky() && this.X8S.UpdateMove(e))
    }
    async OnPointerClick(t, e, i)
    {
        return DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || 1 !== this.KTe || this.Q8S.IsDragging || this.bly.IsBlocking() ? Promise.resolve() : this.Q8S.BeginDrag(t, e, i)
    }
    async OnPointerBeginDrag(t, e, i)
    {
        return Promise.resolve()
    }
    OnPointerDrag(t)
    {}
    async OnPointerEndDrag(t)
    {
        return Promise.resolve()
    }
}
exports.DangoBrawlGamepadAdapter = DangoBrawlGamepadAdapter;
//# sourceMappingURL=DangoBrawlGamepadAdapter.js.map
