"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VoiceResourceModule = void 0;
const ResPackageInfo_1 = require("../../../DiffPatch/Data/ResPackageInfo");
DiffUpdate_1 = require("../../../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../../../DiffPatch/Update/UpdateEvent");
UrlPrefixDownload_1 = require("../../../Download/UrlPrefixDownload");
LanguageUpdateManager_1 = require("../../LanguageUpdateManager");
LauncherLanguageLib_1 = require("../../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../../Util/LauncherLog");
PackSelectionTypes_1 = require("../PackSelectionTypes");
ResourceDiffUpdater_1 = require("../Updater/ResourceDiffUpdater");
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
        n = new UpdateEvent_1.UpdateReportEvent(o);
        a = new DiffUpdate_1.DiffUpdate(e, a, r, n, !0, DiffUpdate_1.EUpdateType.IndependentLang);
        let t = !0;
        try
        {
            var i = await a.HasContentOnRemote();
            (t = await a.DownloadManifests(i)) || LauncherLog_1.LauncherLog.Info("DownloadManifests failed", ["Updater", o]), (t = await a.ResolveManifests()) || LauncherLog_1.LauncherLog.Info("ResolveManifests failed", ["Updater", o])
        }
        catch (e)
        {
            t = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis language manifests exception.", e, ["Updater", o]) : LauncherLog_1.LauncherLog.Error("analysis language manifests exception.", ["error", e])
        }
        return t
    }
    ClassifyPacks(e; a = 0)
    {
        var o, r;
        n = new Set(LauncherLanguageLib_1.LauncherLanguageLib.GetUsedAudioCodes());
        t = [];
        let i = 0n;
        for ([o, r] of ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos)
        {
            var c = this.m_v(o);
            if (n.has(c) || r.ResourceVersionInfo.RecordVersion)
            {
                var [c] = r.AnalyzeRequireFiles();
                let e = 0n;
                for (const s of c) e += s.Size;
                t.push(r), i += e
            }
        }
        return LauncherLog_1.LauncherLog.Info("RoleVoice package 分类完成", ["usedAudioCodes", [...n].join(",")], ["count", t.length], ["totalSize", Number(i / PackSelectionTypes_1.MB_SIZE) + " MB"]),
        {
            minPacks: t,
            maxPacks: t,
            minSize: i,
            maxSize: i
        }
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
        for ([, o] of this.d_v(e))
        {
            var [, , , , , , , n] = o.AnalyzeRequireFiles();
            a += n
        }
        return a
    }
    DeleteByAudioCode(e)
    {
        var a, o;
        r = ResPackageInfo_1.ResPackageInfo.GetLanguageInfo(e);
        r && (r.DeleteLocalFiles(), r.ClearRecord(), LauncherLog_1.LauncherLog.Info("RoleVoice package 已删除语言包: " + e));
        for ([a, o] of this.d_v(e)) o.DeleteLocalFiles(), o.ClearRecord(), LauncherLog_1.LauncherLog.Info("RoleVoice package 已删除角色语音包: " + a);
        r = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(e);
        r && (r.CalculateDownloadStatus("VoiceModule DeleteByAudioCode"); r.Status = 0)
    }
    m_v(e)
    {
        e = e.split("_");
        return e[e.length - 1]
    }
    d_v(e)
    {
        var a, o;
        r = [];
        for ([a, o] of ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos) this.m_v(a) === e && r.push([a, o]);
        return r
    }
}
exports.VoiceResourceModule = VoiceResourceModule;
//# sourceMappingURL=VoiceResourceModule.js.map
