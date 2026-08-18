"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightDataTableCollection = exports.HitEffectDataTableRepository = exports.BulletDataTableRepository = exports.SkillDataTableRepository = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
FightDebugUtil_1 = require("../../../FightDebugUtil");

function* enumerateIdsFromTable(t, e, a)
{
    if (t)
    {
        var i = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(t, i);
        for (const s of i)
        {
            var r = a(s);
            e.has(r) || (e.add(r), yield r)
        }
    }
}

function* enumerateRowsFromTable(t, e)
{
    if (t)
    {
        var a = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowWithKeysFromTable(t, a);
        for (const r of a)
        {
            var i = r[0];
            void 0 === i || e.has(i) || (e.add(i), yield r)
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
class BaseFightDataTableRepository
{
    constructor()
    {
        this.SelfTable = void 0;
        this.ExtraTables = void 0;
        this.RT0 = void 0
    }
    GetTable(t)
    {
        return 4 & t && this.ExtraTables?.length ? this.ExtraTables[0] : 1 & t ? this.SelfTable : void 0
    }
    ClearExtraTables()
    {
        this.ExtraTables = void 0;
        this.RT0 = void 0
    }
    AddExtraTable(t)
    {
        var e;
        t && (this.RT0 || (this.RT0 = new Map), (e = this.RT0.get(t) ?? 0) <= 0 && (this.ExtraTables || (this.ExtraTables = []); this.ExtraTables.push(t)); this.RT0.set(t, e + 1))
    }
    RemoveExtraTable(t)
    {
        var e, a;
        t && this.RT0 && (!(e = this.RT0.get(t)) || e <= 0 || (1 === e ? (this.RT0.delete(t); this.ExtraTables?.length && (0 <= (a = this.ExtraTables.indexOf(t)) && this.ExtraTables.splice(a, 1); this.ExtraTables.length <= 0) && (this.ExtraTables = void 0); this.RT0.size <= 0 && (this.RT0 = void 0)) : this.RT0.set(t, e - 1)))
    }
    CreateSnapshot(t)
    {
        return {
            SelfTable: this.SelfTable,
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
                for (const r of this.ExtraTables)
                {
                    var i = DataTableUtil_1.DataTableUtil.GetDataTableRow(r, a);
                    if (i) return i
                }
            t = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, a);
            return t || DataTableUtil_1.DataTableUtil.GetDataTableRow(getCommonSkillInfoTable(e), a)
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
            for (const r of this.ExtraTables) yield* enumerateIdsFromTable(r, a, Number);
        if (this.SelfTable && 1 & t && (yield* enumerateIdsFromTable(this.SelfTable, a, Number)), 2 & t)
            for (const s of getCommonSkillRowNames(e))
            {
                var i = Number(s);
                a.has(i) || (a.add(i), yield i)
            }
    }* EnumerateSkillInfoRows(t, e)
    {
        var a = new Set;
        if (this.ExtraTables && 4 & t)
            for (const i of this.ExtraTables) yield* enumerateRowsFromTable(i, a);
        this.SelfTable && 1 & t && (yield* enumerateRowsFromTable(this.SelfTable, a)), 2 & t && (yield* enumerateRowsFromTable(getCommonSkillInfoTable(e), a))
    }
    CreateSnapshot(t)
    {
        return {
            SelfTable: this.SelfTable,
            CommonTable: getCommonSkillInfoTable(t),
            ExtraTables: this.ExtraTables ? [...this.ExtraTables] : void 0
        }
    }
}
exports.SkillDataTableRepository = SkillDataTableRepository;
class BulletDataTableRepository extends BaseFightDataTableRepository
{
    * EnumerateBulletIds(t)
    {
        var e = new Set;
        if (this.ExtraTables && 4 & t)
            for (const a of this.ExtraTables) yield* enumerateIdsFromTable(a, e, BigInt);
        this.SelfTable && 1 & t && (yield* enumerateIdsFromTable(this.SelfTable, e, BigInt))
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
        if (a) return a
    }
}
exports.BulletDataTableRepository = BulletDataTableRepository;
class HitEffectDataTableRepository extends BaseFightDataTableRepository
{
    FindHitEffect(t)
    {
        if (this.ExtraTables)
            for (const a of this.ExtraTables)
            {
                var e = DataTableUtil_1.DataTableUtil.GetDataTableRow(a, t);
                if (e) return e
            }
        return DataTableUtil_1.DataTableUtil.GetDataTableRow(this.SelfTable, t)
    }
}
exports.HitEffectDataTableRepository = HitEffectDataTableRepository;
class FightDataTableCollection
{
    constructor()
    {
        this.LT0 = new SkillDataTableRepository;
        this.wT0 = new BulletDataTableRepository;
        this.bT0 = new HitEffectDataTableRepository
    }
    SetTable(t, e, a)
    {
        1 === a && (this.PT0(t).SelfTable = e)
    }
    ClearTables(t, e)
    {
        4 === e && this.PT0(t).ClearExtraTables()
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
