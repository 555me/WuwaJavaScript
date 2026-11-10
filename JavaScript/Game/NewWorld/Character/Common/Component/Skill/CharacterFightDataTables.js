"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightDataTableCollection = exports.HitEffectDataTableRepository = exports.BulletDataTableRepository = exports.SkillDataTableRepository = exports.getCommonHitEffectDataTable = exports.findCommonBulletDataMain = exports.getCommonBulletDataTable = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
BulletConfig_1 = require("../../../../Bullet/BulletConfig");
FightDebugUtil_1 = require("../../../FightDebugUtil");
GameplayCommonFightDataTables_1 = require("./GameplayCommonFightDataTables");

function resolveEffectiveSkillRowSource(e, t)
{
    var a = FNameUtil_1.FNameUtil.GetDynamicFName(t);
    let i = e;
    for (; i.IsA(UE.KuroDerivedDataTable.StaticClass());)
    {
        var o = i;
        if (o.IsChildOnlyRow(a) || o.HasAnyOverrideInRow(a) || !o.ParentDataTable) return i;
        i = o.ParentDataTable
    }
    return i
}

function* enumerateIdsFromTable(e, t, a)
{
    if (e)
    {
        var i = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, i);
        for (const l of i)
        {
            var o = a(l);
            t.has(o) || (t.add(o), yield o)
        }
    }
}

function* enumerateRowsFromTable(e, t)
{
    if (e)
    {
        var a = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowWithKeysFromTable(e, a);
        for (const o of a)
        {
            var i = o[0];
            void 0 === i || t.has(i) || (t.add(i), yield o)
        }
    }
}

function getCommonSkillInfoTable(e)
{
    switch (e)
    {
        case Protocol_1.Aki.Protocol.kks.zAS:
            return ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillInfo();
        case Protocol_1.Aki.Protocol.kks.Proto_Monster:
            return ConfigManager_1.ConfigManager.WorldConfig.GetMonsterCommonSkillInfo();
        case Protocol_1.Aki.Protocol.kks.Proto_Vision:
            return ConfigManager_1.ConfigManager.WorldConfig.GetVisionCommonSkillInfo();
        default:
            return
    }
}

