"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightDataTableCollection = exports.HitEffectDataTableRepository = exports.BulletDataTableRepository = exports.SkillDataTableRepository = exports.getCommonHitEffectDataTable = exports.getCommonBulletDataTable = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
BulletConfig_1 = require("../../../../Bullet/BulletConfig");
FightDebugUtil_1 = require("../../../FightDebugUtil");

function buildCommonTables(...t)
{
    var e = [];
    for (const a of t) a && e.push(a);
    return 0 < e.length ? e : void 0
}

function* enumerateIdsFromTable(t, e, a)
{
    if (t)
    {
        var i = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(t, i);
        for (const o of i)
        {
            var s = a(o);
            e.has(s) || (e.add(s), yield s)
        }
    }
}

function* enumerateRowsFromTable(t, e)
{
    if (t)
    {
        var a = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowWithKeysFromTable(t, a);
        for (const s of a)
        {
            var i = s[0];
            void 0 === i || e.has(i) || (e.add(i), yield s)
        }
    }
}

function getCommonSkillInfoTable(t)
{
    switch (t)
    {
        case Protocol_1.Aki.Protocol.kks.Proto_Player:
            return ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillInfo();
        case Protocol_1.Aki.Protocol.kks.Proto_Monster:
            return ConfigManager_1.ConfigManager.WorldConfig.GetMonsterCommonSkillInfo();
        case Protocol_1.Aki.Protocol.kks.Proto_Vision:
            return ConfigManager_1.ConfigManager.WorldConfig.GetVisionCommonSkillInfo();
        default:
            return
    }
}

function getCommonSkillRowNames(t)
{
    switch (t)
    {
        case Protocol_1.Aki.Protocol.kks.Proto_Player:
            return ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillRowNames();
        case Protocol_1.Aki.Protocol.kks.Proto_Monster:
            return ConfigManager_1.ConfigManager.WorldConfig.GetMonsterCommonSkillRowNames();
        case Protocol_1.Aki.Protocol.kks.Proto_Vision:
            return ConfigManager_1.ConfigManager.WorldConfig.GetVisionCommonSkillRowNames();
        default:
            return []
    }
}

function getCommonBulletDataTable()
{
    return ConfigManager_1.ConfigManager.WorldConfig.GetCommonBulletData()
}

