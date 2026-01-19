"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResourceManagerController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MapBlockInfoById_1 = require("../../../Core/Define/ConfigQuery/MapBlockInfoById"),
    MapBlockInfoByMapId_1 = require("../../../Core/Define/ConfigQuery/MapBlockInfoByMapId"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Http_1 = require("../../../Core/Http/Http"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ResPackageInfo_1 = require("../../../Launcher/DiffPatch/Data/ResPackageInfo"),
    VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherStorageLib_1 = require("../../../Launcher/Util/LauncherStorageLib"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    ResUpdateFactory_1 = require("./ResUpdateFactory"),
    CUE_BLOCK_PUSH_TIME = 3e3;
class ResourceManagerController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.InitBlockDownloadState(), this.Ore(), !0
    }
    static OnClear() {
        return this.kre(), !0
    }
    static Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestFinishListNotify, this.Gro), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange, this.DSe)
    }
    static kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestFinishListNotify, this.Gro), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this.DSe)
    }
    static IsBlockResourceDownloaded(e, o) {
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || -1 === (e = this.GetMapBlockFromPosition(e, o)) ? [!0, !1] : [(o = ModelManager_1.ModelManager.ResourceManagerModel).GetBlockDownloadState(e), o.BlockNeedReOpenMap.has(e)]
    }
    static GetMapBlockResPackageInfos(e) {
        var o = ModelManager_1.ModelManager.ResourceManagerModel,
            t = [],
            r = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo;
        for (const n of e) {
            var a, s = o.MapBlockIdToPackName.get(n);
            s ? (a = r.get(s)) ? t.push(a) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 70, `地块${n}对应的资源包${s}不存在`) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 70, `地块${n}没有配置资源包`)
        }
        return t
    }
    static GetCoreMapBlocks() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 70, "开始计算登录场景和任务需要的地块");
        var e = ModelManager_1.ModelManager.ResourceManagerModel,
            o = new Set;
        for (const n of e.LoginSceneInfos) {
            var t = this.GetMapBlockFromPosition(n.d5n, Vector_1.Vector.Create(n.P5n)); - 1 !== t && (o.add(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SubPackageDownLoad", 70, `登陆位置${n.P5n.X},${n.P5n.Y} 依赖地块:` + t)
        }
        for (const _ of e.LoginQuests) {
            var r = e.QuestsRefBlocks.get(_);
            if (void 0 !== r)
                for (const i of r) o.add(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `任务${_}依赖地块:` + i)
        }
        var a = new Set;
        for (const c of o) {
            var s = ModelManager_1.ModelManager.SubPackageDownLoadModel?.GetBlockBelongToBlockGroup(c);
            if (s) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `地块${c}属于地块组,组内地块:` + s);
                for (const u of s) a.add(u)
            } else a.add(c)
        }
        for (const g of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
            if (g.BelongKey) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "下载条目配置强制进核心包地块:" + g.Area);
                for (const d of g.Area) a.add(d)
            } return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "核心资源中的需要的地块:" + [...a]), [...a]
    }
    static NeedDownloadResources() {
        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return !1;
        var e = ModelManager_1.ModelManager.ResourceManagerModel;
        for (const o of this.GetCoreMapBlocks())
            if (!e.GetBlockDownloadState(o)) return !0;
        return ModelManager_1.ModelManager.QuestResourceModel.NeedCheckQuestResource()
    }
    static IsAllOptionalResourceDownloaded() {
        for (const t of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values()) {
            if (!t.IsCompleteUpdate()) return !1;
            var [e, o] = t.CalculateSavedSizeAndTotalSize();
            if (e < o) return !1
        }
        return !0
    }
    static async CheckOptResDownload() {
        if (this.ChangeHttpTickFrequency(), this.NeedDownloadResources()) {
            var [e, o] = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateLoginPrepareUpdaters();
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SubPackageDownLoad", 70, "登录时发现有未下载的核心资源, 触发保底开始下载"), this.PushCurBlock(o, "登录时触发保底下载");
            for (const t of e) await t.UpdateResourceProcedure()
        }
        await ModelManager_1.ModelManager.SubPackageDownLoadModel.InitSubPackageDownLoadItemUpdater(), this.RestoreHttpTickFrequency()
    }
    static OnTick(e) {
        this.qVf(e)
    }
    static qVf(e) {
        this.IUf += e, this.IUf >= CUE_BLOCK_PUSH_TIME && (this.IUf = 0, e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(3)) && 0 <= (e = this.GetMapBlockFromPosition(ModelManager_1.ModelManager.GameModeModel.MapId, e?.ActorLocationProxy)) && e !== this.VGf && (this.VGf = e, this.PushCurBlock([e], "地块改变定时推送"))
    }
    static PushCurBlock(e, o) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `推送当前地块:${e} 原因:` + o);
        o = Protocol_1.Aki.Protocol.MUf.create({
            EUf: e
        });
        Net_1.Net.Send(16548, o)
    }
    static GetMapBlockFromPosition(e, o) {
        var t = MapBlockInfoByMapId_1.configMapBlockInfoByMapId.GetConfigList(e, !0);
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 70, `找不到地图${e}的地块配置`), -1;
        let r = -1;
        for (const _ of t) {
            var a = _.RegionBoxes;
            0 === a.length && (r = _.BlockId);
            for (let e = 0; e < a.length - 1; e += 2) {
                var s = a[e],
                    n = a[e + 1];
                if (o.X >= s.X && o.X <= n.X && o.Y >= s.Y && o.Y <= n.Y) return _.BlockId
            }
        }
        return r
    }
    static GetResourceDownloadStatus(e) {
        var t = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(e);
        if (t) {
            var [r] = t.AnalyzeRequireFiles();
            let e = 0n,
                o = 0n;
            for (const a of r) e += a.Size, o += a.SavedSize;
            return [t.IsCompleteUpdate(), o, e]
        }
        return Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 70, `资源包${e}不存在`), [!0, BigInt(0), BigInt(0)]
    }
    static GetUnneededResourceSize(e) {
        let o = 0n;
        var t = [];
        for (const s of e)
            for (const n of ModelManager_1.ModelManager.QuestResourceModel.GetQuestRefPakNames(s, 2)) {
                var r = VideoResUpdate_1.VideoResUpdate.VideoMap.get(n);
                r && t.push(r)
            }
        for (const _ of t) {
            var [, , , a] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(_);
            o += a
        }
        return [o, [], t]
    }
    static DeleteUnneededResource(e) {
        var [e, o, t] = this.GetUnneededResourceSize(e);
        if (0n < e) {
            for (const r of o) r.DeleteLocalFiles();
            for (const a of t) VideoResUpdate_1.VideoResUpdate.DeleteSingle(a);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "删除不需要的资源包,释放空间:" + e)
        }
    }
    static GetQuestRefRes(e) {
        return [ModelManager_1.ModelManager.ResourceManagerModel.QuestsRefBlocks.get(e) ?? [], ModelManager_1.ModelManager.QuestResourceModel.GetQuestRefCgIds(e)]
    }
    static GetMp4ResourceDownloadStatus(e) {
        var o = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([e]);
        return o.length <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 70, `视频资源${e}没有配置资源包`), [!0, BigInt(0), BigInt(0)]) : ([, e, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(o), [e === o, e, o])
    }
    static sKf() {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk()) {
            var o = ControllerHolder_1.ControllerHolder.KuroSdkController.GetCurrentLoginInfo().Uid ?? "",
                t = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
            let e = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
            (e = e || new Map).set(o, new Set(t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 70, "保存已完成任务列表到本地存储", ["sdkId", o], ["finishedQuests", t]), LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests, e)
        }
    }
    static UpdateToServerResState() {
        var e = ModelManager_1.ModelManager.QuestResourceModel,
            e = (e.RefreshCachePrepareResourceSize(), e.CalcPrepareResource(), VideoResUpdate_1.VideoResUpdate.GetVideoResSize(4)),
            o = VideoResUpdate_1.VideoResUpdate.GetVideoResSavedSize(4),
            t = VideoResUpdate_1.VideoResUpdate.GetVideoResSize(3),
            r = VideoResUpdate_1.VideoResUpdate.GetVideoResSavedSize(3),
            a = this.IsAllOptionalResourceDownloaded();
        let s = 2;
        if (a && (e === o && t === r ? s = 1 : e === o ? s = 4 : t === r && (s = 3)), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.UserSelectedVideoUpdate, s), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "登录后上报服务器本地资源状态", ["ResState", s]), 2 !== s) {
            const _ = Protocol_1.Aki.Protocol.Y61.create({
                l31: s
            });
            Net_1.Net.Call(28715, _, e => {
                e && Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "计算出新状态后通知服务器任务资源状态改变", ["新状态", s])
            })
        }
        let n = Protocol_1.Aki.Protocol.fUm.Proto_BStateAll;
        ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (n = a ? Protocol_1.Aki.Protocol.fUm.Proto_BStateComplete : Protocol_1.Aki.Protocol.fUm.Proto_BStateSimple), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "登录后上报服务器地块资源状态", ["BlockState", n]);
        const _ = Protocol_1.Aki.Protocol.aUm.create({
            lUm: n
        });
        Net_1.Net.Send(20170, _)
    }
    static UpdateBlockDownloadState(e, o) {
        var t, r = ModelManager_1.ModelManager.ResourceManagerModel;
        r.GetBlockDownloadState(e) !== o && (t = MapBlockInfoById_1.configMapBlockInfoById.GetConfig(e, !0)) && (r.SetBlockDownloadState(e, o), t.MapId === ModelManager_1.ModelManager.GameModeModel.MapId ? r.BlockNeedReOpenMap.add(e) : RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(t.BlockDatalayer, !o))
    }
    static IsNeedReOpenMap(e) {
        return ModelManager_1.ModelManager.ResourceManagerModel.BlockNeedReOpenMap.has(e)
    }
    static UpdateServerQuestState() {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) {
            var e, o = ModelManager_1.ModelManager.QuestResourceModel,
                t = new Set,
                r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                a = new Set;
            if (0 === r)
                for (var [s] of o.FemaleQuestIdToPack) a.add(s), ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(s) || this.IsQuestResourceDownloaded(s, r) && t.add(s);
            else if (1 === r)
                for (var [n] of o.MaleQuestIdToPack) a.add(n), ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(n) || this.IsQuestResourceDownloaded(n, r) && t.add(n);
            for ([e] of ModelManager_1.ModelManager.ResourceManagerModel.QuestsRefBlocks) a.has(e) || ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e) || this.IsQuestResourceDownloaded(e, r) && t.add(e);
            o = Protocol_1.Aki.Protocol.uau.create({
                a2s: [...t]
            });
            Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "通知服务器登录任务下载完成", ["LoginQuests", t]), Net_1.Net.Call(18651, o, e => {
                e && e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 26131)
            })
        }
    }
    static GetDownloadedQuestListBeforeLogin(e = 2) {
        var o, t, r = [],
            a = ModelManager_1.ModelManager.QuestResourceModel,
            s = ModelManager_1.ModelManager.ResourceManagerModel,
            n = new Set;
        for ([o] of a.QuestIdToCgIds) n.add(o);
        for ([t] of s.QuestsRefBlocks) n.add(t);
        for (const i of n) {
            var _ = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(i);
            !_ || 1 !== _.Type && 10 !== _.Type || this.IsQuestResourceDownloaded(i, e) && r.push(i)
        }
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "登录前已完成资源下载的任务列表:" + r), r
    }
    static IsQuestResourceDownloaded(e, o) {
        var t = ModelManager_1.ModelManager.ResourceManagerModel,
            r = t.QuestsRefBlocks.get(e);
        if (void 0 !== r)
            for (const s of r) {
                var a = t.MapBlockIdToPackName.get(s);
                if (a) {
                    a = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(a);
                    if (a && !a.IsCompleteDownload()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `任务${e}依赖地块${s}资源未下载完成`), !1
                }
            }
        var r = ModelManager_1.ModelManager.QuestResourceModel.GetQuestRefPakNames(e, o),
            [, o, r] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(r),
            o = o === r;
        return o || Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `任务${e}依赖视频资源未下载完成`), o
    }
    static InitBlockDownloadState() {
        var e, o, t = ModelManager_1.ModelManager.ResourceManagerModel;
        for ([e, o] of t.MapBlockIdToPackName) {
            var r, a = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(o);
            a ? (a = a.IsCompleteDownload(), t.SetBlockDownloadState(e, a), (r = MapBlockInfoById_1.configMapBlockInfoById.GetConfig(e, !0)) && RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(r.BlockDatalayer, !a)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 70, `地块${e},packName:${o}对应的ResPackageInfo不存在`)
        }
    }
    static async TestDownload() {
        const e = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateMapBlockUpdater("testBlock", [1, 2, 3], 1),
            o = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater("testVideo", 1, 6, [114, 196, 204]);
        let t = 0,
            r = !1;
        var a = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            500 <= (t += 200) && (t = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `地块资源下载进度:${e?.ViewInfo?.CurProgress}/` + e?.ViewInfo?.TotalProgress), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, `视频资源下载进度:${o?.ViewInfo?.CurProgress}/` + o?.ViewInfo?.TotalProgress), r ? (o?.UpdateResourceProcedure(), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "继续下载"), r = !1) : (r = !0, o?.Stop(), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "停止下载")))
        }, 200);
        await o?.UpdateResourceProcedure(), await e?.UpdateResourceProcedure(), await new Promise(e => setTimeout(e, 1e5)), TimerSystem_1.GameplayTimerSystem.Remove(a), this.LoginPrepareResCheckPromise?.SetResult()
    }
    static ChangeHttpTickFrequency() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 70, "ChangeHttpTickFrequency: set http tick to max"), Http_1.Http.SetHttpThreadActiveMinimumSleepTimeInSeconds(0), Http_1.Http.SetHttpThreadIdleMinimumSleepTimeInSeconds(0)
    }
    static RestoreHttpTickFrequency() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 70, "RestoreHttpTickFrequency: restore http tick to game default"), Http_1.Http.SetHttpThreadActiveMinimumSleepTimeInSeconds(.005), Http_1.Http.SetHttpThreadIdleMinimumSleepTimeInSeconds(.033)
    }
}
exports.ResourceManagerController = ResourceManagerController, (_a = ResourceManagerController).LoginPrepareResCheckPromise = void 0, ResourceManagerController.IUf = 0, ResourceManagerController.VGf = -1, ResourceManagerController.Gro = () => {
    ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (_a.sKf(), ModelManager_1.ModelManager.SubPackageDownLoadModel?.UpdaterDownLoadSize(), _a.UpdateToServerResState(), _a.UpdateServerQuestState())
}, ResourceManagerController.DSe = (e, o) => {
    o === Protocol_1.Aki.Protocol.hTs.a3_ && ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && _a.sKf()
};
//# sourceMappingURL=ResourceManagerController.js.map