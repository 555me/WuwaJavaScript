"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResourceDiffUpdaterFactory = void 0;
const VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    ResourceDiffUpdater_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Updater/ResourceDiffUpdater"),
    VideoUpdateWrapper_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Updater/VideoUpdateWrapper"),
    VideoUpdateManager_1 = require("../../../Launcher/Update/VideoUpdateManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherStorageLib_1 = require("../../../Launcher/Util/LauncherStorageLib"),
    Log_1 = require("../../../Core/Common/Log");
class ResourceDiffUpdaterFactory {
    static async CreateLoginPrepareUpdaters() {
        var e = [],
            r = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetCoreMapBlocks(),
            a = (0 < r.length && (a = await this.CreateMapBlockUpdater("LoginPrepare_MapBlock", r, 100)) && e.push(a), ModelManager_1.ModelManager.QuestResourceModel.GetLoginQuestsMp4Ids()),
            t = await this.CreateVideoUpdater("LoginPrepare_QuestVideo", 100, 6, a);
        return e.push(t), [e, r, a]
    }
    static async CreateCoreUpdaters() {
        var e = [],
            [r, a] = ResourceUpdateManager_1.ResourceDiffUpdaterManager.CheckCoreBlockAndVideo();
        return 0 < r.size && (r = await this.CreateMapBlockUpdater("Core_MapBlock", [...r], 90)) && e.push(r), 0 < a.size && (r = await this.CreateVideoUpdater("Core_QuestVideo", 90, 6, [...a]), e.push(r)), e
    }
    static async CreateMapBlockUpdater(e, t, r) {
        var a = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetMapBlockResPackageInfos(t),
            e = new ResourceDiffUpdater_1.ResourceDiffUpdater(e, r, a);
        return await e.Init(), e.AddOnDownloadFinish(e => {
            if (4 === e) {
                var r = ControllerHolder_1.ControllerHolder.ResourceManagerController;
                for (const a of t) r.UpdateBlockDownloadState(a, !0)
            }
        }), e
    }
    static async CreateVideoUpdater(e, r, a, t) {
        VideoResUpdate_1.VideoResUpdate.ManifestInited || await VideoResUpdate_1.VideoResUpdate.AnalyzeVideoManifests();
        var o = VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdaterWithName(a, e),
            i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            t = ModelManager_1.ModelManager.QuestResourceModel.FilterVideoByFinishedQuest(this.NXf(t)),
            e = new VideoUpdateWrapper_1.VideoUpdateWrapper(e, r, a, o, t, i);
        return await e.Init(), e
    }
    static NXf(e) {
        const r = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList);
        return r ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 70, "热更阶段已下载视频列表", ["finishedVideoList", r]), e.filter(e => !r.has(e))) : e
    }
}
exports.ResourceDiffUpdaterFactory = ResourceDiffUpdaterFactory;
//# sourceMappingURL=ResUpdateFactory.js.map