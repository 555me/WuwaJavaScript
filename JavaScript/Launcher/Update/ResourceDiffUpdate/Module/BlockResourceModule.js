"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BlockResourceModule = void 0;
const ResPackageInfo_1 = require("../../../DiffPatch/Data/ResPackageInfo");
DiffUpdate_1 = require("../../../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../../../DiffPatch/Update/UpdateEvent");
UrlPrefixDownload_1 = require("../../../Download/UrlPrefixDownload");
RemoteConfig_1 = require("../../../RemoteConfig");
LauncherDeviceTierLib_1 = require("../../../Util/LauncherDeviceTierLib");
LauncherLog_1 = require("../../../Util/LauncherLog");
PackSelectionTables_1 = require("../Config/PackSelectionTables");
PackSelectionTypes_1 = require("../PackSelectionTypes");
ResourceDiffUpdater_1 = require("../Updater/ResourceDiffUpdater");
BaseResourceModule_1 = require("./BaseResourceModule");
class BlockResourceModule extends BaseResourceModule_1.BaseResourceModule
{
    async PrepareManifests()
    {
        var e = Array.from(ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values());
        return this.Pgv(e)
    }
    ClassifyPacks(e, a; o = !1)
    {
        var r, n;
        c = [];
        let t = 0n;
        for ([r, n] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo)
        {
            var [i, , , , , , s, , f] = n.AnalyzeRequireFiles(!1, a);
            let e = 0n;
            for (const d of i) e += d.Size;
            c.push(n), t += e, LauncherLog_1.LauncherLog.Info("Optional package.", ["地块资源包:", r], ["needSize:", Number(e / PackSelectionTypes_1.MB_SIZE) + " MB"], ["needSpace:", Number(s / PackSelectionTypes_1.MB_SIZE) + " MB"], ["space.count", f], ["requires.count", i.length])
        }
        if (o) return LauncherLog_1.LauncherLog.Info("Optional package 地图资源大小(forceMax)", ["maxSize", Number(t / PackSelectionTypes_1.MB_SIZE) + " MB"], ["maxPacks.count", c.length]),
        {
            minPacks: c,
            maxPacks: c,
            minSize: t,
            maxSize: t
        };
        var o = this.GetCoreBlockIds(e);
        l = new Set;
        for (const P of o)
        {
            var u = PackSelectionTables_1.mapBlockInfoTable.GetById(P);
            u ? l.add(u.PackName) : LauncherLog_1.LauncherLog.Warn("Optional package 地块ID不存在: " + P)
        }
        LauncherLog_1.LauncherLog.Info("Optional package 核心包PackName列表: " + [...l]);
        var _, L;
        p = [];
        let k = 0n;
        for ([_, L] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo)
        {
            var [g] = L.AnalyzeRequireFiles(!1, a);
            let e = 0n;
            for (const h of g) e += h.Size;
            l.has(_) ? (p.push(L), k += e) : L.ResourceVersionInfo.RecordVersion && (p.push(L), k += e, LauncherLog_1.LauncherLog.Info(`Optional package 已经下载过的地块资源包 ${_}, 会自动参与更新.`))
        }
        return LauncherLog_1.LauncherLog.Info("Optional package 地图资源大小", ["minSize", Number(k / PackSelectionTypes_1.MB_SIZE) + " MB"], ["maxSize", Number(t / PackSelectionTypes_1.MB_SIZE) + " MB"], ["minPacks.count", p.length], ["maxPacks.count", c.length]),
        {
            minPacks: p,
            maxPacks: c,
            minSize: k,
            maxSize: t
        }
    }
    async Pgv(e)
    {
        if (0 === e.length) return LauncherLog_1.LauncherLog.Info("No block package to analysis manifests."), !0;
        var a = new UrlPrefixDownload_1.UrlPrefixDownload;
        o = new ResourceDiffUpdater_1.ResourceUpdateViewAgent;
        r = new ResourceDiffUpdater_1.ResourceDiffUpdateUiEvent;
        o = (r.InitEvent(o), "OptionalResourceUpdater");
        n = new UpdateEvent_1.UpdateReportEvent(o);
        e = new DiffUpdate_1.DiffUpdate(e, a, r, n, !0, DiffUpdate_1.EUpdateType.IndependentLang);
        let c = !0;
        try
        {
            var t = await e.HasContentOnRemote();
            (c = await e.DownloadManifests(t)) || LauncherLog_1.LauncherLog.Info("DownloadManifests failed", ["Updater", o]), (c = await e.ResolveManifests()) || LauncherLog_1.LauncherLog.Info("ResolveManifests failed", ["Updater", o])
        }
        catch (e)
        {
            c = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis manifests exception.", e, ["Updater", o]) : LauncherLog_1.LauncherLog.Error("analysis manifests exception.", ["error", e])
        }
        return c
    }
    GetCoreBlockIds(e)
    {
        var a = new Set;
        for (const o of this.Agv(e)) a.add(o);
        for (const r of this.Ugv()) a.add(r);
        for (const n of this.Dgv(e)) a.add(n);
        return LauncherLog_1.LauncherLog.Info("最终核心包地块列表: " + [...a]), a
    }
    Agv(e)
    {
        var a = new Set;
        for (const i of e.positions)
        {
            var o = this.GetMapBlockFromPosition(i.instanceId, i.x, i.y);
            o = (0 <= o && (a.add(o), LauncherLog_1.LauncherLog.Info(`登陆位置 instanceId:${i.instanceId} ${i.x},${i.y} 依赖地块: ` + o)), PackSelectionTables_1.dungeonPackInfoTable.GetById(i.instanceId));
            if (o && 0 < o.ReachableBlockIds.length)
            {
                for (const s of o.ReachableBlockIds) a.add(s);
                LauncherLog_1.LauncherLog.Info(`登陆位置 instanceId:${i.instanceId} 副本可达地块: ` + o.ReachableBlockIds)
            }
        }
        for (const f of e.currentBlockIds) a.add(f), LauncherLog_1.LauncherLog.Info("登陆依赖地块: " + f);
        for (const l of e.activeQuestIds)
        {
            var r = PackSelectionTables_1.questRefMapBlockTable.GetById(l);
            if (void 0 !== r)
            {
                for (const u of r.MapBlockId) a.add(u);
                LauncherLog_1.LauncherLog.Info(`任务 ${l} 依赖地块: ` + r.MapBlockId)
            }
        }
        var n = new Set;
        e = PackSelectionTables_1.downLoadSubPackageTable.GetAll();
        c = new Map;
        for (const _ of e)
            for (const L of _.Area) c.set(L, _);
        for (const p of a)
        {
            var t = c.get(p);
            if (t)
            {
                for (const k of t.Area) n.add(k);
                LauncherLog_1.LauncherLog.Info(`地块 ${p} 属于地块组 ` + t.Area)
            }
            else n.add(p)
        }
        return LauncherLog_1.LauncherLog.Info("依据登陆数据进核心包地块: " + [...n]), n
    }
    Ugv()
    {
        var e = new Set;
        for (const a of PackSelectionTables_1.downLoadSubPackageTable.GetAll())
            if (a.BelongKey)
            {
                LauncherLog_1.LauncherLog.Info("下载条目配置强制进核心包地块: " + a.Area);
                for (const o of a.Area) e.add(o)
            } return e
    }
    Dgv(e)
    {
        var a = new Set;
        for (const r of this.xgv(e.finishedQuests))
        {
            var o = PackSelectionTables_1.downLoadSubPackageTable.GetById(r);
            if (o)
                for (const n of o.Area) a.add(n);
            else LauncherLog_1.LauncherLog.Warn("关键任务完成度配置中资源包ID不存在: " + r)
        }
        return 0 < a.size && LauncherLog_1.LauncherLog.Info("依据关键任务完成度进核心包地块: " + [...a]), a
    }
    xgv(a)
    {
        var e = [];
        for (const o of PackSelectionTables_1.recommendPackTable.GetAll())
            if (o.FinishQuest.every(e => a.has(e)) && o.UnfinishQuest.every(e => !a.has(e)))
                for (const r of o.Source) e.push(r);
        return e
    }
    GetMapBlockFromPosition(a, o, r)
    {
        var e;
        n = PackSelectionTables_1.mapBlockInfoTable.GetAll().filter(e => e.MapId === a);
        if (0 === n.length) return (e = PackSelectionTables_1.dungeonPackInfoTable.GetById(a)) && 1 === e.OwnerBlockIds.length ? (e = e.OwnerBlockIds[0], LauncherLog_1.LauncherLog.Info(`MapId ${a} 为副本，所在地块ID: ` + e), e) : (LauncherLog_1.LauncherLog.Warn("No map block info found for MapId: " + a), -1);
        let c = -1;
        for (const f of n)
        {
            var t = f.RegionBoxes;
            if (0 === t.length) c = f.BlockId;
            else
                for (let e = 0; e < t.length; e += 2)
                {
                    var i = t[e];
                    s = t[e + 1];
                    if (o >= i.X && o <= s.X && r >= i.Y && r <= s.Y) return f.BlockId
                }
        }
        return c
    }
    Delete(e; a = RemoteConfig_1.RemoteInfo.ActiveTier)
    {
        if (a === LauncherDeviceTierLib_1.ETier.None) LauncherLog_1.LauncherLog.Error("Optional package 删除地块资源时无法确定目标档位");
        else
        {
            this.DegradeToMinPack(a);
            for (const r of e)
            {
                var o = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(r);
                o ? (o.DeleteLocalFiles(), o.ClearRecord(), (o = o.GetTierPackageInfo(a)) && (o.DeleteLocalFiles(), o.ClearRecord())) : LauncherLog_1.LauncherLog.Warn("Optional package 卸载地块时未找到资源包信息: " + r)
            }
        }
    }
    GetLocalSize(e; a = RemoteConfig_1.RemoteInfo.ActiveTier)
    {
        if (a === LauncherDeviceTierLib_1.ETier.None) return LauncherLog_1.LauncherLog.Error("Optional package 获取地块资源大小时无法确定目标档位"), 0n;
        let o = 0n;
        for (const n of e)
        {
            var r = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(n);
            r ? ([, , , , , , , r] = r.AnalyzeRequireFiles(!1, a), o += r) : LauncherLog_1.LauncherLog.Warn("Optional package 获取地块资源大小时未找到资源包信息: " + n)
        }
        return o
    }
    GetBlockPackName(e)
    {
        var a = PackSelectionTables_1.mapBlockInfoTable.GetById(e);
        return a ? a.PackName : (LauncherLog_1.LauncherLog.Warn("Optional package 获取地块资源包时未找到地块信息: " + e), null)
    }
    IsAllBlockResourceDownloaded()
    {
        for (const a of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values())
        {
            if (!a.IsCompleteDownload()) return !1;
            var e = a.GetTierPackageInfo(RemoteConfig_1.RemoteInfo.ActiveTier);
            if (e && !e.IsCompleteDownload()) return !1
        }
        return !0
    }
}
exports.BlockResourceModule = BlockResourceModule;
//# sourceMappingURL=BlockResourceModule.js.map
