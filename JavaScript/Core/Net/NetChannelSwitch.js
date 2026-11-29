"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NetChannelSwitch = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
class NetChannelSwitch
{
    static get ForceTcp()
    {
        var e = (0, puerts_1.$ref)("False");
        e = (UE.KuroLauncherLibrary.GetConfig(NetChannelSwitch.KyE, "False", e), (0, puerts_1.$unref)(e) ?? "False");
        return "true" === e.toLowerCase() || "1" === e
    }
}(exports.NetChannelSwitch = NetChannelSwitch).KyE = "bUseTcpNet";
//# sourceMappingURL=NetChannelSwitch.js.map
