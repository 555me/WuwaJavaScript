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
        return this.Ghv(e)
    }
    ClassifyPacks(e; a = !1)
    {
        var o, r;
        n = [];
        let t = 0n;
        for ([o, r] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo)
        {
            var [c, , , , , , s, , f] = r.AnalyzeRequireFiles();
            let e = 0n;
            for (const d of c) e += d.Size;
            n.push(r), t += e, LauncherLog_1.LauncherLog.Info("Optional package.", ["地块资源包:", o], ["needSize:", Number(e / PackSelectionTypes_1.MB_SIZE) + " MB"], ["needSpace:", Number(s / PackSelectionTypes_1.MB_SIZE) + " MB"], ["space.count", f], ["requires.count", c.length])
        }
        if (a) return {
            minPacks: n,
            maxPacks: n,
            minSize: t,
            maxSize: t
        };
        var a = this.GetCoreBlockIds(e);
        i = new Set;
        for (const g of a)
        {
            var l = PackSelectionTables_1.mapBlockInfoTable.GetById(g);
            l ? i.add(l.PackName) : LauncherLog_1.LauncherLog.Warn("Optional package 地块ID不存在: " + g)
        }
        LauncherLog_1.LauncherLog.Info("Optional package 核心包PackName列表: " + [...i]);
        var u, _;
        p = [];
        let L = 0n;
        for ([u, _] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo)
        {
            var [k] = _.AnalyzeRequireFiles();
            let e = 0n;
            for (const P of k) e += P.Size;
            i.has(u) ? (p.push(_), L += e) : _.ResourceVersionInfo.RecordVersion && (p.push(_), L += e, LauncherLog_1.LauncherLog.Info(`Optional package 已经下载过的地块资源包 ${u}, 会自动参与更新.`))
        }
        return {
            minPacks: p,
            maxPacks: n,
            minSize: L,
            maxSize: t
        }
    }
    async Ghv(e)
    {
        if (0 === e.length) return LauncherLog_1.LauncherLog.Info("No block package to analysis manifests."), !0;
        var a = new UrlPrefixDownload_1.UrlPrefixDownload;
        o = new ResourceDiffUpdater_1.ResourceUpdateViewAgent;
        r = new ResourceDiffUpdater_1.ResourceDiffUpdateUiEvent;
        o = (r.InitEvent(o), "OptionalResourceUpdater");
        n = new UpdateEvent_1.UpdateReportEvent(o);
        e = new DiffUpdate_1.DiffUpdate(e, a, r, n, !0, DiffUpdate_1.EUpdateType.IndependentLang);
        let t = !0;
        try
        {
            var c = await e.HasContentOnRemote();
            (t = await e.DownloadManifests(c)) || LauncherLog_1.LauncherLog.Info("DownloadManifests failed", ["Updater", o]), (t = await e.ResolveManifests()) || LauncherLog_1.LauncherLog.Info("ResolveManifests failed", ["Updater", o])
        }
        catch (e)
        {
            t = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis manifests exception.", e, ["Updater", o]) : LauncherLog_1.LauncherLog.Error("analysis manifests exception.", ["error", e])
        }
        return t
    }
    GetCoreBlockIds(e)
    {
        var a = new Set;
        for (const o of this.qhv(e)) a.add(o);
        for (const r of this.Ohv()) a.add(r);
        for (const n of this.Fhv(e)) a.add(n);
        return LauncherLog_1.LauncherLog.Info("最终核心包地块列表: " + [...a]), a
    }
    qhv(e)
    {
        var a = new Set;
        for (const s of e.positions)
        {
            var o = this.GetMapBlockFromPosition(s.instanceId, s.x, s.y);
            o = (0 <= o && (a.add(o), LauncherLog_1.LauncherLog.Info(`登陆位置 instanceId:${s.instanceId} ${s.x},${s.y} 依赖地块: ` + o)), PackSelectionTables_1.dungeonPackInfoTable.GetById(s.instanceId));
            if (o && 0 < o.ReachableBlockIds.length)
            {
                for (const f of o.ReachableBlockIds) a.add(f);
                LauncherLog_1.LauncherLog.Info(`登陆位置 instanceId:${s.instanceId} 副本可达地块: ` + o.ReachableBlockIds)
            }
        }
        for (const i of e.currentBlockIds) a.add(i), LauncherLog_1.LauncherLog.Info("登陆依赖地块: " + i);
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
        t = new Map;
        for (const _ of e)
            for (const p of _.Area) t.set(p, _);
        for (const L of a)
        {
            var c = t.get(L);
            if (c)
            {
                for (const k of c.Area) n.add(k);
                LauncherLog_1.LauncherLog.Info(`地块 ${L} 属于地块组 ` + c.Area)
            }
            else n.add(L)
        }
        return LauncherLog_1.LauncherLog.Info("依据登陆数据进核心包地块: " + [...n]), n
    }
    Ohv()
    {
        var e = new Set;
        for (const a of PackSelectionTables_1.downLoadSubPackageTable.GetAll())
            if (a.BelongKey)
            {
                LauncherLog_1.LauncherLog.Info("下载条目配置强制进核心包地块: " + a.Area);
                for (const o of a.Area) e.add(o)
            } return e
    }
    Fhv(e)
    {
        var a = new Set;
        for (const r of this.Nhv(e.finishedQuests))
        {
            var o = PackSelectionTables_1.downLoadSubPackageTable.GetById(r);
            if (o)
                for (const n of o.Area) a.add(n);
            else LauncherLog_1.LauncherLog.Warn("关键任务完成度配置中资源包ID不存在: " + r)
        }
        return 0 < a.size && LauncherLog_1.LauncherLog.Info("依据关键任务完成度进核心包地块: " + [...a]), a
    }
    Nhv(a)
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
        let t = -1;
        for (const i of n)
        {
            var c = i.RegionBoxes;
            if (0 === c.length) t = i.BlockId;
            else
                for (let e = 0; e < c.length; e += 2)
                {
                    var s = c[e];
                    f = c[e + 1];
                    if (o >= s.X && o <= f.X && r >= s.Y && r <= f.Y) return i.BlockId
                }
        }
        return t
    }
    Delete(e)
    {
        this.DegradeToMinPack();
        for (const o of e)
        {
            var a = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(o);
            a ? (a.DeleteLocalFiles(), a.ClearRecord()) : LauncherLog_1.LauncherLog.Warn("Optional package 卸载地块时未找到资源包信息: " + o)
        }
    }
    GetLocalSize(e)
    {
        let a = 0n;
        for (const r of e)
        {
            var o = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(r);
            o ? ([, , , , , , , o] = o.AnalyzeRequireFiles(), a += o) : LauncherLog_1.LauncherLog.Warn("Optional package 获取地块资源大小时未找到资源包信息: " + r)
        }
        return a
    }
    GetBlockPackName(e)
    {
        var a = PackSelectionTables_1.mapBlockInfoTable.GetById(e);
        return a ? a.PackName : (LauncherLog_1.LauncherLog.Warn("Optional package 获取地块资源包时未找到地块信息: " + e), null)
    }
    IsAllBlockResourceDownloaded()
    {
        for (const o of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values())
        {
            if (!o.IsCompleteUpdate()) return !1;
            var [e, a] = o.CalculateSavedSizeAndTotalSize();
            if (e < a) return !1
        }
        return !0
    }
}
exports.BlockResourceModule = BlockResourceModule;
//# sourceMappingURL=BlockResourceModule.js.map
