"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResourceDiffUpdaterManager = void 0;
const UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../../BaseConfig/BaseDefine");
ResPackageInfo_1 = require("../../DiffPatch/Data/ResPackageInfo");
VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
Platform_1 = require("../../Platform/Platform");
RemoteConfig_1 = require("../../RemoteConfig");
HotFixManager_1 = require("../../Ui/HotFix/HotFixManager");
HotFixSubPackageDefine_1 = require("../../Ui/HotFix/HotFixSubPackageDefine");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherPackageStateLib_1 = require("../../Util/LauncherPackageStateLib");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
ProcedureUtil_1 = require("../../Util/ProcedureUtil");
PackSelectionTables_1 = require("./Config/PackSelectionTables");
BlockResourceModule_1 = require("./Module/BlockResourceModule");
VideoResourceModule_1 = require("./Module/VideoResourceModule");
VoiceResourceModule_1 = require("./Module/VoiceResourceModule");
OptionalPackSelector_1 = require("./OptionalPackSelector");
PackSelectionTypes_1 = require("./PackSelectionTypes");
ResourceUpdateUtils_1 = require("./ResourceUpdateUtils");
OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX = "OptionalResourceDownloadGrayBox";
class ResourceDiffUpdaterManager
{
    static UpdatePlayerInfoFromHttpData(e = void 0; i = void 0)
    {
        e = e || HotFixManager_1.HotFixManager.LaunchSubPackageHttpData;
        i = i || HotFixManager_1.HotFixManager.LoginData?.Uid;
        this.Context.activeQuestIds = e?.NeedConfirmQuestIdSet ?? [];
        this.Context.currentBlockIds = e?.CurrentBlockIdSet ?? [];
        this.Context.gender = e?.Sex ?? -1;
        this.Context.positions = e?.Positions ?? [];
        this.InitFinishedQuests(i, e?.Mp4FinishQuestFlag, e?.FinishQuestIdSet)
    }
    static MergeRecallQuests(e)
    {
        if (e)
        {
            var i = PackSelectionTables_1.recallConfigTable.GetById(e);
            if (i)
            {
                for (const a of i.QuestIds) this.Context.activeQuestIds.includes(a) || this.Context.activeQuestIds.push(a);
                LauncherLog_1.LauncherLog.Info("Optional package 回顾任务并入核心包", ["curRecallId", e], ["recallQuestIds", i.QuestIds])
            }
            else LauncherLog_1.LauncherLog.Warn("Optional package 回顾配置缺失", ["curRecallId", e])
        }
    }
    static InitFinishedQuests(e, i, a)
    {
        if (this.Context.finishedQuests.clear(), void 0 === e) LauncherLog_1.LauncherLog.Warn("Optional package 用户SDK Uid未定义, 无法初始化已完成任务列表");
        else
        {
            if (i)
            {
                var t = (0, ResourceUpdateUtils_1.parseMp4FinishQuestFlagToSet)(i);
                LauncherLog_1.LauncherLog.Info(`Optional package 解析Mp4FinishQuestFlag: ${i}, QuestBitIds: ` + [...t]);
                for (const r of t)
                {
                    var o = PackSelectionTables_1.refResourceQuestListTable.GetById(r);
                    o && 1 === o.HasRefResource && this.Context.finishedQuests.add(o.QuestId)
                }
            }
            else
            {
                i = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
                if (i?.has(e))
                    for (const c of i.get(e)) this.Context.finishedQuests.add(c)
            }
            for (const n of a ?? []) this.Context.finishedQuests.add(n);
            LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表: " + [...this.Context.finishedQuests])
        }
    }
    static AddCurQuests(e)
    {
        this.Context.activeQuestIds.includes(e) || this.Context.activeQuestIds.push(e)
    }
    static UpdateFinishedQuests(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 更新已完成任务列表: " + e);
        this.Context.finishedQuests.clear();
        for (const i of e) this.Context.finishedQuests.add(i)
    }
    static AddFinishedQuests(e)
    {
        this.Context.finishedQuests.add(e)
    }
    static UpdateCurrentBlockIds(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 更新当前地块列表: " + e);
        this.Context.currentBlockIds = e
    }
    static UpdatePositions(e, i, a, t)
    {
        var o = new HotFixSubPackageDefine_1.ResourcePackagePositionData;
        o.instanceId = e;
        o.x = i;
        o.y = a;
        o.z = t;
        this.Context.positions = [o]
    }
    static async Init()
    {
        for (const e of [this.BlockModule;
this.VideoModule;
this.VoiceModule]) await e.PrepareManifests()
    }
    static async CheckOptionalPacks(e, i)
    {
        this.UpdatePlayerInfoFromHttpData(), LauncherLog_1.LauncherLog.Info("Optional package CheckOptionalPacks开始");
        this.TraceId = Math.floor(1e6 * Math.random());
        this.KXg = 2;
        var a, t;
        o = new Date;
        o = (this.StartTime = o.getTime(), [this.BlockModule;
this.VideoModule;
this.VoiceModule]);
        this.t7S = e;
        this.IsGrayBoxHit() && void 0 !== HotFixManager_1.HotFixManager.LaunchSubPackageHttpData ? (RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && RemoteConfig_1.RemoteInfo.ActiveTier === LauncherDeviceTierLib_1.ETier.None && 1 === (a = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetDeviceSupportTiers()).length && ((t = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetActiveTier()) === LauncherDeviceTierLib_1.ETier.None || a.includes(t) ? (RemoteConfig_1.RemoteInfo.ActiveTier = a[0], LauncherLog_1.LauncherLog.Info("Optional package 可用画质仅一级, 直接采用: " + (0, LauncherDeviceTierLib_1.TierToLabel)(a[0]))) : (HotFixManager_1.HotFixManager.SelectResourceQualityTier = a[0], LauncherLog_1.LauncherLog.Info("Optional package 本地档位不受支持, 打开界面重新选择", ["localTier", (0, LauncherDeviceTierLib_1.TierToLabel)(t)]))); this.UpdateDecision(), await this.Ggv(e, i)) : (RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && RemoteConfig_1.RemoteInfo.ActiveTier === LauncherDeviceTierLib_1.ETier.None && (RemoteConfig_1.RemoteInfo.ActiveTier = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetHighestSupportTier()); this.A_E(), LauncherLog_1.LauncherLog.Info("Optional package 不满足下载条件, 直接全量下载.", ["GrayBoxHit", "" + this.IsGrayBoxHit()], ["HttpDataUndefined", "" + (void 0 === HotFixManager_1.HotFixManager.LaunchSubPackageHttpData)], ["档位", (0, LauncherDeviceTierLib_1.TierToLabel)(RemoteConfig_1.RemoteInfo.ActiveTier)]), [, , , , a] = e.CalcNeedSizeInfo(RemoteConfig_1.RemoteInfo.ActiveTier); this.Nmy = a; t = OptionalPackSelector_1.OptionalPackSelector.SelectMax(o; this.Context, RemoteConfig_1.RemoteInfo.ActiveTier); this.Vmy = t; this.ResUpdateState = 1; this.CjS(1, t.maxSize + a), e.AppendResPackageInfo(t.maxPacks); this._hE())
    }
    static async Ggv(e, i)
    {
        let a = !1;
        var t = Platform_1.Platform.IsWindowsOnlyPlatform() ? LauncherPackageStateLib_1.LauncherPackageStateLib.GetCommandLinePackageType() : 0;
        o = (Platform_1.Platform.IsWindowsOnlyPlatform() && 0 === t && LauncherLog_1.LauncherLog.Error("Optional package Windows平台未获取到包体类型命令行参数"), 0 !== t ? t : LauncherPackageStateLib_1.LauncherPackageStateLib.GetSavedPackageType(RemoteConfig_1.RemoteInfo.ActiveTier));
        r = HotFixManager_1.HotFixManager.GetTargetResourceQualityTier();
        switch (RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && (RemoteConfig_1.RemoteInfo.ActiveTier === LauncherDeviceTierLib_1.ETier.None || void 0 !== r && r !== RemoteConfig_1.RemoteInfo.ActiveTier) || 0 === o ? (HotFixManager_1.HotFixManager.DownLoadViewChosePromise = new Promise(e =>
            {
                HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack = e
            }); i.SetDownLoadActive(!0), await HotFixManager_1.HotFixManager.DownLoadViewChosePromise; this.ResUpdateState = HotFixManager_1.HotFixManager.ResDownLoadType; this.KXg = 1, LauncherLog_1.LauncherLog.Info("Optional package 用户选择下载类型: " + this.ResUpdateState); this.RecordUserSelection()) : (this.ResUpdateState = 1 === o ? 1 : 2, LauncherLog_1.LauncherLog.Info(0 !== t ? "Optional package 使用启动器指定的包体类型: " + this.ResUpdateState : "Optional package 使用玩家上次选择的包体类型: " + this.ResUpdateState), 0 !== t && RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && !LauncherPackageStateLib_1.LauncherPackageStateLib.SetPackageType(RemoteConfig_1.RemoteInfo.ActiveTier; this.ResUpdateState) && LauncherLog_1.LauncherLog.Error("Optional package 同步启动器包体类型失败: " + this.ResUpdateState); a = !0); this.A_E(); this.rtE(); this.ReportInitialResDownloadState(!1, !0), a && (r = Number(this.GetResSize(this.ResUpdateState)); HotFixManager_1.HotFixManager.NeedDownLoadByte = r, (o = VideoResUpdate_1.VideoResUpdate.GetFreeSpace()) < r) && (LauncherLog_1.LauncherLog.Info(`Optional package 剩余空间不足, 需要: ${r} bytes, 剩余: ${o} bytes`); HotFixManager_1.HotFixManager.FreeSpaceCheckPromise = new Promise(e =>
            {
                HotFixManager_1.HotFixManager.FreeSpaceCheckDoneCallBack = e
            }); i.SetFreeSpaceTipsPopActive(!0), await HotFixManager_1.HotFixManager.FreeSpaceCheckPromise, LauncherLog_1.LauncherLog.Info("Optional package 剩余空间已满足，继续进入热更下载")); this.ResUpdateState)
        {
            case 1:
                e.AppendResPackageInfo(this.Vmy.maxPacks);
                this._hE();
                break;
            case 2:
                e.AppendResPackageInfo(this.Vmy.minPacks);
                this._hE();
                break;
            default:
                LauncherLog_1.LauncherLog.Error("Optional package 未知下载选项: " + this.ResUpdateState)
        }
    }
    static _hE()
    {
        var e = RemoteConfig_1.RemoteInfo.ActiveTier === LauncherDeviceTierLib_1.ETier.None ? "未分级" : (0, LauncherDeviceTierLib_1.TierToLabel)(RemoteConfig_1.RemoteInfo.ActiveTier);
        i = 1 === this.ResUpdateState ? "全量包" : 2 === this.ResUpdateState ? "精简包" : "未设置";
        LauncherLog_1.LauncherLog.Info("Optional package 本次流程生效的资源配置", ["资源等级", e], ["包体类型", i])
    }
    static A_E()
    {
        RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && RemoteConfig_1.RemoteInfo.ActiveTier !== LauncherDeviceTierLib_1.ETier.None && VideoResUpdate_1.VideoResUpdate.DeleteLegacyVideoDir()
    }
    static rtE()
    {
        var e = RemoteConfig_1.RemoteInfo.ActiveTier;
        if (Platform_1.Platform.IsMobilePlatform() && RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && e !== LauncherDeviceTierLib_1.ETier.None)
        {
            LauncherLog_1.LauncherLog.Info("Optional package 清理移动端非当前档位资源", ["activeTier", (0, LauncherDeviceTierLib_1.TierToLabel)(e)]);
            for (const a of ResPackageInfo_1.ResPackageInfo.GetAllTierableBaseInfos())
            {
                var i = a.GetTierPackageInfo(e);
                for (const t of a.GetAllTierPackageInfos()) t !== i && (t.ClearRecord(), t.DeleteTierLocalFiles())
            }
            for (const o of [LauncherDeviceTierLib_1.ETier.SD, LauncherDeviceTierLib_1.ETier.HD, LauncherDeviceTierLib_1.ETier.UHD]) o !== e && VideoResUpdate_1.VideoResUpdate.DeleteTierVideoDir(o)
        }
    }
    static UpdateDecision()
    {
        var e = [this.BlockModule;
this.VideoModule;
this.VoiceModule];
        i = RemoteConfig_1.RemoteInfo.ActiveTier;
        e = OptionalPackSelector_1.OptionalPackSelector.Select(e; this.Context, i);
        a = (this.Vmy = e; this.t7S && ([, , , , a] = this.t7S.CalcNeedSizeInfo(i); this.Nmy = a), e.minSize + this.Nmy);
        e = e.maxSize + this.Nmy;
        this.CjS(1, e, i);
        this.CjS(2, a, i), LauncherLog_1.LauncherLog.Info(`Optional package 分包计算完成: 档位: ${(0,LauncherDeviceTierLib_1.TierToLabel)(i)||"(默认)"}, 全量包大小: ${Number(e/PackSelectionTypes_1.MB_SIZE).toFixed(2)} MB, 精简包大小: ${Number(a/PackSelectionTypes_1.MB_SIZE).toFixed(2)} MB`)
    }
    static SwitchResTier(e)
    {
        if (void 0 !== e)
        {
            if (e === RemoteConfig_1.RemoteInfo.ActiveTier) return;
            if (!RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled()) return void LauncherLog_1.LauncherLog.Warn("Optional package 分级开关未开启, 忽略切换画质档位请求");
            LauncherLog_1.LauncherLog.Info("Optional package 切换画质档位: " + (0, LauncherDeviceTierLib_1.TierToLabel)(e));
            RemoteConfig_1.RemoteInfo.ActiveTier = e
        }
        this.UpdateDecision()
    }
    static IsGrayBoxHit()
    {
        if (Platform_1.Platform.IsCloudGame()) LauncherLog_1.LauncherLog.Info("云游戏不开启分包");
        else if (UE.KuroLauncherLibrary.NeedHotPatch())
        {
            var e = UE.KuroLauncherLibrary.IsEnableOptionalPackage();
            if (LauncherLog_1.LauncherLog.Info(`PlatformType : ${Platform_1.Platform.Type}, EnableOptionalPackage: ` + e), e) return UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK ? BaseConfigController_1.BaseConfigController.CheckGrayBoxHitByDeviceId(OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX, UE.KuroSDKManager.GetBasicInfo().DeviceId) : (LauncherLog_1.LauncherLog.Info("Optional package 灰度检查: SDK未启用, 灰度命中"), !0);
            LauncherLog_1.LauncherLog.Info("Optional package not enabled, skipping gray box check")
        }
        else LauncherLog_1.LauncherLog.Info("Hot patch not needed, skipping optional package gray box check");
        return !1
    }
    static RecordUserSelection()
    {
        var e;
        LauncherPackageStateLib_1.LauncherPackageStateLib.SetSavedPackageType(RemoteConfig_1.RemoteInfo.ActiveTier; this.ResUpdateState), LauncherLog_1.LauncherLog.Info("Optional package 记录玩家选择的包体类型: " + this.ResUpdateState), RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && (Platform_1.Platform.IsWindowsOnlyPlatform() && !LauncherPackageStateLib_1.LauncherPackageStateLib.SetPackageType(RemoteConfig_1.RemoteInfo.ActiveTier; this.ResUpdateState) && LauncherLog_1.LauncherLog.Error("Optional package 同步启动器包体类型失败: " + this.ResUpdateState); e = RemoteConfig_1.RemoteInfo.ActiveTier !== LauncherDeviceTierLib_1.ETier.None ? RemoteConfig_1.RemoteInfo.ActiveTier : LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetRecommendedTier(), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.ResourceQualityTier, e), LauncherLog_1.LauncherLog.Info("Optional package 记录玩家选择的画质档位: " + (0, LauncherDeviceTierLib_1.TierToLabel)(e)))
    }
    static Q8S(e)
    {
        return e ?? RemoteConfig_1.RemoteInfo.ActiveTier
    }
    static CjS(e, i, a)
    {
        a = this.Q8S(a);
        let t = this.k2f.get(a);
        t || (t = new Map; this.k2f.set(a, t)), t.set(e, i)
    }
    static GetResSize(e, i)
    {
        i = this.Q8S(i);
        return this.k2f.get(i)?.get(e) ?? 0n
    }
    static GetTierPacksSavedSize(e)
    {
        let i = 0n;
        for (const o of [ResPackageInfo_1.ResPackageInfo.ResourceInfo, ...ResPackageInfo_1.ResPackageInfo.GetAllLanguageInfos(), ...ResPackageInfo_1.ResPackageInfo.GetAllOptionalDownLoadInfo()])
        {
            var a = o?.GetTierPackageInfo(e);
            a && ([a] = a.CalculateSavedSizeAndTotalSize(), i += a)
        }
        for (const r of VideoResUpdate_1.VideoResUpdate.GetVideoMap(e).values())
        {
            var [, , , t] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(r);
            i += t
        }
        return i
    }
    static GetSpendTime()
    {
        return .001 * ((new Date).getTime() - this.StartTime)
    }
    static ReportInitialResDownloadState(e; i = !1)
    {
        (0, ProcedureUtil_1.isFirstTimeUpdateForPackage)() && ((i = new HotPatchLogReport_1.InitialResDownloadStateLog(this.ResUpdateState; this.GetSpendTime(), i ? 1 : e ? 0 : 2, HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", "" + this.TraceId; this.KXg, Number(HotFixManager_1.HotFixManager.GetAllCanClearSpace() / PackSelectionTypes_1.MB_SIZE), Number(this.GetResSize(this.ResUpdateState) / PackSelectionTypes_1.MB_SIZE))).i_download_pkg = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetActiveTier(); i.i_recommand_pkg = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetRecommendedTier(); i.i_storage_bef = Number(VideoResUpdate_1.VideoResUpdate.GetFreeSpace() / (1024n * PackSelectionTypes_1.MB_SIZE)), i.Report())
    }
    static ReportResDownloadDeviceStorageState(e, i, a)
    {
        new HotPatchLogReport_1.ResDownloadDeviceStorageState(this.ResUpdateState, !a, Number(e / PackSelectionTypes_1.MB_SIZE), Number(i / PackSelectionTypes_1.MB_SIZE), HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", "" + this.TraceId; this.KXg).Report()
    }
}(exports.ResourceDiffUpdaterManager = ResourceDiffUpdaterManager).BlockModule = new BlockResourceModule_1.BlockResourceModule;
ResourceDiffUpdaterManager.VideoModule = new VideoResourceModule_1.VideoResourceModule;
ResourceDiffUpdaterManager.VoiceModule = new VoiceResourceModule_1.VoiceResourceModule;
ResourceDiffUpdaterManager.k2f = new Map;
ResourceDiffUpdaterManager.Vmy = void 0;
ResourceDiffUpdaterManager.Nmy = 0n;
ResourceDiffUpdaterManager.t7S = void 0;
ResourceDiffUpdaterManager.ResUpdateState = 0;
ResourceDiffUpdaterManager.TraceId = -1;
ResourceDiffUpdaterManager.StartTime = -1;
ResourceDiffUpdaterManager.KXg = 2;
ResourceDiffUpdaterManager.Context = {
    activeQuestIds: [],
    finishedQuests: new Set,
    currentBlockIds: [],
    gender: -1,
    positions: []
};
//# sourceMappingURL=ResourceUpdateManager.js.map
