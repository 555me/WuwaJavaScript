"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VideoResourceDiffUpdater = void 0;
const VideoResPackageInfo_1 = require("../../../DiffPatch/Data/VideoResPackageInfo");
VideoResUpdate_1 = require("../../../DiffPatch/Update/VideoResUpdate");
ResourceUpdateManager_1 = require("../ResourceUpdateManager");
ResourceDiffUpdater_1 = require("./ResourceDiffUpdater");
class VideoResourceDiffUpdater extends ResourceDiffUpdater_1.ResourceDiffUpdater
{
    constructor(e, s, t)
    {
        super(e, s, []);
        this.VideoIds = [];
        this.Gender = -1;
        this.ogM = [];
        this.VideoResType = t
    }
    SetDownloadVideos(e, s)
    {
        this.VideoIds = e, -1 !== s && (this.Gender = s);
        let t;
        t = 6 === this.VideoResType ? (t = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds(e), ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.FilterVideoPacksByGender(t, s)) : VideoResUpdate_1.VideoResUpdate.GetVideoResPak(this.VideoResType);
        this.ogM = t.filter(e => VideoResUpdate_1.VideoResUpdate.VideoMap.has(e));
        e = this.ogM.map(e => VideoResUpdate_1.VideoResUpdate.VideoMap.get(e));
        this.ResPackageInfos = [new VideoResPackageInfo_1.VideoResPackageInfo(e)]
    }
    async UpdateResourceProcedure()
    {
        await super.UpdateResourceProcedure();
        4 === this.UpdateStatus && VideoResUpdate_1.VideoResUpdate.MountPaksByName(this.ogM)
    }
    async AnalysisManifests()
    {
        this.CalculateSizeInfo()
    }
}
exports.VideoResourceDiffUpdater = VideoResourceDiffUpdater;
//# sourceMappingURL=VideoResourceDiffUpdater.js.map