function getCommonHitEffectDataTable()
{
    return ConfigManager_1.ConfigManager.WorldConfig.GetCommonHitEffectData()
}
exports.getCommonBulletDataTable = getCommonBulletDataTable;
exports.getCommonHitEffectDataTable = getCommonHitEffectDataTable;
class BaseFightDataTableRepository
{
    constructor(t)
    {
        this.SelfTable = void 0;
        this.CommonOverrideTable = void 0;
        this.ExtraTables = void 0;
        this.RT0 = void 0;
        this.Collection = t
    }
    OnExtraTablesRemoved(t)
    {}
    OnExtraTableAdded(t)
    {}
    GetTable(t)
    {
        return 4 & t && this.ExtraTables?.length ? this.ExtraTables[0] : 1 & t && this.SelfTable ? this.SelfTable : 2 & t && this.CommonOverrideTable ? this.CommonOverrideTable : void 0
    }
    SetCommonOverrideTable(t)
    {
        this.CommonOverrideTable !== t && (this.CommonOverrideTable = t)
    }
    ClearExtraTables()
    {
        var t;
        (this.ExtraTables || this.RT0) && (t = this.ExtraTables ? [...this.ExtraTables] : []; this.ExtraTables = void 0; this.RT0 = void 0; this.OnExtraTablesRemoved(t))
    }
    AddExtraTable(t)
    {
        var e;
        t && (this.RT0 || (this.RT0 = new Map), (e = this.RT0.get(t) ?? 0) <= 0 ? (this.ExtraTables || (this.ExtraTables = []); this.ExtraTables.push(t); this.RT0.set(t, e + 1); this.OnExtraTableAdded(t)) : this.RT0.set(t, e + 1))
    }
    RemoveExtraTable(t)
    {
        var e, a;
        t && this.RT0 && (!(e = this.RT0.get(t)) || e <= 0 || (1 === e ? (this.RT0.delete(t); this.ExtraTables?.length && (0 <= (a = this.ExtraTables.indexOf(t)) && this.ExtraTables.splice(a, 1); this.ExtraTables.length <= 0) && (this.ExtraTables = void 0); this.RT0.size <= 0 && (this.RT0 = void 0); this.OnExtraTablesRemoved([t])) : this.RT0.set(t, e - 1)))
    }
    CreateSnapshot(t)
    {
        return {
            SelfTable: this.SelfTable,
            CommonTables: buildCommonTables(this.CommonOverrideTable),
            ExtraTables: this.ExtraTables ? [...this.ExtraTables] : void 0
        }
    }
}
class SkillDataTableRepository extends BaseFightDataTableRepository
{
    constructor()
    {
        super(...arguments);
        this.DebugTables = new Map
    }
    SetDebugTable(t, e)
    {
        e ? this.DebugTables.set(t, e) : this.DebugTables.delete(t)
    }
    FindSkillInfo(t, e)
    {
        if (this.SelfTable)
        {
            var a = t.toString();
            t = this.DebugTables.get(FightDebugUtil_1.FightDebugUtil.DtSkillTypeForDebug);
            t = DataTableUtil_1.DataTableUtil.GetDataTableRow(t, a);
            if (t) return t;
            if (this.ExtraTables)
                for (const s of this.ExtraTables)
                {
                    var i = DataTableUtil_1.DataTableUtil.GetDataTableRow(s, a);
                    if (i) return i
                }
            t = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, a);
            return t || DataTableUtil_1.DataTableUtil.GetDataTableRow(this.CommonOverrideTable, a) || DataTableUtil_1.DataTableUtil.GetDataTableRow(getCommonSkillInfoTable(e), a)
        }
    }
    GetTable(t, e)
    {
        var a = super.GetTable(t);
        return a || (2 & t ? getCommonSkillInfoTable(e) : void 0)
    }* EnumerateSkillIds(t, e)
    {
        var a = new Set;
        if (this.ExtraTables && 4 & t)
            for (const s of this.ExtraTables) yield* enumerateIdsFromTable(s, a, Number);
        if (this.SelfTable && 1 & t && (yield* enumerateIdsFromTable(this.SelfTable, a, Number)), 2 & t)
        {
            yield* enumerateIdsFromTable(this.CommonOverrideTable, a, Number);
            for (const o of getCommonSkillRowNames(e))
            {
                var i = Number(o);
                a.has(i) || (a.add(i), yield i)
            }
        }
    }* EnumerateSkillInfoRows(t, e)
    {
        var a = new Set;
        if (this.ExtraTables && 4 & t)
            for (const i of this.ExtraTables) yield* enumerateRowsFromTable(i, a);
        this.SelfTable && 1 & t && (yield* enumerateRowsFromTable(this.SelfTable, a)), 2 & t && (yield* enumerateRowsFromTable(this.CommonOverrideTable, a), yield* enumerateRowsFromTable(getCommonSkillInfoTable(e), a))
    }
    CreateSnapshot(t)
    {
        return {
            SelfTable: this.SelfTable,
            CommonTables: buildCommonTables(this.CommonOverrideTable, getCommonSkillInfoTable(t)),
            ExtraTables: this.ExtraTables ? [...this.ExtraTables] : void 0
        }
    }
}
exports.SkillDataTableRepository = SkillDataTableRepository;
class BulletDataTableRepository extends BaseFightDataTableRepository
{
    OnExtraTablesRemoved(t)
    {
        for (const e of t) BulletConfig_1.BulletConfig.RemoveEntityExtraBulletCacheByTable(this.Collection.EntityId, e), ConfigManager_1.ConfigManager.BulletConfig.CancelExtraPreload(this.Collection.EntityId, e)
    }
    OnExtraTableAdded(t)
    {
        ConfigManager_1.ConfigManager.BulletConfig.EnqueueExtraPreload(this.Collection.EntityId, t)
    }* EnumerateBulletIds(t)
    {
        var e = new Set;
        if (this.ExtraTables && 4 & t)
            for (const a of this.ExtraTables) yield* enumerateIdsFromTable(a, e, BigInt);
        this.SelfTable && 1 & t && (yield* enumerateIdsFromTable(this.SelfTable, e, BigInt)), 2 & t && (yield* enumerateIdsFromTable(this.CommonOverrideTable, e, BigInt), yield* enumerateIdsFromTable(getCommonBulletDataTable(), e, BigInt))
    }
    FindBulletDataMain(t)
    {
        if (this.ExtraTables)
            for (const i of this.ExtraTables)
            {
                var e = DataTableUtil_1.DataTableUtil.GetDataTableRow(i, t);
                if (e) return e
            }
        var a = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, t);
        return a || DataTableUtil_1.DataTableUtil.GetDataTableRow(this.CommonOverrideTable, t) || DataTableUtil_1.DataTableUtil.GetDataTableRow(getCommonBulletDataTable(), t)
    }
    CreateSnapshot(t)
    {
        return {
            SelfTable: this.SelfTable,
            CommonTables: buildCommonTables(this.CommonOverrideTable, getCommonBulletDataTable()),
            ExtraTables: this.ExtraTables ? [...this.ExtraTables] : void 0
        }
    }
}
exports.BulletDataTableRepository = BulletDataTableRepository;
class HitEffectDataTableRepository extends BaseFightDataTableRepository
{
    FindHitEffect(t)
    {
        if (this.ExtraTables)
            for (const i of this.ExtraTables)
            {
                var e = DataTableUtil_1.DataTableUtil.GetDataTableRow(i, t);
                if (e) return e
            }
        var a = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, t);
        return a || DataTableUtil_1.DataTableUtil.GetDataTableRow(this.CommonOverrideTable, t) || DataTableUtil_1.DataTableUtil.GetDataTableRow(getCommonHitEffectDataTable(), t)
    }
    CreateSnapshot(t)
    {
        return {
            SelfTable: this.SelfTable,
            CommonTables: buildCommonTables(this.CommonOverrideTable, getCommonHitEffectDataTable()),
            ExtraTables: this.ExtraTables ? [...this.ExtraTables] : void 0
        }
    }
}
exports.HitEffectDataTableRepository = HitEffectDataTableRepository;
class FightDataTableCollection
{
    constructor(t)
    {
        this.EntityId = t;
        this.LT0 = new SkillDataTableRepository(this);
        this.wT0 = new BulletDataTableRepository(this);
        this.bT0 = new HitEffectDataTableRepository(this)
    }
    SetTable(t, e, a)
    {
        1 === a ? (this.PT0(t).SelfTable = e; 1 === t && ConfigManager_1.ConfigManager.BulletConfig.EnqueueSelfPreload(this.EntityId, e)) : 2 === a && this.PT0(t).SetCommonOverrideTable(e)
    }
    ClearTables(t, e)
    {
        4 === e ? this.PT0(t).ClearExtraTables() : 2 === e && this.PT0(t).SetCommonOverrideTable(void 0)
    }
    AddTable(t, e; a = 4)
    {
        4 === a && this.PT0(t).AddExtraTable(e)
    }
    RemoveTable(t, e, a)
    {
        4 === a && this.PT0(t).RemoveExtraTable(e)
    }
    GetTable(t, e, a)
    {
        switch (t)
        {
            case 0:
                return this.LT0.GetTable(e, a);
            case 1:
                return this.wT0.GetTable(e);
            case 2:
                return this.bT0.GetTable(e);
            default:
                return
        }
    }
    SetDebugTable(t, e, a)
    {
        0 === t && this.LT0.SetDebugTable(e, a)
    }
    GetDebugTables(t)
    {
        return 0 === t ? this.LT0.DebugTables : FightDataTableCollection.AT0
    }
    EnumerateSkillInfoRows(t, e)
    {
        return this.LT0.EnumerateSkillInfoRows(t, e)
    }
    EnumerateSkillIds(t, e)
    {
        return this.LT0.EnumerateSkillIds(t, e)
    }
    FindSkillInfo(t, e)
    {
        return this.LT0.FindSkillInfo(t, e)
    }
    FindBulletDataMain(t)
    {
        return this.wT0.FindBulletDataMain(t)
    }
    EnumerateBulletIds(t)
    {
        return this.wT0.EnumerateBulletIds(t)
    }
    FindHitEffect(t)
    {
        return this.bT0.FindHitEffect(t)
    }
    CreateSnapshot(t, e)
    {
        switch (t)
        {
            case 0:
                return this.LT0.CreateSnapshot(e);
            case 1:
                return this.wT0.CreateSnapshot(e);
            case 2:
                return this.bT0.CreateSnapshot(e);
            default:
                return {}
        }
    }
    PT0(t)
    {
        switch (t)
        {
            case 0:
                return this.LT0;
            case 1:
                return this.wT0;
            case 2:
                return this.bT0;
            default:
                return this.LT0
        }
    }
}(exports.FightDataTableCollection = FightDataTableCollection).AT0 = new Map;
//# sourceMappingURL=CharacterFightDataTables.js.map
