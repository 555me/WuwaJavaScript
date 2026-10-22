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
        this.Q8S = e;
        this.X8S = t;
        this.bly = i;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Gamepad;
        this.Y8S = !1;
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
        r && (t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition) && (t = new UE.Vector(t.X, t.Y, 0); i = (r = r.IsInputKeyDown(new UE.Key(new UE.FName("Gamepad_FaceButton_Bottom")))) && !this.Y8S; a = !r && this.Y8S; this.Y8S = r, i && (this.KTe = this.Q8S.IsDragging || this.bly.IsBlocking() ? 2 : 1); r = a && 2 === this.KTe; this.Q8S.IsDragging ? (this.Q8S.UpdateDrag(t), r && this.Q8S.EndDrag(t)) : this.bly.IsSticky() ? (this.X8S.UpdateMove(t), r && this.X8S.Place(t)) : this.bly.IsHolding() && r && this.Q8S.IsHoveringBlockingItem() && this.Q8S.ResumeBlockingSession(t))
    }
    async OnPointerClick(e, t, i)
    {
        return DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || 1 !== this.KTe || this.Q8S.IsDragging || this.bly.IsBlocking() ? Promise.resolve() : this.Q8S.BeginDrag(e, t, i)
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
