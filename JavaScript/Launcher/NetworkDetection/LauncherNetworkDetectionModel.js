"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LauncherNetworkDetectionModel = void 0;
const LauncherConfigLib_1 = require("../Define/LauncherConfigLib");
Platform_1 = require("../Platform/Platform");
LauncherNetworkDetectionDefine_1 = require("./LauncherNetworkDetectionDefine");
class LauncherNetworkDetectionModel
{

    static GetGenericErrorCodeTips(e, t, r)
    {

        let o = "ERROR CODE:";
        switch (e)
        {

            case 0:
                return o = "" + LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText("NetworkDetection_Proxy_Wrong") + r.Address;
            case 1:
                o = LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText("NetworkDetection_Domain_Wrong");
                break;
            case 2:
                var n = r;
                o = `${

LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText("NetworkDetection_Ping_Wrong")
} Min:${

n.Result.Min
},Max:${

n.Result.Max
},Min:${

n.Result.Avg
},Loss:` + n.Result.Loss;
                break;
            case 3:
                o = LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText("NetworkDetection_Http_Wrong");
                break;
            case 4:
                o = LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText("NetworkDetection_Udp_Wrong")
        }
        return "" + o + t
    }
    static GenerateTraceCode()
    {

        var t = [];
        for (let e = 0; e < 12;
            ++e)
        {

            var r = Math.floor(10 * Math.random());
            t.push(r)
        }
        return t.join("")
    }
    static GetDetectionDataList()
    {

        if (Platform_1.Platform.IsWindowsPlatform()) return LauncherNetworkDetectionDefine_1.networkDetectionEntries;
        var e = [];
        for (const t of LauncherNetworkDetectionDefine_1.networkDetectionEntries) 5 !== t.Type && e.push(t);
        return e
    }
}
exports.LauncherNetworkDetectionModel = LauncherNetworkDetectionModel;
//# sourceMappingURL=LauncherNetworkDetectionModel.js.map
