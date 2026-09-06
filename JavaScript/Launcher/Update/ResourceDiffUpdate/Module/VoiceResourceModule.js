"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VoiceResourceModule = void 0;
const ResPackageInfo_1 = require("../../../DiffPatch/Data/ResPackageInfo");
DiffUpdate_1 = require("../../../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../../../DiffPatch/Update/UpdateEvent");
VideoResUpdate_1 = require("../../../DiffPatch/Update/VideoResUpdate");
UrlPrefixDownload_1 = require("../../../Download/UrlPrefixDownload");
LauncherLanguageLib_1 = require("../../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../../Util/LauncherLog");
LanguageUpdateManager_1 = require("../../LanguageUpdateManager");
PackSelectionTypes_1 = require("../PackSelectionTypes");
ResourceDiffUpdater_1 = require("../Updater/ResourceDiffUpdater");
Platform_1 = require("../../../Platform/Platform");
BaseResourceModule_1 = require("./BaseResourceModule");
class VoiceResourceModule extends BaseResourceModule_1.BaseResourceModule
{
    async PrepareManifests()
    {
        var e = [];
        a = (ResPackageInfo_1.ResPackageInfo.AggregatedManifestInfo && e.push(ResPackageInfo_1.ResPackageInfo.AggregatedManifestInfo), ResPackageInfo_1.ResPackageInfo.GetAllLanguageInfos());
        for (const c of a) e.push(c);
        if (0 === e.length) return LauncherLog_1.LauncherLog.Info("No voice/language package to analysis manifests."), !0;
        var a = new UrlPrefixDownload_1.UrlPrefixDownload;
        o = new ResourceDiffUpdater_1.ResourceUpdateViewAgent;
        r = new ResourceDiffUpdater_1.ResourceDiffUpdateUiEvent;
        o = (r.InitEvent(o), "VoiceLanguageManifestUpdater");
        t = new UpdateEvent_1.UpdateReportEvent(o);
        a = new DiffUpdate_1.DiffUpdate(e, a, r, t, !0, DiffUpdate_1.EUpdateType.IndependentLang);
        let n = !0;
        try
        {
            var i = await a.HasContentOnRemote();
            (n = await a.DownloadManifests(i)) || LauncherLog_1.LauncherLog.Info("DownloadManifests failed", ["Updater", o]), (n = await a.ResolveManifests()) || LauncherLog_1.LauncherLog.Info("ResolveManifests failed", ["Updater", o])
        }
        catch (e)
        {
            n = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis language manifests exception.", e, ["Updater", o]) : LauncherLog_1.LauncherLog.Error("analysis language manifests exception.", ["error", e])
        }
        return n
    }
    ClassifyPacks(e, a; o = 0)
    {
        var r, t;
        n = new Set(LauncherLanguageLib_1.LauncherLanguageLib.GetUsedAudioCodes());
        i = !this.IsVoiceDownloadEnable();
        c = [];
        let s = 0n;
        for ([r, t] of ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos)
        {
            if (!i)
            {
                var f = this.svv(r);
                if (!n.has(f) && !t.ResourceVersionInfo.RecordVersion) continue
            }
            var [f] = t.AnalyzeRequireFiles(!1, a);
            let e = 0n;
            for (const u of f) e += u.Size;
            c.push(t), s += e
        }
        return LauncherLog_1.LauncherLog.Info("RoleVoice package 分类完成", ["downloadAll", i], ["usedAudioCodes", [...n].join(",")], ["count", c.length], ["totalSize", Number(s / PackSelectionTypes_1.MB_SIZE) + " MB"]),
        {
            minPacks: c,
            maxPacks: c,
            minSize: s,
            maxSize: s
        }
    }
    IsVoiceDownloadEnable()
    {
        return VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && !Platform_1.Platform.IsCloudGame() && !Platform_1.Platform.IsMacPlatform()
    }
    GetLocalSize(e)
    {
        let a = 0n;
        for (const r of e)
        {
            var o = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(r);
            o ? ([, , , , , , , o] = o.AnalyzeRequireFiles(), a += o) : LauncherLog_1.LauncherLog.Warn("RoleVoice package 获取角色语音大小时未找到资源包信息: " + r)
        }
        return a
    }
    Delete(e)
    {
        for (const o of e)
        {
            var a = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(o);
            a ? (a.DeleteLocalFiles(), a.ClearRecord()) : LauncherLog_1.LauncherLog.Warn("RoleVoice package 卸载角色语音时未找到资源包信息: " + o)
        }
    }
    GetLocalSizeByAudioCode(e)
    {
        let a = 0n;
        var o;
        r = ResPackageInfo_1.ResPackageInfo.GetLanguageInfo(e);
        r && ([, , , , , , , r] = r.AnalyzeRequireFiles(), a += r);
        for ([, o] of this.nvv(e))
        {
            var [, , , , , , , t] = o.AnalyzeRequireFiles();
            a += t
        }
        return a
    }
    DeleteByAudioCode(e)
    {
        var a, o;
        r = ResPackageInfo_1.ResPackageInfo.GetLanguageInfo(e);
        r && (r.DeleteLocalFiles(), r.ClearRecord(), LauncherLog_1.LauncherLog.Info("RoleVoice package 已删除语言包: " + e));
        for ([a, o] of this.nvv(e)) o.DeleteLocalFiles(), o.ClearRecord(), LauncherLog_1.LauncherLog.Info("RoleVoice package 已删除角色语音包: " + a);
        r = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(e);
        r && (r.CalculateDownloadStatus("VoiceModule DeleteByAudioCode"); r.Status = 0)
    }
    svv(e)
    {
        e = e.split("_");
        return e[e.length - 1]
    }
    nvv(e)
    {
        var a, o;
        r = [];
        for ([a, o] of ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos) this.svv(a) === e && r.push([a, o]);
        return r
    }
}
exports.VoiceResourceModule = VoiceResourceModule;
//# sourceMappingURL=VoiceResourceModule.js.map
