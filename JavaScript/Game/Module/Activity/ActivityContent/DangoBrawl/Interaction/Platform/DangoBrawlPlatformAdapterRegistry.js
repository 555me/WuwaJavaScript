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
        this.PiM = a;
        this.qQv = new Map;
        this.biM = void 0;
        this.qQv.set(DangoBrawlDefine_1.EInputPlatform.Mobile, new DangoBrawlMobileAdapter_1.DangoBrawlMobileAdapter(t));
        this.qQv.set(DangoBrawlDefine_1.EInputPlatform.Pc, new DangoBrawlPcAdapter_1.DangoBrawlPcAdapter(t, r, e));
        this.qQv.set(DangoBrawlDefine_1.EInputPlatform.Gamepad, new DangoBrawlGamepadAdapter_1.DangoBrawlGamepadAdapter(t, r, e))
    }
    get Current()
    {
        return this.qQv.get(this.PiM.Current) ?? this.qQv.get(DangoBrawlDefine_1.EInputPlatform.Mobile)
    }
    Start()
    {
        this.DiM(this.Current)
    }
    Stop()
    {
        this.biM?.Stop();
        this.biM = void 0
    }
    UpdatePlatform()
    {
        this.DiM(this.Current)
    }
    DiM(a)
    {
        this.biM !== a && (this.biM?.Stop(), (this.biM = a).Start())
    }
}
exports.DangoBrawlPlatformAdapterRegistry = DangoBrawlPlatformAdapterRegistry;
//# sourceMappingURL=DangoBrawlPlatformAdapterRegistry.js.map
