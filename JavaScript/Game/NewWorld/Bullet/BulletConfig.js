"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletConfig = exports.BulletDataCacheInfo = exports.PreloadBulletConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
CombatLog_1 = require("../../Utils/CombatLog");
BulletDataMain_1 = require("./BulletConf/BulletDataMain");
class PreloadBulletConfig
{
    constructor()
    {
        this.ModelId = 0;
        this.DataTable = void 0;
        this.RowNames = void 0;
        this.CurIndex = 0
    }
}
exports.PreloadBulletConfig = PreloadBulletConfig;
const preloadCommonBulletRowNames = ["100121", "100122"];
class BulletDataCacheInfo
{
    constructor()
    {
        this.BulletDataMap = new Map;
        this.DataTable = void 0;
        this.DataTableExtraList = void 0;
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
        var e;
        l = BulletConfig.N9o.get(t);
        l && (BulletConfig.N9o.delete(t), (e = BulletConfig.O9o.get(l)) ? (e.EntityCount--; 0 === e.EntityCount && BulletConfig.O9o.delete(l)) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "删除实体时，子弹缓存里没有对应的数据", ["entityId", t], ["modelId", l]))
    }
    static ClearBulletDataCache()
    {
        BulletConfig.O9o.clear();
        BulletConfig.Jlv = void 0, BulletConfig.N9o.clear()
    }
    GetBulletData(t, e; l = !0)
    {
        var a = t.GetComponent(44);
        o = t.Id;
        let i = BulletConfig.N9o.get(o);
        n = !0;
        r = (i || (i = t.CheckGetComponent(0).GetModelId(); n = !1), BulletConfig.O9o.get(i));
        if (r)
        {
            var u = r.BulletDataMap.get(e);
            if (u) return n || (BulletConfig.N9o.set(o, i), r.EntityCount++), u
        }
        let f = this.F9o(e);
        if (f) return f;
        let C = void 0;
        s = void 0;
        B = (r ? (C = r.DataTable; s = r.DataTableExtraList) : (u = a?.GetFightDataTableSnapshot(1); C = u?.SelfTable, u?.ExtraTables && 0 < u.ExtraTables.length && (s = [...u.ExtraTables])), void 0);
        if (s)
            for (const g of s)
                if (B = DataTableUtil_1.DataTableUtil.GetDataTableRow(g, e)) break;
        if (B = B || DataTableUtil_1.DataTableUtil.GetDataTableRow(C, e))
        {
            const f = new BulletDataMain_1.BulletDataMain(B, e, BulletConfig.oag(i, e));
            return f.CheckValid() ? (GlobalData_1.GlobalData.IsPlayInEditor || (r || ((r = new BulletDataCacheInfo).DataTable = C; r.DataTableExtraList = s; r.EntityCount = 0, BulletConfig.O9o.set(i, r)), r.BulletDataMap.set(e, f), n) || (BulletConfig.N9o.set(o, i), r.EntityCount++), f) : void CombatLog_1.CombatLog.Error("Bullet", void 0, "子弹配置非法", ["", e])
        }
        if (f = this.V9o(e, i)) return f;
        l && (a = t.CheckGetComponent(1).Owner, Log_1.Log.CheckError()) && Log_1.Log.Error("Bullet", 17, "子弹数据未找到!", ["角色:", a?.GetName()], ["子弹名称:", e])
    }
    static oag(t, e)
    {
        return t === BulletConfig.nag && BulletConfig.sag.has(e)
    }
    F9o(t)
    {
        var e = BulletConfig.Jlv;
        if (e)
        {
            e = e.BulletDataMap.get(t);
            if (e) return e
        }
    }
    V9o(t, e)
    {
        var l;
        a = BulletConfig.Jlv;
        return a && (l = DataTableUtil_1.DataTableUtil.GetDataTableRow(a.DataTable, t)) ? (l = new BulletDataMain_1.BulletDataMain(l, t, BulletConfig.oag(e, t))).CheckValid() ? (GlobalData_1.GlobalData.IsPlayInEditor || a.BulletDataMap.set(t, l), l) : void CombatLog_1.CombatLog.Error("Bullet", void 0, "子弹配置非法", ["", t]) : void 0
    }
    GetBulletHitData(e, l)
    {
        if (!FNameUtil_1.FNameUtil.IsNothing(l))
        {
            e = e.GetComponent(44);
            l = l.toString();
            let t = void 0;
            return t = (t = e ? e.GetHitEffectInfo(l) : t) || DataTableUtil_1.DataTableUtil.GetDataTableRow(ConfigManager_1.ConfigManager.WorldConfig.GetCommonHitEffectData(), l)
        }
    }
    PreloadCommonBulletData()
    {
        this.H9o(), BulletConfig.j9o.Start();
        var t = BulletConfig.Jlv;
        if (t)
            for (const l of preloadCommonBulletRowNames)
            {
                var e = DataTableUtil_1.DataTableUtil.GetDataTableRow(t.DataTable, l);
                e && (e = new BulletDataMain_1.BulletDataMain(e, l, !1)).CheckValid() && t.BulletDataMap.set(l, e)
            }
        return BulletConfig.j9o.Stop(), !0
    }
    H9o()
    {
        var t, e;
        BulletConfig.Jlv || (t = ConfigManager_1.ConfigManager.WorldConfig.GetCommonBulletData()) && ((e = new BulletDataCacheInfo).DataTable = t; BulletConfig.Jlv = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Bullet", 17, "预加载通用子弹DT")
    }
    PreloadBulletData(t)
    {
        var e, l;
        t?.GetComponent(0)?.IsRole() && (BulletConfig.j9o.Start(); l = t.CheckGetComponent(44); e = t.CheckGetComponent(0).GetModelId(); l = l.GetFightDataTableSnapshot(1); this.W9o(l.SelfTable, l.ExtraTables ? [...l.ExtraTables] : void 0, e, t.Id), BulletConfig.j9o.Stop())
    }
    W9o(e, l, a, o; i = void 0)
    {
        if (!GlobalData_1.GlobalData.IsPlayInEditor && e && void 0 !== a && !BulletConfig.O9o.has(a))
        {
            let t = i;
            if (!t)
            {
                t = [];
                i = new Array;
                DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, i);
                for (const r of i) t.push(r)
            }
            var n = new BulletDataCacheInfo;
            if (n.DataTable = e, l)
            {
                n.DataTableExtraList = [];
                for (const u of l) n.DataTableExtraList.push(u)
            }
            ModelManager_1.ModelManager.CharacterModel.IsValid(o) && (n.EntityCount = 1, BulletConfig.N9o.set(o, a)), BulletConfig.O9o.set(a, n);
            i = new PreloadBulletConfig;
            i.ModelId = a;
            i.DataTable = e;
            i.CurIndex = 0;
            i.RowNames = t;
            this.G9o ? this.q9o.push(i) : this.G9o = i
        }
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
            var t, e;
            l = BulletConfig.O9o.get(this.G9o.ModelId);
            l ? (t = this.G9o.RowNames[this.G9o.CurIndex], (e = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.G9o.DataTable, t)) ? (e = new BulletDataMain_1.BulletDataMain(e, t, BulletConfig.oag(this.G9o.ModelId, t))).CheckValid() ? (e.Preload(), l.BulletDataMap.set(t, e)) : CombatLog_1.CombatLog.Error("Bullet", void 0, "子弹配置非法", ["", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "子弹配置为空", ["rowName", t], ["modelId";
this.G9o?.ModelId], ["index";
this.G9o?.CurIndex]); this.G9o.CurIndex++) : this.G9o.CurIndex = this.G9o.RowNames.length, BulletConfig.K9o.Stop()
        }
    }
    ClearPreload()
    {
        this.G9o = void 0;
        this.q9o.length = 0
    }
}(exports.BulletConfig = BulletConfig).j9o = Stats_1.Stat.Create("BulletConfigPreload");
BulletConfig.K9o = Stats_1.Stat.Create("BulletConfigTickPreload");
BulletConfig.O9o = new Map;
BulletConfig.Jlv = void 0;
BulletConfig.N9o = new Map;
BulletConfig.nag = 391336;
BulletConfig.sag = new Set(["80037001002", "80037103005", "80037103006", "80037103007", "80037103008", "80037103009", "80037103010", "80037103011", "80037103012", "80037103013", "80037103014", "80037103015", "80037103016", "80037103017", "80037103018", "80037103019", "80037103020", "80037103021", "80037103022", "80037103023", "80037103024", "80037103025", "80037103026", "80037103027", "80037103028", "80037103029", "80037103030", "80037103031", "80037103032", "80037103033", "80037103034", "80037103035", "80037103036", "80037103037", "80037103038", "80037103039", "80037103040", "80037103041", "80037103042", "80037103043", "80037103044", "80037001001", "80037001103"]);
//# sourceMappingURL=BulletConfig.js.map
