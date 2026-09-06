"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VideoResourceModule = void 0;
const VideoResPackageInfo_1 = require("../../../DiffPatch/Data/VideoResPackageInfo");
VideoResUpdate_1 = require("../../../DiffPatch/Update/VideoResUpdate");
LauncherLog_1 = require("../../../Util/LauncherLog");
LauncherStorageLib_1 = require("../../../Util/LauncherStorageLib");
PackSelectionTables_1 = require("../Config/PackSelectionTables");
PackSelectionTypes_1 = require("../PackSelectionTypes");
BaseResourceModule_1 = require("./BaseResourceModule");
class VideoResourceModule extends BaseResourceModule_1.BaseResourceModule
{
    constructor()
    {
        super(...arguments);
        this.P2f = new Map;
        this.A2f = new Map;
        this.w2f = new Map;
        this.tZ = !1
    }
    AU()
    {
        if (!this.tZ)
        {
            for (const o of PackSelectionTables_1.questRefVideoConfigTable.GetAll())
            {
                var e = Number(o.PakName.split("_")[0]);
                o.PakName.endsWith("2") ? (this.w2f.has(o.QuestId) || this.w2f.set(o.QuestId, []); this.w2f.get(o.QuestId).push(e)) : 1 === o.GirlOrBoy ? (this.P2f.has(o.QuestId) || this.P2f.set(o.QuestId, []); this.P2f.get(o.QuestId).push(e)) : 0 === o.GirlOrBoy && (this.A2f.has(o.QuestId) || this.A2f.set(o.QuestId, []); this.A2f.get(o.QuestId).push(e))
            }
            this.tZ = !0
        }
    }
    async PrepareManifests()
    {
        this.AU();
        var e = VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo();
        return LauncherLog_1.LauncherLog.Info("Optional package 视频拆包: " + e), e && await VideoResUpdate_1.VideoResUpdate.AnalyzeVideoManifests(), !0
    }
    ClassifyPacks(e, o; t = !1)
    {
        if (LauncherStorageLib_1.LauncherStorageLib.DeleteGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList), !VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo()) return {
            minPacks: [],
            maxPacks: [],
            minSize: 0n,
            maxSize: 0n
        };
        var i = this.x9g(e.finishedQuests);
        s = this.Bgv(i, -1, o);
        a = s ? s.AnalyzeRequireFiles(!1, o)[2] : 0n;
        if (t) return s && LauncherLog_1.LauncherLog.Info(`Optional package 视频资源大小: Max: ${Number(a/PackSelectionTypes_1.MB_SIZE)} MB`),
        {
            minPacks: s ? [s] : [],
            maxPacks: s ? [s] : [],
            minSize: a,
            maxSize: a
        };
        let r, n;
        n = VideoResUpdate_1.VideoResUpdate.IsVideoClearGrayBoxHit() ? (r = this.GetCoreVideoIds(e), LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList, r), e.gender) : (r = i, -1);
        t = this.Bgv(r, n, o);
        e = t ? t.AnalyzeRequireFiles(!1, o)[2] : 0n;
        return (t || s) && LauncherLog_1.LauncherLog.Info(`Optional package 视频资源大小: Max: ${Number(a/PackSelectionTypes_1.MB_SIZE)} MB, Min: ${Number(e/PackSelectionTypes_1.MB_SIZE)} MB`),
        {
            minPacks: t ? [t] : [],
            maxPacks: s ? [s] : [],
            minSize: e,
            maxSize: a
        }
    }
    Xlv(e, o, t)
    {
        if (0 === e.size) return [];
        let i = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e], t);
        1 === o ? i = i.filter(e => !e.endsWith("_0")) : 0 === o && (i = i.filter(e => !e.endsWith("_1")));
        const s = VideoResUpdate_1.VideoResUpdate.GetVideoMap(t);
        return i.map(e => s.get(e)).filter(e => void 0 !== e)
    }
    Bgv(e, o, t)
    {
        e = this.Xlv(e, o, t);
        if (0 !== e.length) return new VideoResPackageInfo_1.VideoResPackageInfo(e)
    }
    GetCoreVideoIds(e)
    {
        var o = new Set;
        for (const s of e.activeQuestIds)
        {
            var t = this.G2f(s, e.gender);
            for (const a of t) o.add(a);
            0 < t.size && LauncherLog_1.LauncherLog.Info(`当前任务 ${s} 引用视频: ` + [...t])
        }
        var i = this.kgv(e.finishedQuests);
        0 < i.length && LauncherLog_1.LauncherLog.Info("依据关键任务完成度推荐视频任务列表: " + i);
        for (const r of i)
            if (!e.finishedQuests.has(r))
                for (const n of this.G2f(r, e.gender)) o.add(n);
        return LauncherLog_1.LauncherLog.Info("最终核心包视频列表: " + [...o]), o
    }
    kgv(o)
    {
        var e = [];
        for (const t of PackSelectionTables_1.recommendPackTable.GetAll())
            if (t.FinishQuest.every(e => o.has(e)) && t.UnfinishQuest.every(e => !o.has(e)))
                for (const i of t.VideoQuestId) e.push(i);
        return e
    }
    G2f(e, o)
    {
        var t = new Set;
        if (this.w2f.has(e))
            for (const i of this.w2f.get(e)) t.add(i);
        if ((1 === o || -1 === o) && this.P2f.has(e))
            for (const s of this.P2f.get(e)) t.add(s);
        if ((0 === o || -1 === o) && this.A2f.has(e))
            for (const a of this.A2f.get(e)) t.add(a);
        return t
    }
    Delete(e)
    {
        this.DegradeToMinPack();
        for (const t of e)
        {
            var o = VideoResUpdate_1.VideoResUpdate.VideoMap.get(t);
            o ? VideoResUpdate_1.VideoResUpdate.DeleteSingle(o) : LauncherLog_1.LauncherLog.Warn("Optional package 卸载视频时未找到资源包信息: " + t)
        }
    }
    GetLocalSize(e)
    {
        let o = 0n;
        for (const i of e)
        {
            var t = VideoResUpdate_1.VideoResUpdate.VideoMap.get(i);
            t ? ([, , , t] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(t), o += t) : LauncherLog_1.LauncherLog.Warn("Optional package 获取视频资源大小时未找到资源包信息: " + i)
        }
        return o
    }
    DeleteByVideoIds(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 按视频ID卸载, videoIds: " + [...e]);
        e = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e]);
        this.Delete(e)
    }
    GetLocalSizeByVideoIds(e)
    {
        var o = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e]);
        o = this.GetLocalSize(o);
        return LauncherLog_1.LauncherLog.Info(`Optional package 按视频ID获取本地大小, videoIds.count: ${e.size}, size: ${Number(o/PackSelectionTypes_1.MB_SIZE)} MB`), o
    }
    FilterVideoByFinishedQuest(e, o)
    {
        const t = this.x9g(o);
        return e.filter(e => t.has(e))
    }
    FilterVideoPacksByGender(e, o)
    {
        return 1 === o ? e.filter(e => !e.endsWith("_0")) : 0 === o ? e.filter(e => !e.endsWith("_1")) : e
    }
    GetUnusedVideos(e)
    {
        var o = e;
        t = new Set;
        for (const a of o)
        {
            if (this.w2f.has(a))
                for (const r of this.w2f.get(a)) t.add(r);
            if (this.P2f.has(a))
                for (const n of this.P2f.get(a)) t.add(n);
            if (this.A2f.has(a))
                for (const c of this.A2f.get(a)) t.add(c)
        }
        var i = this.x9g(e);
        s = new Set;
        for (const f of t) i.has(f) || s.add(f);
        return LauncherLog_1.LauncherLog.Info("不再需要的视频列表: " + [...s]), s
    }
    x9g(e = void 0)
    {
        var o, t, i, s, a, r;
        n = e ?? new Set;
        c = new Set;
        for ([o, t] of this.w2f)
            if (!n.has(o))
                for (const f of t) c.add(f);
        for ([i, s] of this.P2f)
            if (!n.has(i))
                for (const u of s) c.add(u);
        for ([a, r] of this.A2f)
            if (!n.has(a))
                for (const d of r) c.add(d);
        return LauncherLog_1.LauncherLog.Info("所有未完成任务引用视频列表: " + [...c]), c
    }
}
exports.VideoResourceModule = VideoResourceModule;
//# sourceMappingURL=VideoResourceModule.js.map
