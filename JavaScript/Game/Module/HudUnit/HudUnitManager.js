"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HudUnitManager = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
class HudUnitManager
{
    static GetIsInitHud()
    {
        return this.QGa
    }
    static New(t)
    {
        var e = new t;
        t = (e.Initialize(), t.name);
        return this.Hni.set(t, e), e
    }
    static TryNew(t)
    {
        var e = this.Get(t);
        e || (e = this.New(t)).OnShowHud()
    }
    static Destroy(t)
    {
        this.Get(t)?.Destroy();
        t = t.name;
        this.Hni.delete(t)
    }
    static ShowHud()
    {
        if (!this.QGa)
        {
            for (const t of this.HudUnitHandleClassArray) this.New(t);
            this.QGa = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HudInited)
        }
        for (const e of this.Hni.values()) e.OnShowHud()
    }
    static HideHud()
    {
        for (const t of this.Hni.values()) t.OnHideHud()
    }
    static Get(t)
    {
        t = t.name;
        return this.Hni.get(t)
    }
    static Clear()
    {
        for (const t of this.Hni.values()) t.Destroy();
        this.Hni.clear();
        this.QGa = !1
    }
    static RefreshHudOnInputControllerChanged(t, e)
    {
        for (const s of this.Hni.values()) s.OnInputControllerChanged(t, e)
    }
    static Tick(t)
    {
        for (const e of this.Hni.values()) e.Tick(t);
        this.TickCount++
    }
    static AfterTick(t)
    {
        for (const e of this.Hni.values()) e.AfterTick(t)
    }
}(exports.HudUnitManager = HudUnitManager).HudUnitHandleClassArray = new Array;
HudUnitManager.HudUnitHandleClassMap = new Map;
HudUnitManager.Hni = new Map;
HudUnitManager.QGa = !1;
HudUnitManager.TickCount = 0;
//# sourceMappingURL=HudUnitManager.js.map
