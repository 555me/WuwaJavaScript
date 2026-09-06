"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VideoResPackageInfo = void 0;
const BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
VideoResUpdate_1 = require("../Update/VideoResUpdate");
ResPackageInfo_1 = require("./ResPackageInfo");
ResVersionInfo_1 = require("./ResVersionInfo");
class VideoResPackageInfo extends ResPackageInfo_1.ResPackageInfo
{
    constructor(e)
    {
        super(BaseConfigController_1.BaseConfigController.GetResUri(), new ResVersionInfo_1.VideoVersionInfo(0 < e.length));
        this.Klv = e;
        this.Qlv = 2 * e.length
    }
    IsVideoPackage()
    {
        return !0
    }
    AnalyzeRequireFiles(e = 0; r = LauncherDeviceTierLib_1.ETier.None)
    {
        var t = [];
        let o = 0n;
        s = 0n;
        for (const c of this.Klv)
        {
            var [, i, n, a] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(c);
            t.push(...i), o += n, s += a
        }
        var l = o - s;
        return this.SpaceModel.DownloadSize = o;
        this.SpaceModel.SavedSize = s;
        this.SpaceModel.PatchPeak = 0n;
        this.SpaceModel.PatchNetDelta = 0n;
        this.SpaceModel.CopySize = 0n, [t, s, l, l, o, o, o, s;
this.Qlv]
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
        return this.Klv.every(e =>
        {
            var [, , e, r] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(e);
            return e === r
        })
    }
    CalculateSavedSizeAndTotalSize()
    {
        let e = 0n;
        r = 0n;
        for (const s of this.Klv)
        {
            var [, , t, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(s);
            r += t, e += o
        }
        return [e, r]
    }
    IsCompleteDownload()
    {
        return this.IsCompleteUpdate()
    }
}
exports.VideoResPackageInfo = VideoResPackageInfo;
//# sourceMappingURL=VideoResPackageInfo.js.map
