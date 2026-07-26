"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SubPackageDownLoadModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
GuideDownLoadQuestAll_1 = require("../../../Core/Define/ConfigQuery/GuideDownLoadQuestAll");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate");
PackSelectionTables_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Config/PackSelectionTables");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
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
        this.FB0 = void 0;
        this.QFm = !1;
        this.OnDownloadFinish = (e, r) =>
        {
            var o;
            a = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "SubPackage-OnDownloadFinish", ["state", e], ["updater", r.Name], ["downLoadingId", a]), a && (4 !== e ? (r.CalculateSizeInfo(), (o = r.ViewInfo?.NotEnoughSpace) && !UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadFreeSpaceTipsView") && UiManager_1.UiManager.OpenView("SubPackageDownLoadFreeSpaceTipsView", a), 2 !== e && ControllerHolder_1.ControllerHolder.SubPackageController.StopSubPackageDownLoading(a), o || ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || !UiManager_1.UiManager.IsViewOpen("LoginView") || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "在登录界面下载资源失败，原因不为空间不足，且没有打开其他确认框，打开保底确认框"), ControllerHolder_1.ControllerHolder.SubPackageController.ShowDownloadSubPackageNetFailedConfirm(a))) : (ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageDownLoadLogEvent(a, 2, r); a === SubPackageDefine_1.KEY_SUBPACKAGE_ID && ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageKeySubPackageLogEvent(r.SpendTime, 2), ControllerHolder_1.ControllerHolder.SubPackageController.DownLoadFinish()))
        };
        this.kso = void 0;
        this.CSf = 0
    }
    OnInit()
    {
        this.KeyIncludeSubPackageList = [];
        this.HaveTipsOutOfSpaceList = [];
        for (const r of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
        {
            if (this.VFm.set(r.Id, 4); 1 === r.Type && (this.KeyPackageStateId = r.Id); 2 === r.Type)
            {
                this.HFm.set(r.Id, r.Area);
                for (const o of r.Area) this.XXm.set(o, r.Id)
            }
            if (3 === r.Type)
            {
                var e = [];
                for (const a of ConfigManager_1.ConfigManager.SubPackageConfig.GetVideoDataByBranch(r.BelongBranch) ?? []) e.push(a.CgId);
                this.$Fm.set(r.Id, e)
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
            var a = [];
            e = [];
            t = [];
            for (const g of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
            {
                var n = g.Id;
                let r = [];
                if (this.jFm.has(n)) return void(r = this.jFm.get(n));
                let o = !1;
                var i = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(n);
                switch (i.Type)
                {
                    case 1:
                        break;
                    case 2:
                        r.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateMapBlockUpdater(n.toString(), i.Area, n));
                        this.jFm.set(n, r);
                        for (const c of i.Area)
                            if (e.includes(c))
                            {
                                o = !0;
                                break
                            } break;
                    case 3:
                        if (VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo())
                        {
                            var s = [];
                            for (const l of ConfigManager_1.ConfigManager.SubPackageConfig.GetVideoDataByBranch(i.BelongBranch) ?? []) t.includes(l.CgId) || s.push(l.CgId);
                            s.length <= 0 && (o = !0), r.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 6, s));
                            this.jFm.set(n, r)
                        }
                        break;
                    case 4:
                        VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && (ModelManager_1.ModelManager.QuestResourceModel.CalcPrepareResource(); 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? r.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 3, [])) : r.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 4, [])); this.jFm.set(n, r));
                        break;
                    default:
                        return
                }
                if (1 === i.Type) this.KeyPackageState = 5;
                else
                {
                    let e = !0;
                    for (const f of r) f.AddOnDownloadFinish(e =>
                    {
                        this.OnDownloadFinish(e, f)
                    }), f.IsCompleteDownloaded() || (e = !1);
                    var u = o || e ? 5 : 4;
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "SubPackage-InitSubPackageDownLoadItemUpdater", ["Id", i?.Id], ["isFinish", e], ["isKeyHave", o], ["state", u]);
                    2 === i.Type && (e || o) && a.push(...i.Area);
                    this.SetSubPackageDownLoadItemStateMap(n, u), o && this.KeyIncludeSubPackageList.push(i.Id)
                }
            }
            ControllerHolder_1.ControllerHolder.SubPackageController.SceneBlockSplitClientLoginPush(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "Finish InitSubPackageDownLoadItemUpdater")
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
        let r = !0;
        for (const o of e) o.AddOnDownloadFinish(e =>
        {
            this.OnDownloadFinish(e, o)
        }), o.IsCompleteDownloaded() || (r = !1);
        this.jFm.set(SubPackageDefine_1.KEY_SUBPACKAGE_ID, e);
        this.KeyPackageState = r ? 5 : 4;
        this.SetSubPackageDownLoadItemStateMap(SubPackageDefine_1.KEY_SUBPACKAGE_ID; this.KeyPackageState)
    }
    GetSubPackageDownLoadItemUpdater(e)
    {
        var r = this.jFm.get(e);
        return r || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "获取分包下载器失败", ["id", e]), [])
    }
    GetSubPackageDownLoadItemStateById(r)
    {
        let o = this.VFm.get(r);
        if (!o)
        {
            var a = this.GetSubPackageDownLoadItemUpdater(r);
            if (!a || a.length <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("SubPackageDownLoad", 5, "获取分包下载状态失败", ["id", r]), 4;
            let e = !0;
            for (const t of a)
                if (t.ViewInfo.SavedSize !== t.ViewInfo.TotalSize)
                {
                    e = !1;
                    break
                } o = e ? 5 : 4;
            this.SetSubPackageDownLoadItemStateMap(r, o)
        }
        return o
    }
    GetSubPackageDownLoadVersionStateById(e)
    {
        let r = !0;
        o = !1;
        a = !1;
        for (const n of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageListByVersion(e) ?? [])
        {
            var t = this.VFm.get(n.Id);
            if (1 === t) return 1;
            r = r && 5 === t;
            o = o || 2 === t;
            a = !o && (a || 3 === t)
        }
        return r ? 5 : o ? 2 : a ? 3 : 4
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
            for (const r of e)
                if (0 < r.ViewInfo.DownloadSpeed) return r.ViewInfo.FileName;
        return ""
    }
    GetKeySubPackageData()
    {
        var e = [];
        r = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
        r = (r.Type = 2, e.push(r), ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByType(2) ?? []);
        for (const a of r)
        {
            var o = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
            o.VersionId = a.Version, e.push(o)
        }
        return e
    }
    GetExpendSubPackageData()
    {
        var e = [];
        r = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
        r = (r.Type = 3, e.push(r), ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByType(3) ?? []);
        for (const a of r)
        {
            var o = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
            o.VersionId = a.Version, e.push(o)
        }
        return e
    }
    SetSubPackageDownLoadItemStateMap(e, r)
    {
        e && (this.VFm.set(e, r); e === this.KeyPackageStateId && (this.KeyPackageState = r); 1 === r && (this.DownLoadingSubPackageId = e); 2 === r) && (this.PauseSubPackageId = e)
    }
    GetSubPackageSpace(e)
    {
        e = this.GetSubPackageDownLoadItemUpdater(e);
        if (!e) return BigInt(0);
        let r = BigInt(0);
        for (const o of e) r += o.ViewInfo.TotalSize;
        return r
    }
    GetSubPackageCurrentTotalSpace(e)
    {
        e = this.GetSubPackageDownLoadItemUpdater(e);
        if (!e) return BigInt(0);
        let r = BigInt(0);
        for (const o of e) r += o.ViewInfo.TotalProgress;
        return r
    }
    GetSubPackageHaveDownLoadSpace(e)
    {
        var r = this.GetSubPackageDownLoadItemUpdater(e);
        if (!r) return BigInt(0);
        let o = BigInt(0);
        if (5 === this.GetSubPackageDownLoadItemStateById(e))
            for (const a of r) o += a.ViewInfo.SavedSize;
        else
            for (const t of r) o += t.ViewInfo.SavedSize, Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "获取SubPackage对应包已下载大小", ["id", e], ["TotalSize", t.ViewInfo.TotalSize], ["SavedSize", t.ViewInfo.SavedSize], ["updater", t.Name]);
        return o
    }
    GetSubPackageCurrentHaveDownLoadSpace(e)
    {
        var r = this.GetSubPackageDownLoadItemUpdater(e);
        if (!r) return BigInt(0);
        let o = BigInt(0);
        if (5 === this.GetSubPackageDownLoadItemStateById(e))
            for (const a of r) o += a.ViewInfo.CurProgress;
        else
            for (const t of r) o += t.ViewInfo.CurProgress;
        return o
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
        let r = BigInt(0);
        for (const o of e) r += o.ViewInfo.DownloadSpeed;
        return r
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
    CheckGuideQuestNeedDownLoad()
    {
        var e = [];
        for (const o of this.FB0 ?? (this.FB0 = GuideDownLoadQuestAll_1.configGuideDownLoadQuestAll.GetConfigList() ?? []))
        {
            var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(o.QuestId);
            if (3 !== r && 2 !== r)
                for (const a of o.SubPackageList) 4 !== this.GetSubPackageDownLoadItemStateById(a) || e.includes(a) || e.push(a)
        }
        return [0 < e.length, e]
    }
    NeedShowBattleViewButton()
    {
        return !!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (0 !== this.DownLoadingSubPackageId || 0 !== this.PauseSubPackageId || this.CheckGuideQuestNeedDownLoad()[0])
    }
    DownLoadPercentage()
    {
        let e = BigInt(0);
        r = BigInt(0);
        return this.DownLoadingSubPackageId ? (e += this.GetSubPackageHaveDownLoadSpace(this.DownLoadingSubPackageId), r += this.GetSubPackageSpace(this.DownLoadingSubPackageId), [Number(e) / Number(r), 1]) : (this.PauseSubPackageId && (e += this.GetSubPackageHaveDownLoadSpace(this.PauseSubPackageId), r += this.GetSubPackageSpace(this.PauseSubPackageId)), [Number(e) / Number(r), 2])
    }
    OpenSubPackageDownLoadConfirm(e, n, i, s)
    {
        var r;
        s && 0 < s && this.CSf > TimeUtil_1.TimeUtil.GetServerTimeStamp() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "分包下载确认框CD时间未到") : (this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0), (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399)).FunctionMap.set(1, () =>
        {
            this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0), ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), r.FunctionMap.set(2, () =>
        {
            this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0);
            var e;
            r = [];
            if (i)
                for (var [o, a] of this.VFm) 5 !== a && ((a = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(o)) && 2 === a.Type) && r.push(o);
            else if (n)
                for (const t of n) t <= 0 || (e = this.GetBlockBelongToSubPackage(t), r.push(e));
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        }); r.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r))
    }
    GetBlockBelongToSubPackage(e)
    {
        for (var [r, o] of this.HFm)
            if (o.includes(e)) return r;
        return 0
    }
    GetBlockBelongToBlockGroup(e)
    {
        var r = this.XXm.get(e);
        if (r)
        {
            r = this.HFm.get(r);
            if (r) return r
        }
        return [e]
    }
    GetVideoBelongToSubPackage(e)
    {
        for (var [r, o] of this.$Fm)
            if (o.includes(e)) return r;
        return 0
    }
    CheckAdventureTeleportHaveSubPackage(e)
    {
        var r, o;
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || !e || !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) || (o = Vector_1.Vector.Create(e.BornPosition[0], e.BornPosition[1], e.BornPosition[2]), (r = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetMapBlockFromPosition(e.MapConfigId, o)) < 0) || ([e, o] = ControllerHolder_1.ControllerHolder.ResourceManagerController.IsBlockResourceDownloaded(e.MapConfigId, o), e ? !o || (this.OpenBlockNeedReLoginConfirm(), !1) : (this.OpenSubPackageDownLoadConfirm("SubPackageDownLoad_CommonLock_Confirm", [r]), !1))
    }
    CheckActivityTeleportHaveSubPackage(e)
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {
            e = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(e);
            if (e)
                for (const o of e.DownLoadSubPackageList)
                {
                    if (5 !== this.GetSubPackageDownLoadItemStateById(o)) return !1;
                    var r = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(o);
                    if (r)
                        for (const a of r.Area)
                            if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(a)) return this.OpenBlockNeedReLoginConfirm(), !1
                }
        }
        return !0
    }
    OpenSubPackageDownLoadConfirmBySubPackageIds(e, r)
    {
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399);
        o.FunctionMap.set(1, () =>
        {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), o.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        });
        o.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    CheckOnlineHaveSubPackage()
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
            for (var [e, r] of this.VFm)
                if (2 === ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(e).Type && 5 !== r) return this.OpenSubPackageDownLoadConfirm("SubPackageDownLoad_OnlineLock_Confirm", void 0, !0), !1;
        return !0
    }
    CheckGenderHaveSubPackage()
    {
        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return !0;
        this.UpdaterDownLoadSize();
        this.UpdaterFinishState();
        var e, r, o;
        a = [];
        for ([e, r] of this.VFm) 5 !== r && ((o = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(e)) && 4 === o.Type) && a.push(e);
        var t = a.length < 1;
        return t || this.OpenSubPackageDownLoadConfirmByExpend("SubPackageDownLoad_GenderLock_Confirm", a), t
    }
    OpenSubPackageDownLoadConfirmByExpend(e, r)
    {
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399);
        o.FunctionMap.set(1, () =>
        {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), o.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        });
        o.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    OpenSubPackageByQuest(e)
    {
        var [e, r] = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetQuestRefRes(e);
        o = [];
        for (const n of e)
        {
            var a = this.GetBlockBelongToSubPackage(n);
            0 < a && !o.includes(a) && o.push(a)
        }
        for (const i of r)
        {
            var t = this.GetVideoBelongToSubPackage(i);
            0 < t && !o.includes(t) && o.push(t)
        }
        return ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(o), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload"), !0
    }
    HaveNotEnoughSpace(e)
    {
        for (const r of this.GetSubPackageDownLoadItemUpdater(e) ?? [])
            if (r.CalculateSizeInfo(), r.ViewInfo?.NotEnoughSpace) return !0;
        return !1
    }
    UpdaterDownLoadSize()
    {
        for (var [, e] of this.jFm)
            for (const r of e) r.CalculateSizeInfo()
    }
    UpdaterFinishState()
    {
        for (var [r, o] of this.jFm)
        {
            let e = !0;
            for (const a of o)
                if (!a.IsCompleteDownloaded())
                {
                    e = !1;
                    break
                } e && this.SetSubPackageDownLoadItemStateMap(r, 5)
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
        const r = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetCoreBlockIds(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context);
        for (const o of PackSelectionTables_1.downLoadSubPackageTable.GetAll() ?? []) 2 !== o.Type || o.Area.some(e => r.has(e)) || e.push(o.Id);
        return e
    }
    GetCanCleanVideoSpace()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
        e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetUnusedVideos(new Set(e));
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetLocalSizeByVideoIds(e)
    }
    GetAllCanClearSpace()
    {
        var e = this.GetCanCleanSceneIdList();
        let r = BigInt(0);
        for (const o of e) r += this.GetSubPackageHaveDownLoadSpace(o);
        e = this.GetCanCleanVideoSpace();
        return r += e
    }
    CheckSubPackageDownLoadBySubPackageId(e)
    {
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || !e || 5 === this.GetSubPackageDownLoadItemStateById(e) || (this.OpenSubPackageDownLoadConfirmByExpend("SubPackageDownLoad_CommonLock_Confirm", [e]), !1)
    }
}
exports.SubPackageDownLoadModel = SubPackageDownLoadModel;
//# sourceMappingURL=SubPackageDownLoadModel.js.map
