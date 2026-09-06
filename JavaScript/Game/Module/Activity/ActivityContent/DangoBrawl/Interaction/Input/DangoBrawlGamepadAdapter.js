"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlGamepadAdapter = void 0;
const UE = require("ue");
Global_1 = require("../../../../../../Global");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
class DangoBrawlGamepadAdapter
{
    constructor(e, t, i)
    {
        this.MbS = e;
        this.EbS = t;
        this.Iay = i;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Gamepad;
        this.IbS = !1;
        this.KTe = 0
    }
    Start()
    {}
    Stop()
    {}
    OnTick(e)
    {
        var t, i, a;
        r = Global_1.Global.CharacterController;
        r && (t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition) && (t = new UE.Vector(t.X, t.Y, 0); i = (r = r.IsInputKeyDown(new UE.Key(new UE.FName("Gamepad_FaceButton_Bottom")))) && !this.IbS; a = !r && this.IbS; this.IbS = r, i && (this.KTe = this.MbS.IsDragging || this.Iay.IsBlocking() ? 2 : 1); r = a && 2 === this.KTe; this.MbS.IsDragging ? (this.MbS.UpdateDrag(t), r && this.MbS.EndDrag(t)) : this.Iay.IsSticky() ? (this.EbS.UpdateMove(t), r && this.EbS.Place(t)) : this.Iay.IsHolding() && r && this.MbS.IsHoveringBlockingItem() && this.MbS.ResumeBlockingSession(t))
    }
    async OnPointerClick(e, t, i)
    {
        return DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || 1 !== this.KTe || this.MbS.IsDragging || this.Iay.IsBlocking() ? Promise.resolve() : this.MbS.BeginDrag(e, t, i)
    }
    async OnPointerBeginDrag(e, t, i)
    {
        return Promise.resolve()
    }
    OnPointerDrag(e)
    {}
    async OnPointerEndDrag(e)
    {
        return Promise.resolve()
    }
}
exports.DangoBrawlGamepadAdapter = DangoBrawlGamepadAdapter;
//# sourceMappingURL=DangoBrawlGamepadAdapter.js.map
