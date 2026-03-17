"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayDropItemMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    DropCatchGameplayAttribute_1 = require("./DropCatchGameplayAttribute"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr"),
    DropCatchGameplayDropItem_1 = require("./DropCatchGameplayDropItem"),
    DropCatchGameplayHelper_1 = require("./DropCatchGameplayHelper"),
    INVALID_SPAWN_POS_X = 9999;
class DropCatchGameplayDropItemMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.SWg = new Map, this.MWg = 1, this.EWg = new Map, this.IWg = [], this.TWg = 0, this.RWg = [], this.bWg = new Map, this.CCC = []
    }
    Init() {
        var t = this.Context.GetProxy().GetGameplayConfig();
        if (t) {
            this.SWg.clear(), this.MWg = 1;
            for (const i of this.EWg.keys()) this.RecycleDropItem(i);
            this.bWg.clear(), this.RWg.length = 0, this.TWg = 0;
            for (const a of t.DropPoolList) {
                var e, r = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropPoolById(a);
                r && (e = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("SpawnTimeInterval", r.DropTimeInterval), e = {
                    PoolId: a,
                    LastSpawnTime: -1,
                    SpawnTimeInterval: e,
                    LastSpawnPosX: 0,
                    SpawnPosInterval: r.DropPosInterval,
                    AliasTable: DropCatchGameplayHelper_1.DropCatchGameplayHelper.BuildAliasTable(r.DropItemList),
                    TimeRange: [r.TimeRange[0] * TimeUtil_1.TimeUtil.InverseMillisecond]
                }, 1 < r.TimeRange.length && e.TimeRange.push(e.TimeRange[0] + r.TimeRange[1] * TimeUtil_1.TimeUtil.InverseMillisecond), this.SWg.set(a, e))
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "DropCatchGameplayDropItemMgr init failed, gameplayConfig is null")
    }
    OnTick(t) {
        this.LWg(t), this.wWg(), this.PWg(t)
    }
    wWg() {
        this.CCC.length = 0;
        var t, e, r = this.Context.GetGameplayTimeMgr().GetTime();
        for ([t, e] of this.SWg) r < e.TimeRange[0] || (1 < e.TimeRange.length && r > e.TimeRange[1] ? this.CCC.push(t) : -1 === e.LastSpawnTime ? (this.AWg(e, !0), e.LastSpawnTime = r) : r - e.LastSpawnTime >= e.SpawnTimeInterval.GetFinalValue() * TimeUtil_1.TimeUtil.InverseMillisecond && (this.AWg(e, !1), e.LastSpawnTime = r));
        for (const i of this.CCC) this.SWg.delete(i)
    }
    AWg(t, e) {
        var r, i = DropCatchGameplayHelper_1.DropCatchGameplayHelper.SampleFromAliasTable(t.AliasTable); - 1 === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "随机到了空Item") : (i = this.xWt(i), (r = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(i)) ? (r = r.Size[0] / 2, e = e ? this.dtC(t, r) : this.DWg(t.SpawnPosInterval, t.LastSpawnPosX, r), this.SpawnDropItem(i, e), t.LastSpawnPosX = e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, `SpawnFromPool failed, itemId ${i} not found in config`))
    }
    dtC(t, e) {
        t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropPoolById(t.PoolId);
        return t && t.DropInitPosX !== INVALID_SPAWN_POS_X ? t.DropInitPosX : MathUtils_1.MathUtils.GetRandomRange(this.Context.GetGameplayArea().MinX + e, this.Context.GetGameplayArea().MaxX - e)
    }
    DWg(t, e, r) {
        var i = this.Context.GetGameplayArea().MinX + r,
            r = this.Context.GetGameplayArea().MaxX - r - i;
        return ((e + MathUtils_1.MathUtils.GetRandomRange(-t, t) - i) % r + r) % r + i
    }
    async SpawnDropItem(t, e, r) {
        var i = this.MWg++,
            a = this.IWg.pop() ?? new DropCatchGameplayDropItem_1.DropCatchGameplayDropItem,
            o = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(t);
        o ? (await a.OnInit({
            InstanceId: i,
            ItemId: t,
            PosX: e,
            PosY: r ?? this.Context.GetGameplayArea().MaxY + o.Size[1] / 2,
            Context: this.Context
        }), this.EWg.set(i, a)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "DropCatchGameplayDropItemMgr spawnDropItem failed, itemId is not found")
    }
    PWg(t) {
        for (const e of this.EWg.values()) e.OnTick(t)
    }
    RecycleDropItem(t) {
        this.Context.GetGameplayCollisionMgr().RemoveCheckCollisionDropItemInstanceId(t);
        var e = this.EWg.get(t);
        e && (e.OnRecycle(), this.IWg.push(e), this.EWg.delete(t))
    }
    GetDropItem(t) {
        return this.EWg.get(t)
    }
    GetSpawnTimeIntervalAttrByPoolId(t) {
        return this.SWg.get(t)?.SpawnTimeInterval
    }
    ConvertDropItem(t, e, r = 0) {
        this.bWg.set(this.TWg++, {
            SourceItemIds: new Set(t),
            TargetItemId: e,
            Duration: r * TimeUtil_1.TimeUtil.InverseMillisecond
        })
    }
    LWg(t) {
        if (0 !== this.bWg.size) {
            this.RWg.length = 0;
            for (var [e, r] of this.bWg) 0 < r.Duration && (r.Duration -= t, r.Duration <= 0) && this.RWg.push(e);
            for (const i of this.RWg) this.bWg.delete(i)
        }
    }
    xWt(t) {
        if (0 !== this.bWg.size)
            for (const e of this.bWg.values())
                if (e.SourceItemIds.has(t)) return e.TargetItemId;
        return t
    }
    GetDropPools() {
        return this.SWg
    }
    Destroy() {
        for (const t of this.EWg.values()) t.Destroy();
        for (const e of this.IWg) e.Destroy();
        this.EWg.clear(), this.IWg.length = 0, this.bWg.clear()
    }
}
exports.DropCatchGameplayDropItemMgr = DropCatchGameplayDropItemMgr;
//# sourceMappingURL=DropCatchGameplayDropItemMgr.js.map