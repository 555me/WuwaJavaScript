"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackHotKeyProxy = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Global_1 = require("../../../../../../Global");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class DangoBrawlBackpackHotKeyProxy
{
    constructor(e)
    {
        this.YjS = e;
        this.J_ = e =>
        {
            var t, r;
            this.YjS?.IsValid() && (t = DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(DangoBrawlBackpackHotKeyProxy.D7S()); r = this.YjS.GetParentAsUIItem()) && (r = r.GetLGUISpaceAbsolutePosition(); this.YjS.SetUIRelativeLocation(new UE.Vector(t.X - r.X, t.Y - r.Y, 0)))
        }
    }
    Start()
    {
        this.yWe();
        this.LDe = TimerSystem_1.GameplayTimerSystem.Forever(this.J_, TimerSystem_1.MIN_TIME)
    }
    Destroy()
    {
        this.SWe();
        this.zjS()
    }
    yWe()
    {}
    SWe()
    {}
    zjS()
    {
        this.LDe && TimerSystem_1.GameplayTimerSystem.Remove(this.LDe);
        this.LDe = void 0
    }
    static D7S()
    {
        var e = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition;
        return (e = e || Global_1.Global.CharacterController?.GetCursorPosition()) ? new UE.Vector(e.X, e.Y, 0) : new UE.Vector
    }
}
exports.DangoBrawlBackpackHotKeyProxy = DangoBrawlBackpackHotKeyProxy;
//# sourceMappingURL=DangoBrawlBackpackHotKeyProxy.js.map
