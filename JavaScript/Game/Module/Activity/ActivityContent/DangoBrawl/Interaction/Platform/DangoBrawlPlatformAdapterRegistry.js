"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPlatformAdapterRegistry = void 0;
const DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlGamepadAdapter_1 = require("../Input/DangoBrawlGamepadAdapter");
DangoBrawlMobileAdapter_1 = require("../Input/DangoBrawlMobileAdapter");
DangoBrawlPcAdapter_1 = require("../Input/DangoBrawlPcAdapter");
class DangoBrawlPlatformAdapterRegistry
{
    constructor(a, e, t, r)
    {
        this.ZbS = a;
        this.hQv = new Map;
        this.eDS = void 0;
        this.hQv.set(DangoBrawlDefine_1.EInputPlatform.Mobile, new DangoBrawlMobileAdapter_1.DangoBrawlMobileAdapter(t));
        this.hQv.set(DangoBrawlDefine_1.EInputPlatform.Pc, new DangoBrawlPcAdapter_1.DangoBrawlPcAdapter(t, r, e));
        this.hQv.set(DangoBrawlDefine_1.EInputPlatform.Gamepad, new DangoBrawlGamepadAdapter_1.DangoBrawlGamepadAdapter(t, r, e))
    }
    get Current()
    {
        return this.hQv.get(this.ZbS.Current) ?? this.hQv.get(DangoBrawlDefine_1.EInputPlatform.Mobile)
    }
    Start()
    {
        this.tDS(this.Current)
    }
    Stop()
    {
        this.eDS?.Stop();
        this.eDS = void 0
    }
    UpdatePlatform()
    {
        this.tDS(this.Current)
    }
    tDS(a)
    {
        this.eDS !== a && (this.eDS?.Stop(), (this.eDS = a).Start())
    }
}
exports.DangoBrawlPlatformAdapterRegistry = DangoBrawlPlatformAdapterRegistry;
//# sourceMappingURL=DangoBrawlPlatformAdapterRegistry.js.map
