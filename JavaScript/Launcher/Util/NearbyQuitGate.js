"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NearbyQuitGate = void 0;
const LauncherLog_1 = require("./LauncherLog");
class NearbyQuitGate
{
    static Trip()
    {
        this.scS || (this.scS = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] tripped."))
    }
    static IsPending()
    {
        return this.scS
    }
    static SetPresenter(t)
    {
        this.acS = t
    }
    static async ParkIfPending()
    {
        this.scS && (!this.hcS && this.acS && (this.hcS = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] parked, presenting quit dialog."), await this.acS()), await new Promise(() =>
        {}))
    }
}(exports.NearbyQuitGate = NearbyQuitGate).scS = !1;
NearbyQuitGate.hcS = !1;
//# sourceMappingURL=NearbyQuitGate.js.map
