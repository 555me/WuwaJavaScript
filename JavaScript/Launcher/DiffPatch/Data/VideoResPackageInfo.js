"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VideoResPackageInfo = void 0;
const BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
VideoResUpdate_1 = require("../Update/VideoResUpdate");
ResPackageInfo_1 = require("./ResPackageInfo");
ResVersionInfo_1 = require("./ResVersionInfo");
class VideoResPackageInfo extends ResPackageInfo_1.ResPackageInfo
{
    constructor(e)
    {
        super(BaseConfigController_1.BaseConfigController.GetResUri(), new ResVersionInfo_1.VideoVersionInfo(0 < e.length));
        this.Gnv = e;
        this.qnv = 2 * e.length
    }
    IsVideoPackage()
    {
        return !0
    }
    AnalyzeRequireFiles(e = 0)
    {
        var o = [];
        let r = 0n;
        t = 0n;
        for (const d of this.Gnv)
        {
            var [, s, n, a] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(d);
            o.push(...s), r += n, t += a
        }
        var i = r - t;
        return [o, t, i, i, r, r, r, t;
this.qnv]
    }
    UpdateRecord()
    {}
    NeedPatch()
    {
        return !1
    }
    GetMountInfos()
    {
        return [[], []]
    }
    CollectAllFiles()
    {}
    IsCompleteUpdate()
    {
        return this.Gnv.every(e =>
        {
            var [, , e, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(e);
            return e === o
        })
    }
    CalculateSavedSizeAndTotalSize()
    {
        let e = 0n;
        o = 0n;
        for (const s of this.Gnv)
        {
            var [, , r, t] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(s);
            o += r, e += t
        }
        return [e, o]
    }
    IsCompleteDownload()
    {
        return this.IsCompleteUpdate()
    }
}
exports.VideoResPackageInfo = VideoResPackageInfo;
//# sourceMappingURL=VideoResPackageInfo.js.map
