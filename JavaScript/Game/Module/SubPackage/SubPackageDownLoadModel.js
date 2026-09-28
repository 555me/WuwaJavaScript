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
QuestReachableBlockByQuestId_1 = require("../../../Core/Define/ConfigQuery/QuestReachableBlockByQuestId");
QuestRefMapBlockConfigByQuestId_1 = require("../../../Core/Define/ConfigQuery/QuestRefMapBlockConfigByQuestId");
RecallConfigByRecallId_1 = require("../../../Core/Define/ConfigQuery/RecallConfigByRecallId");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate");
PackSelectionTables_1 = require("../../../Launcher/Update/ResourceDiffUpdate/Config/PackSelectionTables");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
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
        this.E2y = new Map;
        this.QFm = !1;
        this.OnDownloadFinish = (e, o) =>
        {
            var a;
            r = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "SubPackage-OnDownloadFinish", ["state", e], ["updater", o.Name], ["downLoadingId", r]), r && (4 !== e ? (o.CalculateSizeInfo(), (a = o.ViewInfo?.NotEnoughSpace) && !UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadFreeSpaceTipsView") && UiManager_1.UiManager.OpenView("SubPackageDownLoadFreeSpaceTipsView", r), 2 !== e && ControllerHolder_1.ControllerHolder.SubPackageController.StopSubPackageDownLoading(r), a || ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || !UiManager_1.UiManager.IsViewOpen("LoginView") || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "在登录界面下载资源失败，原因不为空间不足，且没有打开其他确认框，打开保底确认框"), ControllerHolder_1.ControllerHolder.SubPackageController.ShowDownloadSubPackageNetFailedConfirm(r))) : (ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageDownLoadLogEvent(r, 2, o); r === SubPackageDefine_1.KEY_SUBPACKAGE_ID && ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageKeySubPackageLogEvent(o.SpendTime, 2), ControllerHolder_1.ControllerHolder.SubPackageController.DownLoadFinish()))
        };
        this.kso = void 0;
        this.CSf = 0
    }
    OnInit()
    {
        this.KeyIncludeSubPackageList = [];
        this.HaveTipsOutOfSpaceList = [];
        for (const o of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
        {
            if (this.VFm.set(o.Id, 4); 1 === o.Type && (this.KeyPackageStateId = o.Id); 2 === o.Type)
            {
                this.HFm.set(o.Id, o.Area);
                for (const a of o.Area) this.XXm.set(a, o.Id)
            }
            if (3 === o.Type)
            {
                var e = [];
                for (const r of ConfigManager_1.ConfigManager.SubPackageConfig.GetVideoDataByBranch(o.BelongBranch) ?? []) e.push(r.CgId);
                this.$Fm.set(o.Id, e)
            }
        }
        return this.KeyPackageState = 4;
        this.DownLoadingSubPackageId = 0;
        this.SubPackageDownLoadList = [];
        this.E2y.clear(), !(this.QFm = !1)
    }
    async InitSubPackageDownLoadItemUpdater()
    {
        if (!this.QFm && ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "Start InitSubPackageDownLoadItemUpdater");
            this.GTf();
            this.QFm = !0;
            var r = [];
            e = [];
            t = [];
            for (const c of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageList() ?? [])
            {
                var n = c.Id;
                let o = [];
                if (this.jFm.has(n)) return void(o = this.jFm.get(n));
                let a = !1;
                var i = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(n);
                switch (i.Type)
                {
                    case 1:
                        break;
                    case 2:
                        o.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateMapBlockUpdater(n.toString(), i.Area, n));
                        this.jFm.set(n, o);
                        for (const d of i.Area)
                            if (e.includes(d))
                            {
                                a = !0;
                                break
                            } break;
                    case 3:
                        if (VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo())
                        {
                            var s = [];
                            for (const f of ConfigManager_1.ConfigManager.SubPackageConfig.GetVideoDataByBranch(i.BelongBranch) ?? []) t.includes(f.CgId) || s.push(f.CgId);
                            s.length <= 0 && (a = !0), o.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 6, s));
                            this.jFm.set(n, o)
                        }
                        break;
                    case 4:
                        VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && (ModelManager_1.ModelManager.QuestResourceModel.CalcPrepareResource(); 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? o.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 3, [])) : o.push(await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 4, [])); this.jFm.set(n, o));
                        break;
                    default:
                        return
                }
                if (1 === i.Type) this.KeyPackageState = 5;
                else
                {
                    let e = !0;
                    for (const g of o) g.AddOnDownloadFinish(e =>
                    {
                        this.OnDownloadFinish(e, g)
                    }), g.IsCompleteDownloaded() || (e = !1);
                    var l = a || e ? 5 : 4;
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "SubPackage-InitSubPackageDownLoadItemUpdater", ["Id", i?.Id], ["isFinish", e], ["isKeyHave", a], ["state", l]);
                    2 === i.Type && (e || a) && r.push(...i.Area);
                    this.SetSubPackageDownLoadItemStateMap(n, l), a && this.KeyIncludeSubPackageList.push(i.Id)
                }
            }
            ControllerHolder_1.ControllerHolder.SubPackageController.SceneBlockSplitClientLoginPush(r), await this.RefreshRecallDynamicItemsByStorage(), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "Finish InitSubPackageDownLoadItemUpdater")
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
        let o = !0;
        for (const a of e) a.AddOnDownloadFinish(e =>
        {
            this.OnDownloadFinish(e, a)
        }), a.IsCompleteDownloaded() || (o = !1);
        this.jFm.set(SubPackageDefine_1.KEY_SUBPACKAGE_ID, e);
        this.KeyPackageState = o ? 5 : 4;
        this.SetSubPackageDownLoadItemStateMap(SubPackageDefine_1.KEY_SUBPACKAGE_ID; this.KeyPackageState)
    }
    GetSubPackageDownLoadItemUpdater(e)
    {
        var o = this.jFm.get(e);
        return o || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "获取分包下载器失败", ["id", e]), [])
    }
    GetSubPackageDownLoadItemStateById(o)
    {
        let a = this.VFm.get(o);
        if (!a)
        {
            var r = this.GetSubPackageDownLoadItemUpdater(o);
            if (!r || r.length <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("SubPackageDownLoad", 5, "获取分包下载状态失败", ["id", o]), 4;
            let e = !0;
            for (const t of r)
                if (t.ViewInfo.SavedSize !== t.ViewInfo.TotalSize)
                {
                    e = !1;
                    break
                } a = e ? 5 : 4;
            this.SetSubPackageDownLoadItemStateMap(o, a)
        }
        return a
    }
    GetSubPackageDownLoadVersionStateById(e)
    {
        var o = (ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageListByVersion(e) ?? []).map(e => e.Id);
        o.push(...this.GetDynamicRecallItemsByVersion(e));
        let a = !0;
        r = !1;
        t = !1;
        for (const i of o)
        {
            var n = this.VFm.get(i);
            if (1 === n) return 1;
            a = a && 5 === n;
            r = r || 2 === n;
            t = !r && (t || 3 === n)
        }
        return a ? 5 : r ? 2 : t ? 3 : 4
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
            for (const o of e)
                if (0 < o.ViewInfo.DownloadSpeed) return o.ViewInfo.FileName;
        return ""
    }
    GetKeySubPackageData()
    {
        var e = [];
        o = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
        o = (o.Type = 2, e.push(o), [...ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByType(2) ?? []].sort((e, o) => o.SortId - e.SortId));
        for (const r of o)
        {
            var a = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
            a.VersionId = r.Version, e.push(a)
        }
        return e
    }
    GetExpendSubPackageData()
    {
        var e = [];
        o = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
        o = (o.Type = 3, e.push(o), [...ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByType(3) ?? []].sort((e, o) => o.SortId - e.SortId));
        for (const r of o)
        {
            var a = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
            a.VersionId = r.Version, e.push(a)
        }
        return e
    }
    SetSubPackageDownLoadItemStateMap(e, o)
    {
        e && (this.VFm.set(e, o); e === this.KeyPackageStateId && (this.KeyPackageState = o); 1 === o && (this.DownLoadingSubPackageId = e); 2 === o) && (this.PauseSubPackageId = e)
    }
    GetSubPackageSpace(e)
    {
        e = this.GetSubPackageDownLoadItemUpdater(e);
        if (!e) return BigInt(0);
        let o = BigInt(0);
        for (const a of e) o += a.ViewInfo.TotalSize;
        return o
    }
    GetSubPackageCurrentTotalSpace(e)
    {
        e = this.GetSubPackageDownLoadItemUpdater(e);
        if (!e) return BigInt(0);
        let o = BigInt(0);
        for (const a of e) o += a.ViewInfo.TotalProgress;
        return o
    }
    GetSubPackageHaveDownLoadSpace(e)
    {
        var o = this.GetSubPackageDownLoadItemUpdater(e);
        if (!o) return BigInt(0);
        let a = BigInt(0);
        if (5 === this.GetSubPackageDownLoadItemStateById(e))
            for (const r of o) a += r.ViewInfo.SavedSize;
        else
            for (const t of o) a += t.ViewInfo.SavedSize, Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "获取SubPackage对应包已下载大小", ["id", e], ["TotalSize", t.ViewInfo.TotalSize], ["SavedSize", t.ViewInfo.SavedSize], ["updater", t.Name]);
        return a
    }
    GetSubPackageCurrentHaveDownLoadSpace(e)
    {
        var o = this.GetSubPackageDownLoadItemUpdater(e);
        if (!o) return BigInt(0);
        let a = BigInt(0);
        if (5 === this.GetSubPackageDownLoadItemStateById(e))
            for (const r of o) a += r.ViewInfo.CurProgress;
        else
            for (const t of o) a += t.ViewInfo.CurProgress;
        return a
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
        let o = BigInt(0);
        for (const a of e) o += a.ViewInfo.DownloadSpeed;
        return o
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
        for (const a of this.FB0 ?? (this.FB0 = GuideDownLoadQuestAll_1.configGuideDownLoadQuestAll.GetConfigList() ?? []))
        {
            var o = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(a.QuestId);
            if (3 !== o && 2 !== o)
                for (const r of a.SubPackageList) 4 !== this.GetSubPackageDownLoadItemStateById(r) || e.includes(r) || e.push(r)
        }
        return [0 < e.length, e]
    }
    GetQuestsRefResource(e)
    {
        var o = new Set;
        a = new Set;
        r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        t = ModelManager_1.ModelManager.QuestResourceModel;
        for (const i of e)
        {
            for (const s of t.GetQuestRefPakNames(i, r)) o.add(s);
            var n = QuestRefMapBlockConfigByQuestId_1.configQuestRefMapBlockConfigByQuestId.GetConfig(i);
            if (n)
                for (const l of n.MapBlockId) a.add(l)
        }
        return {
            VideoPakNames: Array.from(o),
            MapBlockIds: Array.from(a)
        }
    }
    GetQuestsRefResourceSize(e)
    {
        var o,
        {
            VideoPakNames: e,
            MapBlockIds: a
        } = this.GetQuestsRefResource(e);
        let r = BigInt(0);
        0 < e.length && ([, e, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(e), r += e - o);
        var t = ModelManager_1.ModelManager.ResourceManagerModel.MapBlockIdToPackName;
        n = new Set;
        for (const c of a)
        {
            var i = t.get(c);
            i && n.add(i)
        }
        for (const d of n)
        {
            var [, s, l] = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetResourceDownloadStatus(d);
            r += l - s
        }
        return r
    }
    CheckAndDownLoadRecallResource(e)
    {
        var o, a;
        r = this.GetRecallResourceSize(e);
        return r <= BigInt(0) ? this.PrM(e) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "回顾资源完备但地块需重登，弹重启确认框", ["recallId", e]); this.OpenBlockNeedReLoginConfirm(), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "回顾资源完备", ["recallId", e]), !0) : (o = (Number(r) / GB_BYTES).toFixed(2), (a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(558)).FunctionMap.set(1, () =>
        {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), a.FunctionMap.set(2, () =>
        {
            this.DownLoadRecallResource(e)
        }); a.SetTextArgs(o), ControllerHolder_1.ControllerHolder.SubPackageController.ReportRecallDownLoadDialogLogEvent(e, r), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a), !1)
    }
    PrM(e)
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {
            e = RecallConfigByRecallId_1.configRecallConfigByRecallId.GetConfig(e);
            if (e)
            {
                for (const o of e.RecallQuests.values() ?? [])
                    for (const a of QuestReachableBlockByQuestId_1.configQuestReachableBlockByQuestId.GetConfig(o)?.ReachableBlockIds ?? [])
                        if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(a)) return !0;
                for (const r of e.BlockList)
                    if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(r)) return !0
            }
        }
        return !1
    }
    async DownLoadRecallResource(e)
    {
        var o = RecallConfigByRecallId_1.configRecallConfigByRecallId.GetConfig(e);
        if (o)
        {
            this.RecordRecallProtectedId(e);
            var a = o.RecallQuests.values() ?? [];
            r = [];
            t = new Set;
            n = ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit();
            for (const l of a)
                if (n)
                    for (const c of QuestReachableBlockByQuestId_1.configQuestReachableBlockByQuestId.GetConfig(l)?.ReachableBlockIds ?? [])
                    {
                        var i = this.XXm.get(c);
                        i && t.add(i)
                    }
            if (n)
                for (const d of o.BlockList)
                {
                    var s = this.XXm.get(d);
                    s && t.add(s)
                }
            r.push(...t);
            a = (await this.brM(e, !0, !1))["dynamicId"];
            a && !this.GetSubPackageDownLoadItemUpdater(a)[0]?.IsCompleteDownloaded() && r.push(a), 0 < r.length && (await ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("SubPackageDownLoad", 5, "找不到回顾配置", ["recallId", e])
    }
    DrM(e)
    {
        var o = new Set;
        for (const r of e.RecallQuests.values() ?? [])
        {
            var [, a] = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetQuestRefRes(r);
            for (const t of a) o.add(t)
        }
        return o
    }
    async brM(e, o, a)
    {
        var r = RecallConfigByRecallId_1.configRecallConfigByRecallId.GetConfig(e);
        if (!r) return {
            dynamicId: void 0,
            cleared: !1
        };
        var t = this.DrM(r);
        if (!VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() || t.size <= 0) return {
            dynamicId: void 0,
            cleared: !1
        };
        var n = (0, SubPackageDefine_1.getDynamicRecallId)(e);
        r = r.VideoDownLoadVersion;
        this.jFm.has(n) && (ControllerHolder_1.ControllerHolder.SubPackageController.CancelSubPackageDownLoading(n), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SubPackageDownLoad", 5, "清理重复调用产生的旧回顾视频动态条目", ["recallId", e], ["dynamicId", n]);
        const i = await ResUpdateFactory_1.ResourceDiffUpdaterFactory.CreateVideoUpdater(n.toString(), n, 6, [...t], !0);
        var s = i.IsCompleteDownloaded();
        return a && !o && !s && i.ViewInfo.SavedSize <= BigInt(0) ? (i.Stop(), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "回顾视频资源已被清理，跳过重建", ["recallId", e], ["dynamicId", n]),
        {
            dynamicId: void 0,
            cleared: !0
        }) : (i.AddOnDownloadFinish(e =>
        {
            this.OnDownloadFinish(e, i)
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, o ? "新建回顾视频动态下载条目" : "重建回顾视频动态下载条目", ["recallId", e], ["dynamicId", n], ["VideoDownLoadVersion", r], ["cgCount", t.size], ["isComplete", s]); this.jFm.set(n, [i]); this.E2y.has(r) || this.E2y.set(r, new Set); this.E2y.get(r).add(n); this.SetSubPackageDownLoadItemStateMap(n, s ? 5 : 4),
        {
            dynamicId: n,
            cleared: !1
        })
    }
    GetDynamicRecallItemsByVersion(e)
    {
        e = this.E2y.get(e);
        return e ? [...e] : []
    }
    HasDynamicRecallItem()
    {
        for (const e of this.E2y.values())
            if (0 < e.size) return !0;
        return !1
    }
    GetDynamicRecallTotalSize()
    {
        let e = BigInt(0);
        for (const o of this.E2y.values())
            for (const a of o) e += this.GetSubPackageSpace(a);
        return e
    }
    GetRecallResourceSize(e)
    {
        var o = RecallConfigByRecallId_1.configRecallConfigByRecallId.GetConfig(e);
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("SubPackageDownLoad", 5, "找不到回顾配置", ["recallId", e]), BigInt(0);
        var e = o.RecallQuests.values() ?? [];
        a = ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit();
        r = new Set;
        t = new Set;
        n = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        i = ModelManager_1.ModelManager.QuestResourceModel;
        for (const d of e)
        {
            for (const f of i.GetQuestRefPakNames(d, n)) r.add(f);
            if (a)
                for (const g of QuestReachableBlockByQuestId_1.configQuestReachableBlockByQuestId.GetConfig(d)?.ReachableBlockIds ?? [])
                {
                    var s = this.XXm.get(g);
                    s && t.add(s)
                }
        }
        if (a)
            for (const u of o.BlockList)
            {
                var l = this.XXm.get(u);
                l && t.add(l)
            }
        let c = BigInt(0);
        0 < r.size && ([, e, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames([...r]), c += e - o);
        for (const _ of t) c += this.GetSubPackageSpace(_) - this.GetSubPackageHaveDownLoadSpace(_);
        return c
    }
    RecordRecallProtectedId(e)
    {
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds) ?? new Set;
        o.has(e) || (o.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "记录受保护回顾资源recallId", ["recallId", e], ["protectedIds", [...o]]))
    }
    RemoveRecallProtectedId(e)
    {
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds);
        o && o.has(e) && (o.delete(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds, o), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SubPackageDownLoad", 5, "移除受保护回顾资源recallId", ["recallId", e], ["protectedIds", [...o]])
    }
    ArM(e)
    {
        for (const o of this.E2y.values()) o.delete(e);
        this.jFm.delete(e);
        this.VFm.delete(e)
    }
    SnapshotRecallIdsWithLocalVideoData()
    {
        var e = new Set;
        o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds);
        if (o && !(o.size <= 0))
            for (const r of o)
            {
                var a = this.GetSubPackageDownLoadItemUpdater((0, SubPackageDefine_1.getDynamicRecallId)(r))[0];
                a && (a.CalculateSizeInfo(), a.ViewInfo.SavedSize > BigInt(0)) && e.add(r)
            }
        return e
    }
    async RefreshRecallDynamicItemsByStorage(e)
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo())
        {
            var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds);
            if (o && !(o.size <= 0))
            {
                var a = [];
                r = [];
                t = [];
                for (const s of [...o])
                {
                    var n = e?.has(s) ?? !1,
                        {
                            dynamicId: n,
                            cleared: i
                        } = await this.brM(s, !1, n);
                    n ? (a.push(s); this.GetSubPackageDownLoadItemUpdater(n)[0]?.IsCompleteDownloaded() || t.push(n)) : i && (this.ArM((0, SubPackageDefine_1.getDynamicRecallId)(s)); this.RemoveRecallProtectedId(s), r.push(s))
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "按本地持久集合刷新回顾视频动态条目", ["rebuilt", a], ["removed", r], ["toDownLoad", t]), 0 < t.length && await ControllerHolder_1.ControllerHolder.SubPackageController.PushSubPackageDownLoading(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority)
            }
        }
    }
    GetRecallProtectedQuestIds()
    {
        var e = new Set;
        o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadRecallProtectedIds);
        if (o && !(o.size <= 0))
        {
            for (const n of o)
            {
                var a = RecallConfigByRecallId_1.configRecallConfigByRecallId.GetConfig(n);
                if (a)
                {
                    var r = a.RecallQuests;
                    for (const i of a.QuestIds ?? [])
                    {
                        var t = r.get(i);
                        t && e.add(t)
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SubPackageDownLoad", 5, "受保护回顾配置缺失", ["recallId", n])
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "受保护回顾资源关联任务", ["protectedIds", [...o]], ["protectedQuestIds", [...e]])
        }
        return e
    }
    NeedShowBattleViewButton()
    {
        return 0 !== this.DownLoadingSubPackageId || 0 !== this.PauseSubPackageId || !!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && this.CheckGuideQuestNeedDownLoad()[0]
    }
    DownLoadPercentage()
    {
        let e = BigInt(0);
        o = BigInt(0);
        return this.DownLoadingSubPackageId ? (e += this.GetSubPackageHaveDownLoadSpace(this.DownLoadingSubPackageId), o += this.GetSubPackageSpace(this.DownLoadingSubPackageId), [Number(e) / Number(o), 1]) : (this.PauseSubPackageId && (e += this.GetSubPackageHaveDownLoadSpace(this.PauseSubPackageId), o += this.GetSubPackageSpace(this.PauseSubPackageId)), [Number(e) / Number(o), 2])
    }
    OpenSubPackageDownLoadConfirm(e, n, i, s)
    {
        var o;
        s && 0 < s && this.CSf > TimeUtil_1.TimeUtil.GetServerTimeStamp() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "分包下载确认框CD时间未到") : (this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0), (o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399)).FunctionMap.set(1, () =>
        {
            this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0), ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), o.FunctionMap.set(2, () =>
        {
            this.CSf = TimeUtil_1.TimeUtil.GetServerTimeStamp() + (s ?? 0);
            var e;
            o = [];
            if (i)
                for (var [a, r] of this.VFm) 5 === r || (0, SubPackageDefine_1.isDynamicRecallId)(a) || (r = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(a)) && 2 === r.Type && o.push(a);
            else if (n)
                for (const t of n) t <= 0 || (e = this.GetBlockBelongToSubPackage(t), o.push(e));
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(o), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        }); o.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
    }
    GetBlockBelongToSubPackage(e)
    {
        for (var [o, a] of this.HFm)
            if (a.includes(e)) return o;
        return 0
    }
    GetBlockBelongToBlockGroup(e)
    {
        var o = this.XXm.get(e);
        if (o)
        {
            o = this.HFm.get(o);
            if (o) return o
        }
        return [e]
    }
    GetVideoBelongToSubPackage(e)
    {
        for (var [o, a] of this.$Fm)
            if (a.includes(e)) return o;
        return 0
    }
    CheckAdventureTeleportHaveSubPackage(e)
    {
        var o, a;
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || !e || !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) || (a = Vector_1.Vector.Create(e.BornPosition[0], e.BornPosition[1], e.BornPosition[2]), (o = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetMapBlockFromPosition(e.MapConfigId, a)) < 0) || ([e, a] = ControllerHolder_1.ControllerHolder.ResourceManagerController.IsBlockResourceDownloaded(e.MapConfigId, a), e ? !a || (this.OpenBlockNeedReLoginConfirm(), !1) : (this.OpenSubPackageDownLoadConfirm("SubPackageDownLoad_CommonLock_Confirm", [o]), !1))
    }
    CheckActivityTeleportHaveSubPackage(e)
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
        {
            e = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(e);
            if (e)
                for (const a of e.DownLoadSubPackageList)
                {
                    if (5 !== this.GetSubPackageDownLoadItemStateById(a)) return !1;
                    var o = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(a);
                    if (o)
                        for (const r of o.Area)
                            if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(r)) return this.OpenBlockNeedReLoginConfirm(), !1
                }
        }
        return !0
    }
    OpenSubPackageDownLoadConfirmBySubPackageIds(e, o)
    {
        var a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399);
        a.FunctionMap.set(1, () =>
        {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), a.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(o), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        });
        a.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a)
    }
    CheckOnlineHaveSubPackage()
    {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit())
            for (var [e, o] of this.VFm)
                if (!(0, SubPackageDefine_1.isDynamicRecallId)(e))
                    if (2 === ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(e).Type && 5 !== o) return this.OpenSubPackageDownLoadConfirm("SubPackageDownLoad_OnlineLock_Confirm", void 0, !0), !1;
        return !0
    }
    CheckGenderHaveSubPackage()
    {
        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return !0;
        this.UpdaterDownLoadSize();
        this.UpdaterFinishState();
        var e, o, a;
        r = [];
        for ([e, o] of this.VFm) 5 === o || (0, SubPackageDefine_1.isDynamicRecallId)(e) || (a = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(e)) && 4 === a.Type && r.push(e);
        var t = r.length < 1;
        return t || this.OpenSubPackageDownLoadConfirmByExpend("SubPackageDownLoad_GenderLock_Confirm", r), t
    }
    OpenSubPackageDownLoadConfirmByExpend(e, o)
    {
        var a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(399);
        a.FunctionMap.set(1, () =>
        {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), a.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(o), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload")
        });
        a.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a)
    }
    OpenSubPackageByQuest(e)
    {
        var [e, o] = ControllerHolder_1.ControllerHolder.ResourceManagerController.GetQuestRefRes(e);
        a = [];
        for (const n of e)
        {
            var r = this.GetBlockBelongToSubPackage(n);
            0 < r && !a.includes(r) && a.push(r)
        }
        for (const i of o)
        {
            var t = this.GetVideoBelongToSubPackage(i);
            0 < t && !a.includes(t) && a.push(t)
        }
        return ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(a), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_StartDownload"), !0
    }
    HaveNotEnoughSpace(e)
    {
        for (const o of this.GetSubPackageDownLoadItemUpdater(e) ?? [])
            if (o.CalculateSizeInfo(), o.ViewInfo?.NotEnoughSpace) return !0;
        return !1
    }
    UpdaterDownLoadSize()
    {
        for (var [, e] of this.jFm)
            for (const o of e) o.CalculateSizeInfo()
    }
    UpdaterFinishState()
    {
        for (var [o, a] of this.jFm)
        {
            let e = !0;
            for (const r of a)
                if (!r.IsCompleteDownloaded())
                {
                    e = !1;
                    break
                } e && this.SetSubPackageDownLoadItemStateMap(o, 5)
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
        const o = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetCoreBlockIds(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context);
        for (const a of PackSelectionTables_1.downLoadSubPackageTable.GetAll() ?? []) 2 !== a.Type || a.Area.some(e => o.has(e)) || e.push(a.Id);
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
        let o = BigInt(0);
        for (const a of e) o += this.GetSubPackageHaveDownLoadSpace(a);
        e = this.GetCanCleanVideoSpace();
        return o += e
    }
    CheckSubPackageDownLoadBySubPackageId(e)
    {
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || !e || 5 === this.GetSubPackageDownLoadItemStateById(e) || (this.OpenSubPackageDownLoadConfirmByExpend("SubPackageDownLoad_CommonLock_Confirm", [e]), !1)
    }
}
exports.SubPackageDownLoadModel = SubPackageDownLoadModel;
//# sourceMappingURL=SubPackageDownLoadModel.js.map