function getCommonSkillRowNames(e)
{
    switch (e)
    {
        case Protocol_1.Aki.Protocol.kks.zAS:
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

function findCommonBulletDataMain(e)
{
    var t = (0, GameplayCommonFightDataTables_1.getGameplayCommonBulletDataTable)();
    a = DataTableUtil_1.DataTableUtil.GetDataTableRow(t, e);
    return a && t ?
    {
        Info: a,
        SourceTable: t,
        SourceType: 2
    } : (a = getCommonBulletDataTable(), (t = DataTableUtil_1.DataTableUtil.GetDataTableRow(a, e)) && a ?
    {
        Info: t,
        SourceTable: a,
        SourceType: 3
    } : void 0)
}

function getCommonHitEffectDataTable()
{
    return ConfigManager_1.ConfigManager.WorldConfig.GetCommonHitEffectData()
}
exports.getCommonBulletDataTable = getCommonBulletDataTable;
exports.findCommonBulletDataMain = findCommonBulletDataMain;
exports.getCommonHitEffectDataTable = getCommonHitEffectDataTable;
class BaseFightDataTableRepository
{
    constructor(e)
    {
        this.SelfTable = void 0;
        this.ExtraTables = void 0;
        this.Collection = e
    }
    OnExtraTableAdded(e)
    {}
    OnExtraTablesRemoved(e)
    {}
    OnExtraTableReplaced(e, t)
    {
        e && this.OnExtraTablesRemoved([e]), t && this.OnExtraTableAdded(t)
    }
    GetTable(e)
    {
        return 4 & e && this.ExtraTables?.length ? this.ExtraTables[0] : 1 & e && this.SelfTable ? this.SelfTable : void 0
    }
    ClearExtraTables()
    {
        var e;
        this.ExtraTables && (e = this.ExtraTables; this.ExtraTables = void 0; this.OnExtraTablesRemoved(e))
    }
    AddExtraTable(e)
    {
        !e || this.ExtraTables?.includes(e) || (this.ExtraTables || (this.ExtraTables = []); this.ExtraTables.push(e); this.OnExtraTableAdded(e))
    }
    RemoveExtraTable(e)
    {
        var t;
        e && this.ExtraTables && ((t = this.ExtraTables.indexOf(e)) < 0 || (this.ExtraTables.splice(t, 1); this.ExtraTables.length <= 0 && (this.ExtraTables = void 0); this.OnExtraTablesRemoved([e])))
    }
    ReplaceExtraTable(t, a)
    {
        if (t !== a)
        {
            var i = t && this.ExtraTables ? this.ExtraTables.indexOf(t) : -1;
            t = 0 <= i ? t : void 0;
            0 <= i && (this.ExtraTables.splice(i, 1); this.ExtraTables.length <= 0) && (this.ExtraTables = void 0);
            let e = void 0;
            a && !this.ExtraTables?.includes(a) && (this.ExtraTables || (this.ExtraTables = []), 0 <= i && i <= this.ExtraTables.length ? this.ExtraTables.splice(i, 0, a) : this.ExtraTables.push(a); e = a), (t || e) && this.OnExtraTableReplaced(t, e)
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
    OnExtraTableAdded(e)
    {
        this.Lhy(e)
    }
    OnExtraTablesRemoved(e)
    {
        this.Lhy(...e)
    }
    OnExtraTableReplaced(e, t)
    {
        this.Lhy(e, t)
    }
    SetDebugTable(e, t)
    {
        var a = this.DebugTables.get(e);
        a !== t && (t ? (this.DebugTables.set(e, t); this.Lhy(a, t)) : (this.DebugTables.delete(e); this.Lhy(a)))
    }
    NotifyDebugSkillIdsChanged()
    {
        this.Lhy(...this.DebugTables.values())
    }
    Lhy(...e)
    {
        var t = new Set;
        for (const a of e) Array.from(enumerateIdsFromTable(a, t, Number));
        this.Collection.NotifySkillIdsChanged([...t])
    }
    FindSkillInfo(e, t)
    {
        var a = e.toString();
        e = this.DebugTables.get(FightDebugUtil_1.FightDebugUtil.DtSkillTypeForDebug);
        if (e)
        {
            var i = DataTableUtil_1.DataTableUtil.GetDataTableRow(e, a);
            if (i) return {
                Info: i,
                SourceTable: resolveEffectiveSkillRowSource(e, a)
            }
        }
        if (this.ExtraTables)
            for (const l of this.ExtraTables)
            {
                var o = DataTableUtil_1.DataTableUtil.GetDataTableRow(l, a);
                if (o) return {
                    Info: o,
                    SourceTable: resolveEffectiveSkillRowSource(l, a)
                }
            }
        if (this.SelfTable)
        {
            i = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, a);
            if (i) return {
                Info: i,
                SourceTable: resolveEffectiveSkillRowSource(this.SelfTable, a)
            }
        }
        e = (0, GameplayCommonFightDataTables_1.getGameplayCommonSkillInfoTable)(t);
        if (e)
        {
            i = DataTableUtil_1.DataTableUtil.GetDataTableRow(e, a);
            if (i) return {
                Info: i,
                SourceTable: resolveEffectiveSkillRowSource(e, a)
            }
        }
        i = getCommonSkillInfoTable(t);
        if (i)
        {
            e = DataTableUtil_1.DataTableUtil.GetDataTableRow(i, a);
            if (e) return {
                Info: e,
                SourceTable: resolveEffectiveSkillRowSource(i, a)
            }
        }
    }
    GetTable(e, t)
    {
        var a = super.GetTable(e);
        return a || (2 & e && t ? (0, GameplayCommonFightDataTables_1.getGameplayCommonSkillInfoTable)(t) ?? getCommonSkillInfoTable(t) : void 0)
    }* EnumerateSkillIds(e, t)
    {
        var a = new Set;
        if (this.ExtraTables && 4 & e)
            for (const o of this.ExtraTables) yield* enumerateIdsFromTable(o, a, Number);
        if (this.SelfTable && 1 & e && (yield* enumerateIdsFromTable(this.SelfTable, a, Number)), 2 & e)
        {
            yield* enumerateIdsFromTable((0, GameplayCommonFightDataTables_1.getGameplayCommonSkillInfoTable)(t), a, Number);
            for (const l of getCommonSkillRowNames(t))
            {
                var i = Number(l);
                a.has(i) || (a.add(i), yield i)
            }
        }
    }* EnumerateSkillInfoRows(e, t)
    {
        var a = new Set;
        if (this.ExtraTables && 4 & e)
            for (const i of this.ExtraTables) yield* enumerateRowsFromTable(i, a);
        this.SelfTable && 1 & e && (yield* enumerateRowsFromTable(this.SelfTable, a)), 2 & e && (yield* enumerateRowsFromTable((0, GameplayCommonFightDataTables_1.getGameplayCommonSkillInfoTable)(t), a), yield* enumerateRowsFromTable(getCommonSkillInfoTable(t), a))
    }
}
exports.SkillDataTableRepository = SkillDataTableRepository;
class BulletDataTableRepository extends BaseFightDataTableRepository
{
    OnExtraTableAdded(e)
    {
        ConfigManager_1.ConfigManager.BulletConfig.EnqueueExtraPreload(this.Collection.EntityId, e)
    }
    OnExtraTablesRemoved(e)
    {
        for (const t of e) BulletConfig_1.BulletConfig.RemoveEntityExtraBulletCacheByTable(this.Collection.EntityId, t), ConfigManager_1.ConfigManager.BulletConfig.CancelExtraPreload(this.Collection.EntityId, t)
    }
    OnExtraTableReplaced(e, t)
    {
        e && (BulletConfig_1.BulletConfig.RemoveEntityExtraBulletCacheByTable(this.Collection.EntityId, e), ConfigManager_1.ConfigManager.BulletConfig.CancelExtraPreload(this.Collection.EntityId, e)), t && ConfigManager_1.ConfigManager.BulletConfig.EnqueueExtraPreload(this.Collection.EntityId, t)
    }* EnumerateBulletIds(e)
    {
        var t = new Set;
        if (this.ExtraTables && 4 & e)
            for (const a of this.ExtraTables) yield* enumerateIdsFromTable(a, t, BigInt);
        this.SelfTable && 1 & e && (yield* enumerateIdsFromTable(this.SelfTable, t, BigInt)), 2 & e && (yield* enumerateIdsFromTable((0, GameplayCommonFightDataTables_1.getGameplayCommonBulletDataTable)(), t, BigInt), yield* enumerateIdsFromTable(getCommonBulletDataTable(), t, BigInt))
    }
    FindBulletDataMain(e)
    {
        if (this.ExtraTables)
            for (const i of this.ExtraTables)
            {
                var t = DataTableUtil_1.DataTableUtil.GetDataTableRow(i, e);
                if (t) return {
                    Info: t,
                    SourceTable: i,
                    SourceType: 0
                }
            }
        var a = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, e);
        return a && this.SelfTable ?
        {
            Info: a,
            SourceTable: this.SelfTable,
            SourceType: 1
        } : findCommonBulletDataMain(e)
    }
    GetTable(e)
    {
        return super.GetTable(e) ?? (2 & e ? (0, GameplayCommonFightDataTables_1.getGameplayCommonBulletDataTable)() ?? getCommonBulletDataTable() : void 0)
    }
}
exports.BulletDataTableRepository = BulletDataTableRepository;
class HitEffectDataTableRepository extends BaseFightDataTableRepository
{
    FindHitEffect(e)
    {
        if (this.ExtraTables)
            for (const i of this.ExtraTables)
            {
                var t = DataTableUtil_1.DataTableUtil.GetDataTableRow(i, e);
                if (t) return t
            }
        var a = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, e);
        return a || DataTableUtil_1.DataTableUtil.GetDataTableRow((0, GameplayCommonFightDataTables_1.getGameplayCommonHitEffectDataTable)(), e) || DataTableUtil_1.DataTableUtil.GetDataTableRow(getCommonHitEffectDataTable(), e)
    }
    GetTable(e)
    {
        return super.GetTable(e) ?? (2 & e ? (0, GameplayCommonFightDataTables_1.getGameplayCommonHitEffectDataTable)() ?? getCommonHitEffectDataTable() : void 0)
    }
}
exports.HitEffectDataTableRepository = HitEffectDataTableRepository;
class FightDataTableCollection
{
    constructor(e)
    {
        this.EntityId = e;
        this.bhy = void 0;
        this.LT0 = new SkillDataTableRepository(this);
        this.wT0 = new BulletDataTableRepository(this);
        this.bT0 = new HitEffectDataTableRepository(this)
    }
    SetSkillTableChangeListener(e)
    {
        this.bhy = e
    }
    NotifySkillIdsChanged(e)
    {
        this.bhy?.OnSkillIdsChanged(e)
    }
    NotifyDebugSkillIdsChanged()
    {
        this.LT0.NotifyDebugSkillIdsChanged()
    }
    SetTable(e, t, a)
    {
        1 === a && (this.PT0(e).SelfTable = t; 1 === e) && ConfigManager_1.ConfigManager.BulletConfig.EnqueueSelfPreload(this.EntityId, t)
    }
    ClearTables(e, t)
    {
        4 === t && this.PT0(e).ClearExtraTables()
    }
    AddTable(e, t; a = 4)
    {
        4 === a && this.PT0(e).AddExtraTable(t)
    }
    RemoveTable(e, t, a)
    {
        4 === a && this.PT0(e).RemoveExtraTable(t)
    }
    ReplaceTable(e, t, a, i)
    {
        4 === i && this.PT0(e).ReplaceExtraTable(t, a)
    }
    GetTable(e, t, a)
    {
        switch (e)
        {
            case 0:
                return this.LT0.GetTable(t, a);
            case 1:
                return this.wT0.GetTable(t);
            case 2:
                return this.bT0.GetTable(t);
            default:
                return
        }
    }
    SetDebugTable(e, t, a)
    {
        0 === e && this.LT0.SetDebugTable(t, a)
    }
    GetDebugTables(e)
    {
        return 0 === e ? this.LT0.DebugTables : FightDataTableCollection.AT0
    }
    EnumerateSkillInfoRows(e, t)
    {
        return this.LT0.EnumerateSkillInfoRows(e, t)
    }
    EnumerateSkillIds(e, t)
    {
        return this.LT0.EnumerateSkillIds(e, t)
    }
    FindSkillInfo(e, t)
    {
        return this.LT0.FindSkillInfo(e, t)
    }
    FindBulletDataMain(e)
    {
        return this.wT0.FindBulletDataMain(e)
    }
    EnumerateBulletIds(e)
    {
        return this.wT0.EnumerateBulletIds(e)
    }
    FindHitEffect(e)
    {
        return this.bT0.FindHitEffect(e)
    }
    PT0(e)
    {
        switch (e)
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
