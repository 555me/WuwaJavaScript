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
        this.$lS || (this.$lS = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] tripped."))
    }
    static IsPending()
    {
        return this.$lS
    }
    static SetPresenter(t)
    {
        this.WlS = t
    }
    static async ParkIfPending()
    {
        this.$lS && (!this.KlS && this.WlS && (this.KlS = !0, LauncherLog_1.LauncherLog.Info("[NearbyQuitGate] parked, presenting quit dialog."), await this.WlS()), await new Promise(() =>
        {}))
    }
}(exports.NearbyQuitGate = NearbyQuitGate).$lS = !1;
NearbyQuitGate.KlS = !1;
//# sourceMappingURL=NearbyQuitGate.js.map
