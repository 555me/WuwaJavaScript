"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResourceManagerController = void 0;
const Log_1 = require("../../../Core/Common/Log");
MapBlockInfoById_1 = require("../../../Core/Define/ConfigQuery/MapBlockInfoById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Http_1 = require("../../../Core/Http/Http");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
ResPackageInfo_1 = require("../../../Launcher/DiffPatch/Data/ResPackageInfo");
VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherStorageLib_1 = require("../../../Launcher/Util/LauncherStorageLib");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RenderModuleController_1 = require("../../Render/Manager/RenderModuleController");
ResUpdateFactory_1 = require("./ResUpdateFactory");
QuestResourceWhiteAll_1 = require("../../../Core/Define/ConfigQuery/QuestResourceWhiteAll");
CUE_BLOCK_PUSH_TIME = 3e3;
class ResourceManagerController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.InitBlockDownloadState();
        this.Ore(), !0
    }
    static OnClear()
    {
        return this.kre(), !0
    }
    static Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestFinishListNotify; this.Gro), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.DSe)
    }
    static kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestFinishListNotify; this.Gro), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.DSe)
    }
    static IsBlockResourceDownloaded(e, t)
    {
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || -1 === (e = this.GetMapBlockFromPosition(e, t)) ? [!0, !1] : [(t = ModelManager_1.ModelManager.ResourceManagerModel).GetBlockDownloadState(e), t.BlockNeedReOpenMap.has(e)]
    }
    static GetMapBlockResPackageInfos(e)
    {
        var t = ModelManager_1.ModelManager.ResourceManagerModel;
        o = [];
        r = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo;
        a = new Set;
        for (const _ of e)
        {
            var s = t.MapBlockIdToPackName.get(_);
            s ? a.add(s) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 71, `地块${_}没有配置资源包`)
        }
        for (const i of a)
        {
            var n = r.get(i);
            n ? o.push(n) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 71, `资源包${i}不存在`)
        }
        return o
    }
    static async InitSubPackageDownloader()
    {
        this.ChangeHttpTickFrequency(), await ModelManager_1.ModelManager.SubPackageDownLoadModel.InitSubPackageDownLoadItemUpdater();
        this.RestoreHttpTickFrequency()
    }
    static OnTick(e)
    {
        this.VXf(e)
    }
    static VXf(e)
    {
        var t;
        this.aGf += e;
        this.aGf >= CUE_BLOCK_PUSH_TIME && (this.aGf = 0; e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(3)) && (0 <= (t = this.GetMapBlockFromPosition(ModelManager_1.ModelManager.GameModeModel.MapId, e?.ActorLocationProxy)) && t !== this.r7f && (this.r7f = t; this.PushCurBlock([t], "地块改变定时推送"), ResourceUpdateManager_1.ResourceDiffUpdaterManager.UpdateCurrentBlockIds([t])); t = e.ActorLocationProxy, ResourceUpdateManager_1.ResourceDiffUpdaterManager.UpdatePositions(ModelManager_1.ModelManager.GameModeModel.MapId, t.X, t.Y, t.Z))
    }
    static PushCurBlock(e, t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, `推送当前地块:${e} 原因:` + t);
        t = Protocol_1.Aki.Protocol.nGf.create(
        {
            sGf: e
        });
        Net_1.Net.Send(29579, t)
    }
    static GetMapBlockFromPosition(e, t)
    {
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetMapBlockFromPosition(e, t.X, t.Y)
    }
    static GetResourceDownloadStatus(e)
    {
        var t, o;
        r = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(e);
        return r ? ([, , , , , , t, o] = r.AnalyzeRequireFiles(), [r.IsCompleteUpdate(), o, t]) : (Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 71, `资源包${e}不存在`), [!0, BigInt(0), BigInt(0)])
    }
    static GetUnneededResourceSize(e)
    {
        e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetUnusedVideos(new Set(e));
        return [ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetLocalSizeByVideoIds(e), e]
    }
    static DeleteUnneededResource(e)
    {
        var [e, t] = this.GetUnneededResourceSize(e);
        0n < e && (ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.DeleteByVideoIds(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestResource", 71, "删除不需要的资源包,释放空间:" + e)
    }
    static GetQuestRefRes(e)
    {
        return [ModelManager_1.ModelManager.ResourceManagerModel.QuestsRefBlocks.get(e) ?? [], ModelManager_1.ModelManager.QuestResourceModel.GetQuestRefCgIds(e)]
    }
    static GetMp4ResourceDownloadStatus(e)
    {
        var t = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([e]);
        return t.length <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 71, `视频资源${e}没有配置资源包`), [!0, BigInt(0), BigInt(0)]) : ([, e, t] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(t), [e === t, e, t])
    }
    static rhg()
    {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk())
        {
            var t = ControllerHolder_1.ControllerHolder.KuroSdkController.GetCurrentLoginInfo().Uid ?? "";
            o = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
            let e = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
            (e = e || new Map).set(t, new Set(o)), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 71, "保存已完成任务列表到本地存储", ["sdkId", t], ["finishedQuests", o]), LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests, e)
        }
    }
    static UpdateToServerResState()
    {
        var e = ModelManager_1.ModelManager.QuestResourceModel;
        e = (e.RefreshCachePrepareResourceSize(), e.CalcPrepareResource(), VideoResUpdate_1.VideoResUpdate.GetVideoResSize(4));
        t = VideoResUpdate_1.VideoResUpdate.GetVideoResSavedSize(4);
        o = VideoResUpdate_1.VideoResUpdate.GetVideoResSize(3);
        r = VideoResUpdate_1.VideoResUpdate.GetVideoResSavedSize(3);
        a = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.IsAllBlockResourceDownloaded();
        let s = 2;
        if (a && (1 == VideoResUpdate_1.VideoResUpdate.VideoDownloadState ? s = 1 : e === t ? s = 4 : o === r && (s = 3)), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.UserSelectedVideoUpdate, s), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "登录后上报服务器本地资源状态", ["ResState", s]), 2 !== s)
        {
            const _ = Protocol_1.Aki.Protocol.Y61.create(
            {
                l31: s
            });
            Net_1.Net.Call(23014, _; e =>
            {
                e && Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "计算出新状态后通知服务器任务资源状态改变", ["新状态", s])
            })
        }
        let n = Protocol_1.Aki.Protocol.ADm.Proto_BStateAll;
        ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (n = a ? Protocol_1.Aki.Protocol.ADm.Proto_BStateComplete : Protocol_1.Aki.Protocol.ADm.Proto_BStateSimple), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "登录后上报服务器地块资源状态", ["BlockState", n]);
        const _ = Protocol_1.Aki.Protocol.EDm.create(
        {
            TDm: n
        });
        Net_1.Net.Send(29772, _)
    }
    static UpdateBlockDownloadState(e, t)
    {
        var o;
        r = ModelManager_1.ModelManager.ResourceManagerModel;
        r.GetBlockDownloadState(e) !== t && (o = MapBlockInfoById_1.configMapBlockInfoById.GetConfig(e, !0)) && (r.SetBlockDownloadState(e, t); o.MapId === ModelManager_1.ModelManager.GameModeModel.MapId ? r.BlockNeedReOpenMap.add(e) : RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(o.BlockDatalayer, !t))
    }
    static IsNeedReOpenMap(e)
    {
        return ModelManager_1.ModelManager.ResourceManagerModel.BlockNeedReOpenMap.has(e)
    }
    static UpdateServerQuestState()
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {
            var e;
            t = ModelManager_1.ModelManager.QuestResourceModel;
            o = new Set;
            r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            a = new Set;
            if (0 === r)
                for (var [s] of t.FemaleQuestIdToPack) a.add(s), ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(s) || this.IsQuestResourceDownloaded(s, r) && o.add(s);
            else if (1 === r)
                for (var [n] of t.MaleQuestIdToPack) a.add(n), ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(n) || this.IsQuestResourceDownloaded(n, r) && o.add(n);
            for ([e] of ModelManager_1.ModelManager.ResourceManagerModel.QuestsRefBlocks) a.has(e) || ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e) || this.IsQuestResourceDownloaded(e, r) && o.add(e);
            t = Protocol_1.Aki.Protocol.uau.create(
            {
                a2s: [...o]
            });
            Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "通知服务器登录任务下载完成", ["LoginQuests", o]), Net_1.Net.Call(21668, t; e =>
            {
                e && e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 19405)
            })
        }
    }
    static GetDownloadedQuestListBeforeLogin(e = 2)
    {
        var t, o;
        r = [];
        a = ModelManager_1.ModelManager.QuestResourceModel;
        s = ModelManager_1.ModelManager.ResourceManagerModel;
        n = new Set;
        _ = QuestResourceWhiteAll_1.configQuestResourceWhiteAll.GetConfigList() ?? [];
        i = new Set;
        if (_)
            for (const c of _) i.add(c.QuestId);
        for ([t] of a.QuestIdToCgIds) i.has(t) || n.add(t);
        for ([o] of s.QuestsRefBlocks) i.has(o) || n.add(o);
        for (const u of n) ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(u) && this.IsQuestResourceDownloaded(u, e) && r.push(u);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, `登录前已完成资源下载的任务列表:${r}, 性别:` + e), r
    }
    static IsQuestResourceDownloaded(e, t)
    {
        var o = ModelManager_1.ModelManager.ResourceManagerModel;
        r = o.QuestsRefBlocks.get(e);
        if (void 0 !== r)
            for (const s of r)
            {
                var a = o.MapBlockIdToPackName.get(s);
                if (a)
                {
                    a = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(a);
                    if (a && !a.IsCompleteDownload()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, `任务${e}依赖地块${s}资源未下载完成`), !1
                }
            }
        var r = ModelManager_1.ModelManager.QuestResourceModel.GetQuestRefPakNames(e, t),
            [, t, r] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(r);
        t = t === r;
        return t || Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, `任务${e}依赖视频资源未下载完成`), t
    }
    static InitBlockDownloadState()
    {
        var e, t;
        o = ModelManager_1.ModelManager.ResourceManagerModel;
        for ([e, t] of o.MapBlockIdToPackName)
        {
            var r;
            a = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(t);
            a ? (a = a.IsCompleteDownload(); o.SetBlockDownloadState(e, a), (r = MapBlockInfoById_1.configMapBlockInfoById.GetConfig(e, !0)) && RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(r.BlockDatalayer, !a)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 71, `地块${e},packName:${t}对应的ResPackageInfo不存在`)
        }
    }
    static async TestDownload()
    {
        const e = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateMapBlockUpdater("testBlock", [1, 2, 3], 1);
        t = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater("testVideo", 1, 6, [114, 196, 204]);
        let o = 0;
        r = !1;
        var a = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {
            500 <= (o += 200) && (o = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, `地块资源下载进度:${e?.ViewInfo?.CurProgress}/` + e?.ViewInfo?.TotalProgress), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, `视频资源下载进度:${t?.ViewInfo?.CurProgress}/` + t?.ViewInfo?.TotalProgress), r ? (t?.UpdateResourceProcedure(), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, "继续下载"); r = !1) : (r = !0, t?.Stop(), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 71, "停止下载")))
        }, 200);
        await t?.UpdateResourceProcedure(), await e?.UpdateResourceProcedure(), await new Promise(e => setTimeout(e, 1e5)), TimerSystem_1.GameplayTimerSystem.Remove(a);
        this.LoginPrepareResCheckPromise?.SetResult()
    }
    static ChangeHttpTickFrequency()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 71, "ChangeHttpTickFrequency: set http tick to max"), Http_1.Http.SetHttpThreadActiveMinimumSleepTimeInSeconds(0), Http_1.Http.SetHttpThreadIdleMinimumSleepTimeInSeconds(0)
    }
    static RestoreHttpTickFrequency()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 71, "RestoreHttpTickFrequency: restore http tick to game default"), Http_1.Http.SetHttpThreadActiveMinimumSleepTimeInSeconds(.005), Http_1.Http.SetHttpThreadIdleMinimumSleepTimeInSeconds(.033)
    }
}
exports.ResourceManagerController = ResourceManagerController, (_a = ResourceManagerController).LoginPrepareResCheckPromise = void 0;
ResourceManagerController.aGf = 0;
ResourceManagerController.r7f = -1;
ResourceManagerController.Gro = () =>
{
    _a.rhg();
    var e = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
    ResourceUpdateManager_1.ResourceDiffUpdaterManager.UpdateFinishedQuests(e), ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (ModelManager_1.ModelManager.SubPackageDownLoadModel?.UpdaterDownLoadSize(), _a.UpdateToServerResState(), _a.UpdateServerQuestState())
};
ResourceManagerController.DSe = (e, t) =>
{
    t === Protocol_1.Aki.Protocol.hTs.a3_ ? (_a.rhg(), ResourceUpdateManager_1.ResourceDiffUpdaterManager.AddFinishedQuests(e)) : t === Protocol_1.Aki.Protocol.hTs.nvs && ResourceUpdateManager_1.ResourceDiffUpdaterManager.AddCurQuests(e)
};
//# sourceMappingURL=ResourceManagerController.js.map
