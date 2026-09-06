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
        this.CZy || (this.CZy = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] tripped."))
    }
    static IsPending()
    {
        return this.CZy
    }
    static SetPresenter(t)
    {
        this.pZy = t
    }
    static async ParkIfPending()
    {
        this.CZy && (!this.vZy && this.pZy && (this.vZy = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] parked, presenting quit dialog."), await this.pZy()), await new Promise(() =>
        {}))
    }
}(exports.NearbyQuitGate = NearbyQuitGate).CZy = !1;
NearbyQuitGate.vZy = !1;
//# sourceMappingURL=NearbyQuitGate.js.map
