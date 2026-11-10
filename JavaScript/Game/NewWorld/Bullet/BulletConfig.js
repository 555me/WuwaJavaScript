"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletConfig = exports.BulletDataCacheInfo = exports.PreloadBulletConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
CombatLog_1 = require("../../Utils/CombatLog");
CharacterFightDataTables_1 = require("../Character/Common/Component/Skill/CharacterFightDataTables");
BulletSpecialActionRegistry_1 = require("./Action/BulletSpecialActionRegistry");
BulletDataMain_1 = require("./BulletConf/BulletDataMain");
class PreloadBulletConfig
{
    constructor()
    {
        this.Source = 0;
        this.ModelId = 0;
        this.EntityId = 0;
        this.DataTable = void 0;
        this.RowNames = void 0;
        this.CurIndex = 0
    }
}
exports.PreloadBulletConfig = PreloadBulletConfig;
class BulletDataCacheInfo
{
    constructor()
    {
        this.BulletDataMap = new Map;
        this.BulletDataSourceMap = new Map;
        this.EntityCount = 0
    }
}
exports.BulletDataCacheInfo = BulletDataCacheInfo;
class BulletConfig extends ConfigBase_1.ConfigBase
{
    constructor()
    {
        super(...arguments);
        this.q9o = [];
        this.G9o = void 0
    }
    static RemoveCacheBulletDataByEntityId(t)
    {
        BulletConfig.F0v.delete(t);
        var e;
        l = BulletConfig.N9o.get(t);
        l && (BulletConfig.N9o.delete(t), (e = BulletConfig.N0v.get(l)) ? (e.EntityCount--; 0 === e.EntityCount && BulletConfig.N0v.delete(l)) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "删除实体时，子弹缓存里没有对应的数据", ["entityId", t], ["modelId", l]))
    }
    static RemoveEntityExtraBulletCacheByTable(t, e)
    {
        if (e)
        {
            var l = BulletConfig.F0v.get(t);
            if (l)
            {
                var a = new Array;
                DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, a);
                for (const i of a) l.BulletDataSourceMap.get(i) === e && (l.BulletDataMap.delete(i), l.BulletDataSourceMap.delete(i));
                l.BulletDataMap.size <= 0 && BulletConfig.F0v.delete(t)
            }
        }
    }
    static ClearBulletDataCache()
    {
        BulletConfig.N0v.clear(), BulletConfig.F0v.clear(), BulletConfig.JV(BulletConfig.ugy), BulletConfig.JV(BulletConfig.cgy), BulletConfig.N9o.clear()
    }
    GetBulletData(t, e; l = !0)
    {
        BulletConfig.dgy.Start();
        try
        {
            var a = t.Id;
            i = t.GetComponent(45);
            if (!i) return BulletConfig.fyS(t, e, l);
            var o, r, n,
            {
                ModelId: u,
                FromCache: C
            } = BulletConfig.cIv(a, t);
            if (void 0 === u);
            else
            {
                BulletConfig.mgy.Start();
                let t = void 0;
                try
                {
                    t = i.FindBulletDataMain(e)
                }
                finally
                {
                    BulletConfig.mgy.Stop()
                }
                if (t) return GlobalData_1.GlobalData.IsPlayInEditor ? BulletConfig.c1v(t.Info, e, BulletConfig.ggy(t.SourceType) ? 0 : u) : (o = BulletConfig.fgy(t.SourceType, a, u), (r = BulletConfig.Cgy(o, e, t.SourceTable)) ? (1 !== t.SourceType || C || BulletConfig.pgy(o, a, u), r) : (n = BulletConfig.c1v(t.Info, e, BulletConfig.ggy(t.SourceType) ? 0 : u)) ? (o.BulletDataMap.set(e, n), o.BulletDataSourceMap.set(e, t.SourceTable), 1 !== t.SourceType || C || BulletConfig.pgy(o, a, u), n) : void 0)
            }
            BulletConfig.$0v(t, e, l, "子弹数据未找到!")
        }
        finally
        {
            BulletConfig.dgy.Stop()
        }
    }
    static fyS(t, e, l)
    {
        var a, i;
        o = (0, CharacterFightDataTables_1.findCommonBulletDataMain)(e);
        if (o) return GlobalData_1.GlobalData.IsPlayInEditor ? BulletConfig.c1v(o.Info, e, 0) : (a = BulletConfig.fgy(o.SourceType, 0, 0), BulletConfig.Cgy(a, e, o.SourceTable) || ((i = BulletConfig.c1v(o.Info, e, 0)) ? (a.BulletDataMap.set(e, i), a.BulletDataSourceMap.set(e, o.SourceTable), i) : void 0));
        BulletConfig.$0v(t, e, l, "子弹数据未找到!")
    }
    static $0v(t, e, l, a)
    {
        l && (l = t.CheckGetComponent(1).Owner, Log_1.Log.CheckError()) && Log_1.Log.Error("Bullet", 17, a, ["角色:", l?.GetName()], ["子弹名称:", e])
    }
    static fgy(t, e, l)
    {
        switch (t)
        {
            case 0:
                return BulletConfig.vgy(BulletConfig.F0v, e);
            case 1:
                return BulletConfig.vgy(BulletConfig.N0v, l);
            case 2:
                return BulletConfig.ugy;
            case 3:
                return BulletConfig.cgy;
            default:
                throw new Error("未知的子弹配置来源: " + t)
        }
    }
    static vgy(t, e)
    {
        let l = t.get(e);
        return l || (l = new BulletDataCacheInfo, t.set(e, l)), l
    }
    static JV(t)
    {
        t.BulletDataMap.clear(), t.BulletDataSourceMap.clear();
        t.EntityCount = 0
    }
    static ggy(t)
    {
        return 2 === t || 3 === t
    }
    static Cgy(t, e, l)
    {
        if (t.BulletDataSourceMap.get(e) === l) return t.BulletDataMap.get(e)
    }
    static pgy(t, e, l)
    {
        BulletConfig.N9o.set(e, l), t.EntityCount++
    }
    static c1v(t, e, l)
    {
        t = new BulletDataMain_1.BulletDataMain(t, e, BulletSpecialActionRegistry_1.BulletSpecialActionRegistry.GetOverrides(l, e));
        if (t.CheckValid()) return t;
        CombatLog_1.CombatLog.Error("Bullet", void 0, "子弹配置非法", ["", e])
    }
    GetBulletHitData(t, e)
    {
        if (!FNameUtil_1.FNameUtil.IsNothing(e)) return e = e.toString(), (t = t?.GetComponent(45)) ? t?.GetHitEffectInfo(e) : DataTableUtil_1.DataTableUtil.GetDataTableRow((0, CharacterFightDataTables_1.getCommonHitEffectDataTable)(), e)
    }
    static dIv(t, e)
    {
        e = e?.CheckGetComponent(0) ?? EntitySystem_1.EntitySystem.GetComponent(t, 0);
        return {
            CreatureDataComp: e,
            ModelId: e?.GetModelId()
        }
    }
    static cIv(t, e)
    {
        var l = BulletConfig.N9o.get(t);
        return void 0 !== l ?
        {
            ModelId: l,
            FromCache: !0
        } :
        {
            ModelId: BulletConfig.dIv(t, e).ModelId,
            FromCache: !1
        }
    }
    EnqueueSelfPreload(t, e)
    {
        var l, a, i;
        !GlobalData_1.GlobalData.IsPlayInEditor && e && (
        {
            CreatureDataComp: a,
            ModelId: l
        } = BulletConfig.dIv(t), a?.IsRole()) && void 0 !== l && !BulletConfig.N0v.has(l) && (BulletConfig.j9o.Start(); a = new Array, DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, a), a.length <= 0 || (i = new BulletDataCacheInfo, ModelManager_1.ModelManager.CharacterModel.IsValid(t) && (i.EntityCount = 1, BulletConfig.N9o.set(t, l)), BulletConfig.N0v.set(l, i), (i = new PreloadBulletConfig).Source = 0; i.ModelId = l; i.EntityId = t; i.DataTable = e; i.RowNames = a; i.CurIndex = 0; this.Y0v(i)), BulletConfig.j9o.Stop())
    }
    EnqueueExtraPreload(t, e)
    {
        var l, a, i;
        !GlobalData_1.GlobalData.IsPlayInEditor && e?.IsValid() && (
        {
            CreatureDataComp: a,
            ModelId: l
        } = BulletConfig.dIv(t), a?.IsRole()) && void 0 !== l && (BulletConfig.j9o.Start(); a = new Array, DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, a), a.length <= 0 || (BulletConfig.F0v.has(t) || (i = new BulletDataCacheInfo, BulletConfig.F0v.set(t, i)), (i = new PreloadBulletConfig).Source = 1; i.ModelId = l; i.EntityId = t; i.DataTable = e; i.RowNames = a; i.CurIndex = 0; this.Y0v(i)), BulletConfig.j9o.Stop())
    }
    CancelExtraPreload(e, l)
    {
        if (l)
        {
            var a = t => !!t && 1 === t.Source && t.EntityId === e && t.DataTable === l;
            for (let t = this.q9o.length - 1; 0 <= t; t--) a(this.q9o[t]) && this.q9o.splice(t, 1);
            a(this.G9o) && (this.G9o.CurIndex = this.G9o.RowNames.length)
        }
    }
    Y0v(t)
    {
        this.G9o ? this.q9o.push(t) : this.G9o = t
    }
    TickPreload()
    {
        if (this.G9o)
        {
            if (this.G9o.RowNames.length <= this.G9o.CurIndex)
            {
                if (0 === this.q9o.length) return void(this.G9o = void 0);
                if (this.G9o = this.q9o.pop(); this.G9o.RowNames.length <= this.G9o.CurIndex) return
            }
            BulletConfig.K9o.Start();
            this.mIv(this.G9o), BulletConfig.K9o.Stop()
        }
    }
    mIv(t)
    {
        var e;
        l = t.RowNames[t.CurIndex];
        a = this.gIv(t);
        a ? ((e = this.fIv(t, l)) ? (e = BulletConfig.c1v(e, l, t.ModelId)) && (e.Preload(), a.BulletDataMap.set(l, e), a.BulletDataSourceMap.set(l, t.DataTable)) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "子弹配置为空", ["rowName", l], ["source", t.Source], ["modelId", t.ModelId], ["index", t.CurIndex]), t.CurIndex++) : t.CurIndex = t.RowNames.length
    }
    gIv(t)
    {
        switch (t.Source)
        {
            case 0:
                return BulletConfig.N0v.get(t.ModelId);
            case 1:
                return BulletConfig.F0v.get(t.EntityId)
        }
    }
    fIv(t, e)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRow(t.DataTable, e)
    }
    ClearPreload()
    {
        this.G9o = void 0;
        this.q9o.length = 0
    }
    PreloadCommonWhitelist()
    {
        if (!GlobalData_1.GlobalData.IsPlayInEditor)
        {
            var t;
            e = (0, CharacterFightDataTables_1.getCommonBulletDataTable)();
            if (e)
            {
                BulletConfig.j9o.Start();
                for (const l of BulletConfig.CIv) BulletConfig.cgy.BulletDataMap.has(l) && BulletConfig.cgy.BulletDataSourceMap.get(l) === e || ((t = DataTableUtil_1.DataTableUtil.GetDataTableRow(e, l)) ? (t = BulletConfig.c1v(t, l, 0)) && (t.Preload(), BulletConfig.cgy.BulletDataMap.set(l, t), BulletConfig.cgy.BulletDataSourceMap.set(l, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "公共子弹白名单预热失败：全局公共子弹表中无对应行", ["rowName", l]));
                BulletConfig.j9o.Stop()
            }
        }
    }
}(exports.BulletConfig = BulletConfig).j9o = Stats_1.Stat.Create("BulletConfig.Preload");
BulletConfig.K9o = Stats_1.Stat.Create("BulletConfig.TickPreload");
BulletConfig.dgy = Stats_1.Stat.Create("BulletConfig.GetBulletData");
BulletConfig.mgy = Stats_1.Stat.Create("BulletConfig.ResolveBulletDataSource");
BulletConfig.N0v = new Map;
BulletConfig.F0v = new Map;
BulletConfig.ugy = new BulletDataCacheInfo;
BulletConfig.cgy = new BulletDataCacheInfo;
BulletConfig.N9o = new Map;
BulletConfig.CIv = ["100121", "100122"];
//# sourceMappingURL=BulletConfig.js.map
