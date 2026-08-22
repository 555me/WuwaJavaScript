"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomUpdateManager = void 0;
const LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ResPackageInfo_1 = require("../../../Launcher/DiffPatch/Data/ResPackageInfo");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ResUpdateFactory_1 = require("../ResManager/ResUpdateFactory");
PACKAGE_NAME = "{0}_{1}";
COOLDOWNTIME = 1e3;
class RoleLangCustomUpdateManager
{
    constructor()
    {
        this.CIr = new Map;
        this.sUv = new Map;
        this.uBv = new Set;
        this.boy = new Set;
        this.NoSpaceTime = 0;
        this.CheckAllDownloadComplete = t =>
        {
            var e;
            if (6 === t) return (e = Time_1.Time.Now) - this.NoSpaceTime < COOLDOWNTIME ? void 0 : (this.NoSpaceTime = e, void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_OutOfMemory"));
            if (4 === t)
            {
                for (var [i, r] of this.CIr) 4 === r.UpdateStatus && this.CIr.delete(i);
                for (const a of this.CIr.values())
                    if (1 === a.UpdateStatus) return;
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Notice_VoiceDIY_Download_Success")
            }
        };
        this.w6v = void 0;
        this.b6v = void 0;
        this.P6v = !1
    }
    Init()
    {}
    Clear()
    {
        this.CIr.clear();
        this.sUv.clear();
        this.uBv.clear();
        this.boy.clear()
    }
    GetPackageName(t)
    {
        var e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(t.RoleId);
        return StringUtils_1.StringUtils.IsBlank(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "GetPackageName StateGroup 为空", ["roleId", t.RoleId]), "") : (t = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(t.LangIndex).AudioCode, StringUtils_1.StringUtils.Format(PACKAGE_NAME, e, t))
    }
    async StartDownload(e)
    {
        var i = this.GetPackageName(e);
        if (this.uBv.has(i)) return this.uBv.delete(i), !1;
        let r = this.CIr.get(i);
        a = !1;
        if (!r)
        {
            let t = this.sUv.get(i);
            t || (t = ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateRoleVoiceUpdater(i, [i], 0); this.sUv.set(i, t));
            try
            {
                r = await t
            }
            finally
            {
                this.sUv.delete(i), r && this.uBv.has(i) && (r.Stop(); this.uBv.delete(i); a = !0)
            }
            if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "StartDownload CreateRoleVoiceUpdater 返回空", ["roleId", e.RoleId], ["langType", e.LangIndex], ["name", i]), !1;
            this.CIr.has(i) || (this.CIr.set(i, r), r.AddOnDownloadFinish(this.CheckAllDownloadComplete))
        }
        if (a) return !1;
        if (this.boy.has(i)) return !1;
        if (1 === r.UpdateStatus) return !1;
        this.boy.add(i);
        try
        {
            await r.UpdateResourceProcedure().catch(() =>
            {})
        }
        finally
        {
            this.boy.delete(i)
        }
        return 4 === r.UpdateStatus
    }
    IsDownloading(t)
    {
        t = this.GetPackageName(t);
        return this.sUv.has(t) ? !this.uBv.has(t) : 1 === this.CIr.get(t)?.UpdateStatus
    }
    PauseDownload(t)
    {
        var e;
        i = this.GetPackageName(t);
        this.sUv.has(i) ? this.uBv.add(i) : (e = this.CIr.get(i)) ? e.Stop() : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "PauseDownload 未找到 Updater", ["roleId", t.RoleId], ["langType", t.LangIndex], ["name", i])
    }
    GetDownloadProgress(t)
    {
        var t = this.GetPackageName(t);
        e = this.CIr.get(t);
        return 1 === e?.UpdateStatus && e.ViewInfo ? [Number(e.ViewInfo.SavedSize), Number(e.ViewInfo.TotalSize)] : (e = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(t)) ? ([t, e] = e.CalculateSavedSizeAndTotalSize(), [Number(t), Number(e)]) : [0, 1]
    }
    GetDownloadingSavedSizeTotal()
    {
        let t = 0n;
        for (const i of this.CIr.values())
        {
            var e;
            1 === i.UpdateStatus && (e = i.ViewInfo) && (t += e.SavedSize)
        }
        return t
    }
    GetDownloadStatus(t)
    {
        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.IsVoiceDownloadEnable()) return 2;
        var t = this.GetPackageName(t);
        e = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(t);
        if (e && e.IsCompleteDownload()) return 2;
        if (this.sUv.has(t)) return 1;
        e = this.CIr.get(t);
        if (!e) return 0;
        switch (e.UpdateStatus)
        {
            case 1:
            case 2:
                return 1;
            case 4:
                return 2;
            default:
                return 0
        }
    }
    DeletePackage(t)
    {
        var e = [];
        for (const a of t)
        {
            var i = this.GetPackageName(a);
            r = this.CIr.get(i);
            r && (1 === r.UpdateStatus && r.Stop(); this.CIr.delete(i)), e.push(i)
        }
        ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.Delete(e)
    }
    IsListDownloading()
    {
        return this.b6v ? !this.P6v : 1 === this.w6v?.UpdateStatus
    }
    A6v(t)
    {
        var e = [];
        for (const r of t)
        {
            var i = this.GetPackageName(r);
            StringUtils_1.StringUtils.IsBlank(i) || e.push(i)
        }
        return e
    }
    async StartDownloadList(t)
    {
        t = this.A6v(t);
        if (0 === t.length) return !1;
        let e = !1;
        if (!this.w6v)
        {
            this.b6v || (this.b6v = ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateRoleVoiceUpdater("RoleVoiceList", t, 0));
            try
            {
                this.w6v = await this.b6v
            }
            finally
            {
                this.b6v = void 0;
                this.w6v && this.P6v && (this.w6v.Stop(); this.P6v = !1; e = !0)
            }
            if (!this.w6v) return Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "StartDownloadList CreateRoleVoiceUpdater 返回空"), !1
        }
        return !e && 1 !== this.w6v.UpdateStatus && (await this.w6v.UpdateResourceProcedure().catch(() =>
        {}); 4 === this.w6v.UpdateStatus)
    }
    PauseDownloadList()
    {
        this.b6v ? this.P6v = !0 : this.w6v ? this.w6v.Stop() : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "PauseDownloadList 未找到 ListUpdater")
    }
    DeletePackageList(t)
    {
        t = this.A6v(t);
        this.w6v && (1 === this.w6v.UpdateStatus && this.w6v.Stop(); this.w6v = void 0);
        this.P6v = !1, 0 !== t.length && ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.Delete(t)
    }
}
exports.RoleLangCustomUpdateManager = RoleLangCustomUpdateManager;
//# sourceMappingURL=RoleLangCustomUpdateManager.js.map
