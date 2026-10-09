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
        this.MbS = t;
        this.EbS = e;
        this.Iay = i;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Gamepad;
        this.KTe = 0;
        this.TPM = (t, e, i) =>
        {
            0 === e ? this.KTe = this.MbS.IsDragging || this.Iay.IsBlocking() ? 2 : 1 : 2 === this.KTe && (this.KTe = 0; e = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition) && (e = new UE.Vector(e.X, e.Y, 0); this.MbS.IsDragging ? this.MbS.EndDrag(e) : this.Iay.IsSticky() ? this.EbS.Place(e) : this.Iay.IsHolding() && this.MbS.IsHoveringBlockingItem() && this.MbS.ResumeBlockingSession(e))
        }
    }
    Start()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.TPM)
    }
    Stop()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.TPM);
        this.KTe = 0
    }
    OnTick(t)
    {
        var e = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition;
        e && (e = new UE.Vector(e.X, e.Y, 0); this.MbS.IsDragging ? this.MbS.UpdateDrag(e) : this.Iay.IsSticky() && this.EbS.UpdateMove(e))
    }
    async OnPointerClick(t, e, i)
    {
        return DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || 1 !== this.KTe || this.MbS.IsDragging || this.Iay.IsBlocking() ? Promise.resolve() : this.MbS.BeginDrag(t, e, i)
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
