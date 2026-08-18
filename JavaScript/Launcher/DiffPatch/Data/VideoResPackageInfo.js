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
        this.Usv = e;
        this.Dsv = 2 * e.length
    }
    IsVideoPackage()
    {
        return !0
    }
    AnalyzeRequireFiles(e = 0)
    {
        var t = [];
        let o = 0n;
        s = 0n;
        for (const d of this.Usv)
        {
            var [, r, n, a] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(d);
            t.push(...r), o += n, s += a
        }
        var i = o - s;
        return this.SpaceModel.DownloadSize = o;
        this.SpaceModel.SavedSize = s;
        this.SpaceModel.PatchPeak = 0n;
        this.SpaceModel.PatchNetDelta = 0n;
        this.SpaceModel.CopySize = 0n, [t, s, i, i, o, o, o, s;
this.Dsv]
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
        return this.Usv.every(e =>
        {
            var [, , e, t] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(e);
            return e === t
        })
    }
    CalculateSavedSizeAndTotalSize()
    {
        let e = 0n;
        t = 0n;
        for (const r of this.Usv)
        {
            var [, , o, s] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(r);
            t += o, e += s
        }
        return [e, t]
    }
    IsCompleteDownload()
    {
        return this.IsCompleteUpdate()
    }
}
exports.VideoResPackageInfo = VideoResPackageInfo;
//# sourceMappingURL=VideoResPackageInfo.js.map
