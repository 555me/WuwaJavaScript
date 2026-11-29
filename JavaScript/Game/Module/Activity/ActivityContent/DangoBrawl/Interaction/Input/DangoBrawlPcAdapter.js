"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPcAdapter = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Global_1 = require("../../../../../../Global");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlPcAdapter
{
    constructor(e, t, r)
    {
        this.JtM = e;
        this.g1y = t;
        this.bly = r;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Pc;
        this.iiM = !1;
        this.riM = !1
    }
    Start()
    {}
    Stop()
    {}
    OnTick(e)
    {
        var t, r;
        i = Global_1.Global.CharacterController;
        i && (r = i.IsInputKeyDown(new UE.Key(new UE.FName("LeftMouseButton"))); t = this.iiM && !r; this.iiM = r; r = i.GetCursorPosition()) && (i = new UE.Vector(r.X, r.Y, 0); this.JtM.IsDragging ? (this.riM = !1; this.JtM.UpdateDrag(i), t && this.JtM.EndDrag(i)) : ((r = this.bly.IsSticky()) && (this.g1y.UpdateMove(i); this.riM) && t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, "[Replace] TickSticky leftReleased=true → Place"); this.g1y.Place(i)); this.riM = r))
    }
    async OnPointerClick(e, t, r)
    {
        return Promise.resolve()
    }
    async OnPointerBeginDrag(e, t, r)
    {
        return this.JtM.BeginDrag(e, t, r)
    }
    OnPointerDrag(e)
    {
        this.JtM.UpdateDrag(e)
    }
    async OnPointerEndDrag(e)
    {
        return this.JtM.EndDrag(e)
    }
}
exports.DangoBrawlPcAdapter = DangoBrawlPcAdapter;
//# sourceMappingURL=DangoBrawlPcAdapter.js.map
