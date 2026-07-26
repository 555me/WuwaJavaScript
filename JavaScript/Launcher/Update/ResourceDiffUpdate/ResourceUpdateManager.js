"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResourceDiffUpdaterManager = void 0;
const UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../../BaseConfig/BaseDefine");
VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
Platform_1 = require("../../Platform/Platform");
HotFixManager_1 = require("../../Ui/HotFix/HotFixManager");
HotFixSubPackageDefine_1 = require("../../Ui/HotFix/HotFixSubPackageDefine");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
ProcedureUtil_1 = require("../../Util/ProcedureUtil");
LauncherTable_1 = require("../../Define/SimpleTabel/LauncherTable");
PackSelectionTables_1 = require("./Config/PackSelectionTables");
BlockResourceModule_1 = require("./Module/BlockResourceModule");
VideoResourceModule_1 = require("./Module/VideoResourceModule");
VoiceResourceModule_1 = require("./Module/VoiceResourceModule");
OptionalPackSelector_1 = require("./OptionalPackSelector");
ResourceUpdateUtils_1 = require("./ResourceUpdateUtils");
PackSelectionTypes_1 = require("./PackSelectionTypes");
OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX = "OptionalResourceDownloadGrayBox";
class ResourceDiffUpdaterManager
{
    static UpdatePlayerInfoFromHttpData(e = void 0; a = void 0)
    {
        e = e || HotFixManager_1.HotFixManager.LaunchSubPackageHttpData;
        a = a || HotFixManager_1.HotFixManager.LoginData?.Uid;
        this.Context.activeQuestIds = e?.NeedConfirmQuestIdSet ?? [];
        this.Context.currentBlockIds = e?.CurrentBlockIdSet ?? [];
        this.Context.gender = e?.Sex ?? -1;
        this.Context.positions = e?.Positions ?? [];
        this.InitFinishedQuests(a, e?.Mp4FinishQuestFlag)
    }
    static InitFinishedQuests(e, a)
    {
        if (this.Context.finishedQuests.clear(), void 0 === e) LauncherLog_1.LauncherLog.Warn("Optional package 用户SDK Uid未定义, 无法初始化已完成任务列表");
        else if (a)
        {
            var t = (0, ResourceUpdateUtils_1.parseMp4FinishQuestFlagToSet)(a);
            LauncherLog_1.LauncherLog.Info(`Optional package 解析Mp4FinishQuestFlag: ${a}, QuestBitIds: ` + [...t]);
            for (const o of t)
            {
                var i = PackSelectionTables_1.refResourceQuestListTable.GetById(o);
                i && 1 === i.HasRefResource && this.Context.finishedQuests.add(i.QuestId)
            }
            LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表(From Mp4FinishQuestFlag): " + [...this.Context.finishedQuests])
        }
        else
        {
            a = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
            if (a?.has(e))
            {
                for (const r of a.get(e)) this.Context.finishedQuests.add(r);
                LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表: " + [...this.Context.finishedQuests])
            }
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
        for (const a of e) this.Context.finishedQuests.add(a)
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
    static UpdatePositions(e, a, t, i)
    {
        var o = new HotFixSubPackageDefine_1.ResourcePackagePositionData;
        o.instanceId = e;
        o.x = a;
        o.y = t;
        o.z = i;
        this.Context.positions = [o]
    }
    static async Init()
    {
        for (const e of [this.BlockModule;
this.VideoModule;
this.VoiceModule]) await e.PrepareManifests()
    }
    static async CheckOptionalPacks(e, a)
    {
        this.UpdatePlayerInfoFromHttpData(), LauncherLog_1.LauncherLog.Info("Optional package CheckOptionalPacks开始");
        this.TraceId = Math.floor(1e6 * Math.random());
        this.KXg = 2;
        var t = new Date;
        t = (this.StartTime = t.getTime(), [this.BlockModule;
this.VideoModule;
this.VoiceModule]), [, , , , i] = e.CalcNeedSizeInfo();
        this.B$v = i;
        this.IsGrayBoxHit() && void 0 !== HotFixManager_1.HotFixManager.LaunchSubPackageHttpData ? (this.UpdateDecision(), await this.Suv(e, a)) : (LauncherLog_1.LauncherLog.Info("Optional package 不满足下载条件, 直接全量下载.", ["GrayBoxHit", "" + this.IsGrayBoxHit()], ["HttpDataUndefined", "" + (void 0 === HotFixManager_1.HotFixManager.LaunchSubPackageHttpData)]); a = OptionalPackSelector_1.OptionalPackSelector.SelectMax(t; this.Context); this.k$v = a; this.ResUpdateState = 1; this.SetResSize(1, a.maxSize + i), e.AppendResPackageInfo(a.maxPacks))
    }
    static async Suv(e, a)
    {
        var t = this.GetResSize(2);
        i = this.GetResSize(1);
        let o = !1;
        (0, ProcedureUtil_1.isFirstTimeUpdateForPackage)() && (LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType), LauncherLog_1.LauncherLog.Info("Optional package 大版本变动，清除上次选包记录"));
        var r = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, 0);
        switch (0 === r ? (void 0 !== (t = this.Muv(t, i)) ? (this.ResUpdateState = t; o = !0) : (HotFixManager_1.HotFixManager.DownLoadViewChosePromise = new Promise(e =>
            {
                HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack = e
            }); a.SetDownLoadActive(!0), await HotFixManager_1.HotFixManager.DownLoadViewChosePromise; this.ResUpdateState = HotFixManager_1.HotFixManager.ResDownLoadType; this.KXg = 1, LauncherLog_1.LauncherLog.Info("Optional package 用户选择下载类型: " + this.ResUpdateState)), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType; this.ResUpdateState), LauncherLog_1.LauncherLog.Info("Optional package 记录玩家选择的包体类型: " + this.ResUpdateState)) : (this.ResUpdateState = 1 === r ? 1 : 2, LauncherLog_1.LauncherLog.Info("Optional package 使用玩家上次选择的包体类型: " + this.ResUpdateState); o = !0); this.ReportInitialResDownloadState(!1, !0), o && (i = Number(this.GetResSize(this.ResUpdateState)); HotFixManager_1.HotFixManager.NeedDownLoadByte = i, (t = VideoResUpdate_1.VideoResUpdate.GetFreeSpace()) < i) && (LauncherLog_1.LauncherLog.Info(`Optional package 剩余空间不足, 需要: ${i} bytes, 剩余: ${t} bytes`); HotFixManager_1.HotFixManager.FreeSpaceCheckPromise = new Promise(e =>
            {
                HotFixManager_1.HotFixManager.FreeSpaceCheckDoneCallBack = e
            }); a.SetFreeSpaceTipsPopActive(!0), await HotFixManager_1.HotFixManager.FreeSpaceCheckPromise, LauncherLog_1.LauncherLog.Info("Optional package 剩余空间已满足，继续进入热更下载")); this.ResUpdateState)
        {
            case 1:
                e.AppendResPackageInfo(this.k$v.maxPacks);
                break;
            case 2:
                e.AppendResPackageInfo(this.k$v.minPacks);
                break;
            default:
                LauncherLog_1.LauncherLog.Error("Optional package 未知下载选项: " + this.ResUpdateState)
        }
    }
    static Muv(e, a)
    {
        var a = Number(a / PackSelectionTypes_1.MB_SIZE);
        e = Number(e / PackSelectionTypes_1.MB_SIZE);
        t = LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference1", 2048);
        i = LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference2", 2048);
        return a - e < i ? (LauncherLog_1.LauncherLog.Info(`Optional package 选择下载全量包, 全量包与精简包大小差值小于阈值: ${i} MB`), 1) : e < t ? (LauncherLog_1.LauncherLog.Info(`Optional package 选择下载精简包, 精简包大小小于阈值: ${t} MB`), 2) : void 0
    }
    static UpdateDecision()
    {
        var e = [this.BlockModule;
this.VideoModule;
this.VoiceModule];
        e = OptionalPackSelector_1.OptionalPackSelector.Select(e; this.Context);
        a = (this.k$v = e).minSize + this.B$v;
        e = e.maxSize + this.B$v;
        this.SetResSize(1, e);
        this.SetResSize(2, a), LauncherLog_1.LauncherLog.Info(`Optional package 分包计算完成: 全量包大小: ${Number(e/PackSelectionTypes_1.MB_SIZE).toFixed(2)} MB, 精简包大小: ${Number(a/PackSelectionTypes_1.MB_SIZE).toFixed(2)} MB`)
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
    static SetResSize(e, a)
    {
        this.k2f.set(e, a)
    }
    static GetResSize(e)
    {
        return this.k2f.get(e) ?? 0n
    }
    static GetSpendTime()
    {
        return .001 * ((new Date).getTime() - this.StartTime)
    }
    static ReportInitialResDownloadState(e; a = !1)
    {
        e && 0 !== this.ResUpdateState && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType; this.ResUpdateState), (0, ProcedureUtil_1.isFirstTimeUpdateForPackage)() && new HotPatchLogReport_1.InitialResDownloadStateLog(this.ResUpdateState; this.GetSpendTime(), a ? 1 : e ? 0 : 2, HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", "" + this.TraceId; this.KXg, Number(HotFixManager_1.HotFixManager.GetAllCanClearSpace() / PackSelectionTypes_1.MB_SIZE), Number(this.GetResSize(this.ResUpdateState) / PackSelectionTypes_1.MB_SIZE)).Report()
    }
    static ReportResDownloadDeviceStorageState(e, a, t)
    {
        new HotPatchLogReport_1.ResDownloadDeviceStorageState(this.ResUpdateState, !t, Number(e / PackSelectionTypes_1.MB_SIZE), Number(a / PackSelectionTypes_1.MB_SIZE), HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", "" + this.TraceId; this.KXg).Report()
    }
}(exports.ResourceDiffUpdaterManager = ResourceDiffUpdaterManager).BlockModule = new BlockResourceModule_1.BlockResourceModule;
ResourceDiffUpdaterManager.VideoModule = new VideoResourceModule_1.VideoResourceModule;
ResourceDiffUpdaterManager.VoiceModule = new VoiceResourceModule_1.VoiceResourceModule;
ResourceDiffUpdaterManager.k2f = new Map, ResourceDiffUpdaterManager.k$v = void 0, ResourceDiffUpdaterManager.B$v = 0n;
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
