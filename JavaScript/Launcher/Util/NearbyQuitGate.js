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
        this.Mpy || (this.Mpy = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] tripped."))
    }
    static IsPending()
    {
        return this.Mpy
    }
    static SetPresenter(t)
    {
        this.Epy = t
    }
    static async ParkIfPending()
    {
        this.Mpy && (!this.Ipy && this.Epy && (this.Ipy = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] parked, presenting quit dialog."), await this.Epy()), await new Promise(() =>
        {}))
    }
}(exports.NearbyQuitGate = NearbyQuitGate).Mpy = !1;
NearbyQuitGate.Ipy = !1;
//# sourceMappingURL=NearbyQuitGate.js.map
