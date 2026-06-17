"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SubPackageDownLoadModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
VideoUpdateWrapper_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Updater/VideoUpdateWrapper");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
ReconnectDefine_1 = require("../ReConnect/ReconnectDefine");
ResUpdateFactory_1 = require("../ResManager/ResUpdateFactory");
SubPackageDefine_1 = require("./SubPackageDefine");
GB_BYTES = 1024 ** 3;
MB_BYTES = 1048576;
class SubPackageDownLoadModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.VFm = new Map;
        this.jFm = new Map;
        this.HFm = new Map;
        this.XXm = new Map;
        this.$Fm = new Map;
        this.KeyPackageState = 4;
        this.KeyPackageStateId = 1;
        this.DownLoadingSubPackageId = 0;
        this.PauseSubPackageId = 0;
        this.SubPackageDownLoadList = [];
        this.KeyIncludeSubPackageList = [];
        this.HaveTipsOutOfSpaceList = [];
        this.QFm = !1;
        this.OnDownloadFinish = (e, a) =>
        {

            var r;
            o = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "SubPackage-OnDownloadFinish", ["state", e], ["updater", a.Name], ["downLoadingId", o]), o && (4 !== e ? (a.CalculateSizeInfo(), (r = a.ViewInfo?.NotEnoughSpace) && !UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadFreeSpaceTipsView") && UiManager_1.UiManager.OpenView("SubPackageDownLoadFreeSpaceTipsView", o), 2 !== e && ControllerHolder_1.ControllerHolder.SubPackageController.StopSubPackageDownLoading(o), r || ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || !UiManager_1.UiManager.IsViewOpen("LoginView") || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "在登录界面下载资源失败，原因不为空间不足，且没有打开其他确认框，打开保底确认框"), ControllerHolder_1.ControllerHolder.SubPackageController.ShowDownloadSubPackageNetFailedConfirm(o))) : (ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageDownLoadLogEvent(o, 2, a); o === SubPackageDefine_1.KEY_SUBPACKAGE_ID && ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageKeySubPackageLogEvent(a.SpendTime, 2), ControllerHolder_1.ControllerHolder.SubPackageController.DownLoadFinish()))
        };
        this.kso = void 0;
        this.CSf = 0
    }
    OnInit()
    {

        this.KeyIncludeSubPackageList = [];
        this.HaveTipsOutOfSpaceList = [];
        for (const a of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
        {

            if (this.VFm.set(a.Id, 4); 1 === a.Type && (this.KeyPackageStateId = a.Id); 2 === a.Type)
            {

                this.HFm.set(a.Id, a.Area);
                for (const r of a.Area) this.XXm.set(r, a.Id)
            }
            if (3 === a.Type)
            {

                var e = [];
                for (const o of ConfigManager_1.ConfigManager.SubPackageConfig.GetVideoDataByBranch(a.BelongBranch) ?? []) e.push(o.CgId);
                this.$Fm.set(a.Id, e)
            }
        }
        return this.KeyPackageState = 4;
        this.DownLoadingSubPackageId = 0;
        this.SubPackageDownLoadList = [], !(this.QFm = !1)
    }
    async InitSubPackageDownLoadItemUpdater()
    {

        if (!this.QFm && ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "Start InitSubPackageDownLoadItemUpdater");
            this.GTf();
            this.QFm = !0;
            var o = [];
            e = [];
            t = [];
            for (const u of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
            {

                var n = u.Id;
                let a = [];
                if (this.jFm.has(n)) return void(a = this.jFm.get(n));
                let r = !1;
                var i = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(n);
                switch (i.Type)
                {

                    case 1:
                        break;
                    case 2:
                        a.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateMapBlockUpdater(n.toString(), i.Area, n));
                        this.jFm.set(n, a);
                        for (const c of i.Area)
                            if (e.includes(c))
                            {

                                r = !0;
                                break
                            } break;
                    case 3:
                        if (VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo())
                        {

                            var s = [];
                            for (const d of ConfigManager_1.ConfigManager.SubPackageConfig.GetVideoDataByBranch(i.BelongBranch) ?? []) t.includes(d.CgId) || s.push(d.CgId);
                            s.length <= 0 && (r = !0), a.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 6, s));
                            this.jFm.set(n, a)
                        }
                        break;
                    case 4:
                        VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && (ModelManager_1.ModelManager.QuestResourceModel.CalcPrepareResource(); 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? a.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 3, [])) : a.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 4, [])); this.jFm.set(n, a));
                        break;
                    default:
                        return
                }
                if (1 === i.Type) this.KeyPackageState = 5;
                else
                {

                    let e = !0;
                    for (const f of a) f.AddOnDownloadFinish(e =>
                    {

                        this.OnDownloadFinish(e, f)
                    }), f.IsCompleteDownloaded() || (e = !1);
                    var g = r || e ? 5 : 4;
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "SubPackage-InitSubPackageDownLoadItemUpdater", ["Id", i?.Id], ["isFinish", e], ["isKeyHave", r], ["state", g]);
                    2 === i.Type && (e || r) && o.push(...i.Area);
                    this.SetSubPackageDownLoadItemStateMap(n, g), r && this.KeyIncludeSubPackageList.push(i.Id)
                }
            }
            ControllerHolder_1.ControllerHolder.SubPackageController.SceneBlockSplitClientLoginPush(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "Finish InitSubPackageDownLoadItemUpdater")
        }
    }
    GTf()
    {

        this.KeyIncludeSubPackageList = [];
        this.jFm.clear()
    }
    async InitGameCoreUpdater()
    {

        var e = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateCoreUpdaters();
        let a = !0;
        for (const r of e) r.AddOnDownloadFinish(e =>
        {

            this.OnDownloadFinish(e, r)
        }), r.IsCompleteDownloaded() || (a = !1);
        this.jFm.set(SubPackageDefine_1.KEY_SUBPACKAGE_ID, e);
        this.KeyPackageState = a ? 5 : 4;
        this.SetSubPackageDownLoadItemStateMap(SubPackageDefine_1.KEY_SUBPACKAGE_ID; this.KeyPackageState)
    }
    GetSubPackageDownLoadItemUpdater(e)
    {

        var a = this.jFm.get(e);
        return a || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "获取分包下载器失败", ["id", e]), [])
    }
    GetSubPackageDownLoadItemStateById(a)
    {

        let r = this.VFm.get(a);
        if (!r)
        {

            var o = this.GetSubPackageDownLoadItemUpdater(a);
            if (!o || o.length <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("SubPackageDownLoad", 5, "获取分包下载状态失败", ["id", a]), 4;
            let e = !0;
            for (const t of o)
                if (t.ViewInfo.SavedSize !== t.ViewInfo.TotalSize)
                {

                    e = !1;
                    break
                } r = e ? 5 : 4;
            this.SetSubPackageDownLoadItemStateMap(a, r)
        }
        return r
    }
    GetSubPackageDownLoadVersionStateById(e)
    {

        let a = !0;
        r = !1;
        o = !1;
        for (const n of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageListByVersion(e) ?? [])
        {

            var t = this.VFm.get(n.Id);
            if (1 === t) return 1;
            a = a && 5 === t;
            r = r || 2 === t;
            o = !r && (o || 3 === t)
        }
        return a ? 5 : r ? 2 : o ? 3 : 4
    }
    GetVersionShowArrowByType(e)
    {

        return 2 === e
    }
    IsKeyPackageDownLoading()
    {

        return 1 === this.KeyPackageState
    }
    IsKeyPackageDownLoadingPause()
    {

        return 2 === this.KeyPackageState
    }
    IsKeyPackageDownLoadingFinish()
    {

        return 5 === this.KeyPackageState
    }
    IsKeyPackageDownLoadingNone()
    {

        return 4 === this.KeyPackageState
    }
    GetKeyPackageDownLoadingFileName()
    {

        var e = this.GetSubPackageDownLoadItemUpdater(SubPackageDefine_1.KEY_SUBPACKAGE_ID);
        if (e)
            for (const a of e)
                if (0 < a.ViewInfo.DownloadSpeed) return a.ViewInfo.FileName;
        return ""
    }
    GetKeySubPackageData()
    {

        var e = [];
        a = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
        a = (a.Type = 2, e.push(a), ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByType(2) ?? []);
        for (const o of a)
        {

            var r = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
            r.VersionId = o.Version, e.push(r)
        }
        return e
    }
    GetExpendSubPackageData()
    {

        var e = [];
        a = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
        a = (a.Type = 3, e.push(a), ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByType(3) ?? []);
        for (const o of a)
        {

            var r = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
            r.VersionId = o.Version, e.push(r)
        }
        return e
    }
    SetSubPackageDownLoadItemStateMap(e, a)
    {

        e && (this.VFm.set(e, a); e === this.KeyPackageStateId && (this.KeyPackageState = a); 1 === a && (this.DownLoadingSubPackageId = e); 2 === a) && (this.PauseSubPackageId = e)
    }
    GetSubPackageSpace(e)
    {

        e = this.GetSubPackageDownLoadItemUpdater(e);
        if (!e) return BigInt(0);
        let a = BigInt(0);
        for (const r of e) a += r.ViewInfo.TotalSize;
        return a
    }
    GetSubPackageCurrentTotalSpace(e)
    {

        e = this.GetSubPackageDownLoadItemUpdater(e);
        if (!e) return BigInt(0);
        let a = BigInt(0);
        for (const r of e) a += r.ViewInfo.TotalProgress;
        return a
    }
    GetSubPackageHaveDownLoadSpace(e)
    {

        var a = this.GetSubPackageDownLoadItemUpdater(e);
        if (!a) return BigInt(0);
        let r = BigInt(0);
        if (5 === this.GetSubPackageDownLoadItemStateById(e))
            for (const o of a) r += o.ViewInfo.SavedSize;
        else
            for (const t of a) r += t.ViewInfo.SavedSize, Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "获取SubPackage对应包已下载大小", ["id", e], ["TotalSize", t.ViewInfo.TotalSize], ["SavedSize", t.ViewInfo.SavedSize], ["updater", t.Name]);
        return r
    }
    GetSubPackageCurrentHaveDownLoadSpace(e)
    {

        var a = this.GetSubPackageDownLoadItemUpdater(e);
        if (!a) return BigInt(0);
        let r = BigInt(0);
        if (5 === this.GetSubPackageDownLoadItemStateById(e))
            for (const o of a) r += o.ViewInfo.CurProgress;
        else
            for (const t of a) r += t.ViewInfo.CurProgress;
        return r
    }
    GetSubPackageCanClearSpace()
    {

        var e = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
        return ControllerHolder_1.ControllerHolder.ResourceManagerController.GetUnneededResourceSize(e)[0]
    }
    GetSubPackageDownLoadSpeed()
    {

        if (!this.DownLoadingSubPackageId) return BigInt(0);
        var e = this.GetSubPackageDownLoadItemUpdater(this.DownLoadingSubPackageId);
        if (!e) return BigInt(0);
        let a = BigInt(0);
        for (const r of e) a += r.ViewInfo.DownloadSpeed;
        return a
    }
    ByteConverter(e)
    {

        return e < 0 ? "<0.01MB" : (e = Number(e), (e = +GB_BYTES <= e ?
        {

            Value: e / GB_BYTES,
            Unit: "GB"
        } :
        {

            Value: e / MB_BYTES,
            Unit: "MB"
        }).Value.toFixed(2).replace(/\.?0+$/, "") + " " + e.Unit)
    }
    get NetworkListener()
    {

        return this.kso || (this.kso = new UE.KuroNetworkChange);
        this.kso
    }
    NeedShowBattleViewButton()
    {

        return !!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (0 !== this.DownLoadingSubPackageId || 0 !== this.PauseSubPackageId)
    }
    DownLoadPercentage()
    {

        let e = BigInt(0);
        a = BigInt(0);
        return this.DownLoadingSubPackageId ? (e += this.GetSubPackageHaveDownLoadSpace(this.DownLoadingSubPackageId), a += this.GetSubPackageSpace(this.DownLoadingSubPackageId), [Number(e) / Number(a), 1]) : (this.PauseSubPackageId && (e += this.GetSubPackageHaveDownLoadSpace(this.PauseSubPackageId), a += this.GetSubPackageSpace(this.PauseSubPackageId)), [Number(e) / Number(a), 2])
    }
    OpenSubPackageDownLoadConfirm(e, n, i, s)
    {

        var a;
        s && 0 < s && this.CSf > TimeUtil_1.TimeUtil.GetServerTimeStamp() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "分包下载确认框CD时间未到") : (this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0), (a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399)).FunctionMap.set(1, () =>
        {

            this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0), ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), a.FunctionMap.set(2, () =>
        {

            this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0);
            var e;
            a = [];
            if (i)
                for (var [r, o] of this.VFm) 5 !== o && ((o = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(r)) && 2 === o.Type) && a.push(r);
            else if (n)
                for (const t of n) t <= 0 || (e = this.GetBlockBelongToSubPackage(t), a.push(e));
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(a), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        }); a.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a))
    }
    GetBlockBelongToSubPackage(e)
    {

        for (var [a, r] of this.HFm)
            if (r.includes(e)) return a;
        return 0
    }
    GetBlockBelongToBlockGroup(e)
    {

        var a = this.XXm.get(e);
        if (a)
        {

            a = this.HFm.get(a);
            if (a) return a
        }
        return [e]
    }
    GetVideoBelongToSubPackage(e)
    {

        for (var [a, r] of this.$Fm)
            if (r.includes(e)) return a;
        return 0
    }
    CheckAdventureTeleportHaveSubPackage(e)
    {

        var a, r;
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || !e || !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) || (r = Vector_1.Vector.Create(e.BornPosition[0], e.BornPosition[1], e.BornPosition[2]), (a = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetMapBlockFromPosition(e.MapConfigId, r)) < 0) || ([e, r] = ControllerHolder_1.ControllerHolder.ResourceManagerController.IsBlockResourceDownloaded(e.MapConfigId, r), e ? !r || (this.OpenBlockNeedReLoginConfirm(), !1) : (this.OpenSubPackageDownLoadConfirm("SubPackageDownLoad_CommonLock_Confirm", [a]), !1))
    }
    CheckActivityTeleportHaveSubPackage(e)
    {

        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {

            e = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(e);
            if (e)
                for (const a of e.AreaList)
                {

                    if (5 !== this.GetSubPackageDownLoadItemStateById(this.GetBlockBelongToSubPackage(a))) return !1;
                    if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(a)) return this.OpenBlockNeedReLoginConfirm(), !1
                }
        }
        return !0
    }
    CheckOnlineHaveSubPackage()
    {

        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
            for (var [e, a] of this.VFm)
                if (2 === ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(e).Type && 5 !== a) return this.OpenSubPackageDownLoadConfirm("SubPackageDownLoad_OnlineLock_Confirm", void 0, !0), !1;
        return !0
    }
    CheckGenderHaveSubPackage()
    {

        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return !0;
        this.UpdaterDownLoadSize();
        this.UpdaterFinishState();
        var e, a, r;
        o = [];
        for ([e, a] of this.VFm) 5 !== a && ((r = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(e)) && 4 === r.Type) && o.push(e);
        var t = o.length < 1;
        return t || this.OpenSubPackageDownLoadConfirmByExpend("SubPackageDownLoad_GenderLock_Confirm", o), t
    }
    OpenSubPackageDownLoadConfirmByExpend(e, a)
    {

        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399);
        r.FunctionMap.set(1, () =>
        {

            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), r.FunctionMap.set(2, () =>
        {

            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(a), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        });
        r.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
    OpenSubPackageByQuest(e)
    {

        var [e, a] = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetQuestRefRes(e);
        r = [];
        for (const n of e)
        {

            var o = this.GetBlockBelongToSubPackage(n);
            0 < o && !r.includes(o) && r.push(o)
        }
        for (const i of a)
        {

            var t = this.GetVideoBelongToSubPackage(i);
            0 < t && !r.includes(t) && r.push(t)
        }
        return ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload"), !0
    }
    HaveNotEnoughSpace(e)
    {

        for (const a of this.GetSubPackageDownLoadItemUpdater(e) ?? [])
            if (a.CalculateSizeInfo(), a.ViewInfo?.NotEnoughSpace) return !0;
        return !1
    }
    UpdaterDownLoadSize()
    {

        for (var [, e] of this.jFm)
            for (const o of e)
            {

                var a, r;
                o instanceof VideoUpdateWrapper_1.VideoUpdateWrapper && (a = o) && void 0 !== a.VideoIds && (r = ModelManager_1.ModelManager.QuestResourceModel.FilterVideoByFinishedQuest(a.VideoIds); a.SetDownloadVideos(r, ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender())), o.CalculateSizeInfo()
            }
    }
    UpdaterFinishState()
    {

        for (var [a, r] of this.jFm)
        {

            let e = !0;
            for (const o of r)
                if (!o.IsCompleteDownloaded())
                {

                    e = !1;
                    break
                } e && this.SetSubPackageDownLoadItemStateMap(a, 5)
        }
    }
    OpenBlockNeedReLoginConfirm()
    {

        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(425);
        e.FunctionMap.set(2, () =>
        {

            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView(), ControllerHolder_1.ControllerHolder.ReConnectController.Logout(ReconnectDefine_1.ELogoutReason.SubPackageNeedReLogin)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e)
    }
    GetCanCleanSceneIdList()
    {

        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return [];
        var e = [];
        const [a] = ResourceUpdateManager_1.ResourceDiffUpdaterManager.CheckCoreBlockAndVideo();
        for (const r of ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetDownLoadSubPackageTableAll() ?? []) 2 !== r.Type || r.Area.some(e => a.has(e)) || e.push(r.Id);
        return e
    }
    GetCanCleanVideoSpace()
    {

        var e = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
        e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetUnusedVideos(e);
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetVideoResLocalSize(e)
    }
    GetAllCanClearSpace()
    {

        var e = this.GetCanCleanSceneIdList();
        let a = BigInt(0);
        for (const r of e) a += this.GetSubPackageHaveDownLoadSpace(r);
        e = this.GetCanCleanVideoSpace();
        return a += e
    }
    CheckSubPackageDownLoadBySubPackageId(e)
    {

        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || !e || 5 === this.GetSubPackageDownLoadItemStateById(e) || (this.OpenSubPackageDownLoadConfirmByExpend("SubPackageDownLoad_CommonLock_Confirm", [e]), !1)
    }
}
exports.SubPackageDownLoadModel = SubPackageDownLoadModel;
//# sourceMappingURL=SubPackageDownLoadModel.js.map
