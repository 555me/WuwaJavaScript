"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapMarkContainer = void 0;
const Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GeneralLogicTreeUtil_1 = require("../../../../GeneralLogicTree/GeneralLogicTreeUtil");
TrackController_1 = require("../../../../Track/TrackController");
MapUtil_1 = require("../../../MapUtil");
MarkDefine_1 = require("../../../Mark/MarkDefine");
MapLogger_1 = require("../../../Misc/MapLogger");
MapMarkPreemptiveFrameQueue_1 = require("./MapFrameTaskQueue/MapMarkPreemptiveFrameQueue");
class MapMarkContainer
{
    constructor()
    {
        this.vlh = new MapMarkPreemptiveFrameQueue_1.MapMarkPreemptiveFrameQueue(50);
        this.rUi = new Map;
        this.Mlh = new Map;
        this.nUi = new Map;
        this.hUi = new Map;
        this.sUi = new Set;
        this.aUi = new Set;
        this.qDl = new Set
    }
    RAy(e, t)
    {
        return this.hUi.get(e)?.has(t) ?? !1
    }
    wAy(e)
    {
        let t = this.hUi.get(e.MarkType);
        t || (t = new Map; this.hUi.set(e.MarkType, t)), t.set(e.MarkId, e)
    }
    LAy(e, t)
    {
        this.hUi.get(e)?.delete(t)
    }
    Tick()
    {
        this.vlh.Process()
    }
    ClearMarkItems(e, t)
    {
        if (e)
        {
            var r = this.rUi.get(e);
            if (r)
            {
                for (var [, a] of r) this.LAy(a.MarkType, a.MarkId), a.Destroy(t);
                this.LUi(a);
                r.clear()
            }
            r = this.Mlh.get(e);
            if (r)
            {
                for (var [, i] of r) i.Destroy(t);
                r.clear()
            }
            this.vlh.CancelMapTaskByType(e)
        }
        else this.nIl(this.rUi, t);
        this.nIl(this.Mlh, t);
        this.sUi.clear();
        this.rUi.clear();
        this.Mlh.clear();
        this.nUi.clear();
        this.vlh.Dispose()
    }
    AddMarkItem(t, r)
    {
        var e;
        if (r)
            if (r.IsTracked && 12 !== r.MarkType && (e = {
                    MarkType: r.MarkType,
                    MarkId: r.MarkId,
                    Track: !0
                }, ModelManager_1.ModelManager.MapModel.IsEqualToCurTrack(e) || ModelManager_1.ModelManager.MapModel.SetCurTrackMark(e); this.sUi.add(r)), r.IsInConsistentDistrict()) MapLogger_1.MapLogger.Debug(64, "标记系统->MapMarkContainer.AddMarkItem, 被添加到跨地图列表，将不会显示在地图上", ["markType", t], ["markId", r.MarkId], ["MapType", r.MapType], ["InstanceDungeonId", r.InstanceDungeonId], ["MapId", r.MapId]);
        this.Slh(t, r);
        else
        {
            let e = this.GetMarkItemsByType(t, !1);
            e || (e = new Map; this.rUi.set(t, e)), e.has(r.MarkId) ? ModelManager_1.ModelManager.WorldMapModel.EnableDebug && MapLogger_1.MapLogger.ErrorOnce(r.MarkId, 64, "重复添加标记_MarkMgr", ["MarkId", r.MarkId]) : (e.set(r.MarkId, r); this.TUi(r), MapLogger_1.MapLogger.Debug(64, "标记系统->MapMarkContainer.AddMarkItem", ["markType", t], ["markId", r.MarkId], ["MapType", r.MapType]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddMapMark, r))
        }
    }
    Slh(t, r)
    {
        if (r)
        {
            let e = this.GetDifferMapMarkItemsByType(t);
            e || (e = new Map; this.Mlh.set(t, e)), e.set(r.MarkId, r)
        }
    }
    RemoveMarkItem(e, t)
    {
        this.vlh.CancelMapTask(e, t);
        var r = this.GetMarkItemsByType(e);
        if (r && 0 !== r.size)
        {
            var a = r.get(t);
            if (r.delete(t); this.LAy(e, t), a) return this.LUi(a), MapLogger_1.MapLogger.Debug(64, "标记系统->MapMarkContainer.RemoveMarkItem", ["markType", e], ["markId", t]), a
        }
    }
    nIl(e, t)
    {
        for (var [, r] of e)
            for (var [, a] of r) this.LAy(a.MarkType, a.MarkId), a.Destroy(t)
    }
    TUi(e)
    {
        var t;
        r = e.WorldPosition;
        r && (r = MapUtil_1.MapUtil.ConvertWorldPositionToIndex(r), (t = this.nUi.get(r)) ? this.DO_(t, e) : (t = (new Set).add(e); this.nUi.set(r, t)); e.GridId = r)
    }
    DO_(e, t)
    {
        e.has(t) ? MapLogger_1.MapLogger.ErrorOnce(t.MarkId, 64, "重复添加标记到格子集合中_MarkMarkContainer", ["MarkId", t.MarkId]) : e.add(t)
    }
    LUi(e)
    {
        var t = e.GridId;
        t = this.nUi.get(t);
        t && t.delete(e)
    }
    ExistMarkItem(e, t)
    {
        return void 0 !== this.GetMarkItemPurely(e, t)
    }
    ExistMarkItemTask(e, t)
    {
        return this.vlh.HasTask(e, t)
    }
    GetMarkItem(e, t)
    {
        return this.vlh.ForceExecuteTask(e, t);
        this.GetMarkItemPurely(e, t)
    }
    GetMarkItemPurely(e, t)
    {
        if (0 === e)
        {
            const a = this.GetMarkItemById(t);
            return a
        }
        var r = this.GetMarkItemsByType(e);
        if (r)
        {
            const a = r.get(t);
            return a || this.GetDifferMapMarkItem(e, t)
        }
    }
    GetMarkItemById(a; e = !1)
    {
        var t = e =>
        {
            let t = void 0;
            for (var [, r] of e)
                if (t = r.get(a)) break;
            return t
        };
        let r = t(this.GetAllMarkItems());
        return void 0 === r && e && (e = this.GetAllDiffMapMarkItems(); r = t(e)), r
    }
    GetDifferMapMarkItem(e, t)
    {
        e = this.GetDifferMapMarkItemsByType(e);
        if (e) return e.get(t) || void 0
    }
    GetMarkItemsByType(e; t = !0)
    {
        var r = this.rUi.get(e);
        return (!r || r.size <= 0) && t ? this.GetDifferMapMarkItemsByType(e) : r
    }
    GetDifferMapMarkItemsByType(e)
    {
        return this.Mlh.get(e)
    }
    GetAllMarkItems()
    {
        return this.rUi
    }
    GetAllDiffMapMarkItems()
    {
        return this.Mlh
    }
    GetMarkItemsByClickPosition(e; t = 1)
    {
        var e = MapUtil_1.MapUtil.UiPosition2WorldPosition(e);
        e = MapUtil_1.MapUtil.ConvertWorldPositionToIndex(e);
        r = [];
        for (const i of MapUtil_1.MapUtil.GetAroundIndexByCellRadius(e, t))
        {
            var a = this.nUi.get(i);
            a && r.push(...a)
        }
        return r
    }
    UpdateNearbyMarkItem(e, t, r)
    {
        this.vlh.Flush();
        var a;
        e = MapUtil_1.MapUtil.ConvertWorldPositionToIndex(e);
        i = MapUtil_1.MapUtil.GetUpdateAroundIndex(e);
        for (const h of i)
        {
            var s = this.nUi.get(h);
            if (s)
                for (const k of s) this.RAy(k.MarkType, k.MarkId) || this.wAy(k)
        }
        this.GDl();
        this.vOy();
        for ([, a] of this.hUi)
            for (var [, o] of a)
            {
                t(o);
                var n = o.GridId;
                this.qDl.has(o.MarkId) || o.IsCanShowView && i.has(n) || (this.aUi.add(o), a.delete(o.MarkId))
            }
        for (const f of this.sUi) t(f);
        if (0 !== this.aUi.size)
        {
            for (const _ of this.aUi) _.IsDestroy || r(_);
            this.aUi.clear()
        }
        for (const p of i)
        {
            var M = this.nUi.get(p);
            if (M)
                for (const v of M) t(v)
        }
    }
    GDl()
    {
        this.qDl.clear();
        for (const r of MarkDefine_1.permanentUpdateTypeSet)
        {
            var e = this.GetMarkItemsByType(r);
            if (e)
                for (var [, t] of e) this.wAy(t);
            this.qDl.add(t.MarkId)
        }
    }
    vOy()
    {
        for (const r of [52, 53])
        {
            var e = this.GetMarkItemsByType(r);
            if (e)
                for (var [, t] of e) t.IsTracked && (this.wAy(t); this.qDl.add(t.MarkId))
        }
    }
    FindNearbyMarkItems(r, e, a)
    {
        this.vlh.Flush();
        var t = MapUtil_1.MapUtil.GetQueryNearestIndexSet(r.WorldPosition, e);
        const i = [];
        s = e * e;
        for (const o of t) this.nUi.get(o)?.forEach(e =>
        {
            var t;
            (a?.(e) ?? !0) && (t = 9 !== r.MarkType && 22 !== r.MarkType || !MathUtils_1.MathUtils.IsNearlyZero(r.WorldPosition.Z) ? Vector_1.Vector.DistSquared(e.WorldPosition, r.WorldPosition) : Vector2D_1.Vector2D.DistSquared(Vector2D_1.Vector2D.Create(e.WorldPosition.X, e.WorldPosition.Y), Vector2D_1.Vector2D.Create(r.WorldPosition.X, r.WorldPosition.Y))) <= s && i.push([e, t])
        });
        return 0 < i.length && i.sort((e, t) => e[1] - t[1]), i
    }
    FindNearbyMarkItemsByPosition(r, e, a)
    {
        this.vlh.Flush();
        var t = MapUtil_1.MapUtil.GetQueryNearestIndexSet(r, e);
        const i = [];
        s = e * e;
        for (const o of t) this.nUi.get(o)?.forEach(e =>
        {
            var t;
            (a?.(e) ?? !0) && (t = Vector_1.Vector.DistSquared(e.WorldPosition, r)) <= s && i.push([e, t])
        });
        return 0 < i.length && i.sort((e, t) => e[1] - t[1]), i
    }
    RemoveDynamicMark(e, t)
    {
        var r = this.GetMarkItem(e, t);
        r && (this.TrackMapMark(e, r.MarkId, !1); this.LAy(e, t), void 0 !== (r = this.RemoveMarkItem(e, t))) && r.Destroy()
    }
    TrackMapMark(t, r, a; i = !1)
    {
        var s = ModelManager_1.ModelManager.TrackModel.GetTrackData(1, r);
        o = this.GetMarkItem(t, r);
        if (o || s)
        {
            let e = 0;
            s && (e = s.TrackSource; s.IconPath = o?.IconPath ?? s.IconPath), o && (e = o.TrackSource);
            s = ModelManager_1.ModelManager.TrackModel.IsTracking(e, r);
            if (i || s !== a)
                if (a)
                {
                    if (o)
                    {
                        let e = o.MarkItemEntity.GetComponent(15)?.Config;
                        40 === o.MarkType && (i = o; e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(i.ConfigId)), TrackController_1.TrackController.StartTrack(
                        {
                            TrackSource: o.TrackSource,
                            Id: r,
                            MarkType: t,
                            IconPath: o.IconPath,
                            TrackTarget: o.TrackTarget,
                            TrackInstanceId: o.RelativeInstanceDungeonId,
                            TrackHudEnable: 1 === e?.TrackHudEnable,
                            TrackAutoCancelDistance: e?.TrackAutoCancelDistance
                        });
                        this.sUi.add(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemTrackStateChange, o)
                    }
                }
            else TrackController_1.TrackController.EndTrack(e, r), o && (this.aUi.add(o); this.sUi.delete(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemTrackStateChange, o));
            else o && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemTrackStateChange, o)
        }
    }
    TrackMark(e)
    {
        e = this.GetMarkItem(e.MarkType ?? 0, e.Id);
        e && !e.IsTracked && e.LogicUpdate(GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation()), ((e && e.View) ?? e?.IsTracked) && this.sUi.add(e)
    }
    UnTrackMark(e)
    {
        e = this.GetMarkItem(e.MarkType ?? 0, e.Id);
        e && (this.sUi.delete(e); this.aUi.add(e))
    }
    ClearTrackMark()
    {
        for (const e of this.sUi) e && e.View && this.aUi.add(e);
        this.sUi.clear()
    }
    GetTrackMenuMarkList()
    {
        const t = [];
        return this.GetMarkItemsByType(11, !1)?.forEach(e =>
        {
            t.push(e)
        });
        this.GetMarkItemsByType(12, !1)?.forEach(e =>
        {
            e.IsTracked && t.push(e)
        });
        this.sUi.forEach(e =>
        {
            e.IsTracked && !e.IsInConsistentDistrict() && t.push(e)
        }), t
    }
    GetNavigateMarkList()
    {
        const r = [];
        a = ModelManager_1.ModelManager.WorldMapModel.CurrentWorldMapConfigId;
        this.GetMarkItemsByType(11, !1)?.forEach(e =>
        {
            var t = ModelManager_1.ModelManager.MapModel.GetDungeonLocateWorldMapId(e.InstanceDungeonOrMapConfigId);
            a === t && r.push(e)
        });
        this.GetDifferMapMarkItemsByType(11)?.forEach(e =>
        {
            var t = ModelManager_1.ModelManager.MapModel.GetDungeonLocateWorldMapId(e.InstanceDungeonOrMapConfigId);
            ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(t ?? e.MapId) && r.push(e)
        });
        var e = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest();
        t = e?.GetCurrentActiveChildQuestNode()?.NodeId ?? 0;
        e = e?.GetDefaultMark(t) ?? 0;
        t = this.GetMarkItem(12, e);
        return t && t.IsBtTypeQuest() && r.push(t), r
    }
    RemoveNeedUpdateMark(e, t)
    {
        this.LAy(e, t)
    }
    AddCreateMarkTask(e, t, r, a)
    {
        this.vlh.AddTask(
        {
            Priority: e ? 0 : 1,
            MarkType: t,
            MarkId: r,
            Execute: a
        })
    }
}
exports.MapMarkContainer = MapMarkContainer;
//# sourceMappingURL=MapMarkContainer.js.map
