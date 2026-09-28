"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResourceDiffUpdaterFactory = void 0;
const ResPackageInfo_1 = require("../../../Launcher/DiffPatch/Data/ResPackageInfo");
VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate");
CompositeResourceDiffUpdater_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Updater/CompositeResourceDiffUpdater");
ResourceDiffUpdater_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Updater/ResourceDiffUpdater");
VideoResourceDiffUpdater_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Updater/VideoResourceDiffUpdater");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherStorageLib_1 = require("../../../Launcher/Util/LauncherStorageLib");
Log_1 = require("../../../Core/Common/Log");
class ResourceDiffUpdaterFactory
{
    static async CreateCoreUpdaters()
    {
        var e = [];
        a = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetCoreBlockIds(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context);
        r = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetCoreVideoIds(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context);
        return 0 < a.size && (a = await this.CreateMapBlockUpdater("Core_MapBlock", [...a], 90)) && e.push(a), 0 < r.size && (a = await this.CreateVideoUpdater("Core_QuestVideo", 90, 6, [...r]), e.push(a)), e
    }
    static async CreateMapBlockUpdater(e, t, a)
    {
        var r = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetMapBlockResPackageInfos(t);
        e = new ResourceDiffUpdater_1.ResourceDiffUpdater(e, a, r);
        return await e.Init(), e.AddOnDownloadFinish(e =>
        {
            if (4 === e)
            {
                var a = ControllerHolder_1.ControllerHolder.ResourceManagerController;
                for (const r of t) a.UpdateBlockDownloadState(r, !0)
            }
        }), e
    }
    static async CreateVideoUpdater(e, a, r, t; o = !1)
    {
        VideoResUpdate_1.VideoResUpdate.ManifestInited || await VideoResUpdate_1.VideoResUpdate.AnalyzeVideoManifests();
        var i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        o = o ? t : ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.FilterVideoByFinishedQuest(this.NXf(t), ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context.finishedQuests);
        t = new VideoResourceDiffUpdater_1.VideoResourceDiffUpdater(e, a, r);
        return t.SetDownloadVideos(o, i), await t.Init(), t
    }
    static async CreateCompositeUpdater(e, a, r, t, o)
    {
        var i = new CompositeResourceDiffUpdater_1.CompositeResourceDiffUpdater(e, a);
        return 0 < r.length && (r = await this.CreateMapBlockUpdater(e + "_Block", r, a), i.AddChild(r)), 0 < o.length && (r = await this.CreateVideoUpdater(e + "_Video", a, t, o), i.AddChild(r)), await i.Init(), i
    }
    static async CreateRoleVoiceUpdater(e, a, r)
    {
        var t = [];
        for (const i of a)
        {
            var o = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(i);
            o ? t.push(o) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SubPackageDownLoad", 71, "角色语音包未找到: " + i)
        }
        if (0 !== t.length) return await (a = new ResourceDiffUpdater_1.ResourceDiffUpdater(e, r, t)).Init(), a
    }
    static NXf(e)
    {
        const a = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList);
        return a ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 71, "热更阶段已下载视频列表", ["finishedVideoList", a]), e.filter(e => !a.has(e))) : e
    }
}
exports.ResourceDiffUpdaterFactory = ResourceDiffUpdaterFactory;
//# sourceMappingURL=ResUpdateFactory.js.map
