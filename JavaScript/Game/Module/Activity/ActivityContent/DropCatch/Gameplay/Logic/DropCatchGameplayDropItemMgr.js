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
        super(...arguments), this.sKg = new Map, this.aKg = 1, this.hKg = new Map, this.lKg = [], this._Kg = 0, this.uKg = [], this.cKg = new Map, this.XvC = []
    }
    Init() {
        var t = this.Context.GetProxy().GetGameplayConfig();
        if (t) {
            this.sKg.clear(), this.aKg = 1;
            for (const i of this.hKg.keys()) this.RecycleDropItem(i);
            this.cKg.clear(), this.uKg.length = 0, this._Kg = 0;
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
                }, 1 < r.TimeRange.length && e.TimeRange.push(e.TimeRange[0] + r.TimeRange[1] * TimeUtil_1.TimeUtil.InverseMillisecond), this.sKg.set(a, e))
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "DropCatchGameplayDropItemMgr init failed, gameplayConfig is null")
    }
    OnTick(t) {
        this.dKg(t), this.mKg(), this.fKg(t)
    }
    mKg() {
        this.XvC.length = 0;
        var t, e, r = this.Context.GetGameplayTimeMgr().GetTime();
        for ([t, e] of this.sKg) r < e.TimeRange[0] || (1 < e.TimeRange.length && r > e.TimeRange[1] ? this.XvC.push(t) : -1 === e.LastSpawnTime ? (this.gKg(e, !0), e.LastSpawnTime = r) : r - e.LastSpawnTime >= e.SpawnTimeInterval.GetFinalValue() * TimeUtil_1.TimeUtil.InverseMillisecond && (this.gKg(e, !1), e.LastSpawnTime = r));
        for (const i of this.XvC) this.sKg.delete(i)
    }
    gKg(t, e) {
        var r, i = DropCatchGameplayHelper_1.DropCatchGameplayHelper.SampleFromAliasTable(t.AliasTable); - 1 === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "随机到了空Item") : (i = this.xWt(i), (r = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(i)) ? (r = r.Size[0] / 2, e = e ? this.ktC(t, r) : this.CKg(t.SpawnPosInterval, t.LastSpawnPosX, r), this.SpawnDropItem(i, e), t.LastSpawnPosX = e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, `SpawnFromPool failed, itemId ${i} not found in config`))
    }
    ktC(t, e) {
        t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropPoolById(t.PoolId);
        return t && t.DropInitPosX !== INVALID_SPAWN_POS_X ? t.DropInitPosX : MathUtils_1.MathUtils.GetRandomRange(this.Context.GetGameplayArea().MinX + e, this.Context.GetGameplayArea().MaxX - e)
    }
    CKg(t, e, r) {
        var i = this.Context.GetGameplayArea().MinX + r,
            r = this.Context.GetGameplayArea().MaxX - r - i;
        return ((e + MathUtils_1.MathUtils.GetRandomRange(-t, t) - i) % r + r) % r + i
    }
    async SpawnDropItem(t, e, r) {
        var i = this.aKg++,
            a = this.lKg.pop() ?? new DropCatchGameplayDropItem_1.DropCatchGameplayDropItem,
            o = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(t);
        o ? (await a.OnInit({
            InstanceId: i,
            ItemId: t,
            PosX: e,
            PosY: r ?? this.Context.GetGameplayArea().MaxY + o.Size[1] / 2,
            Context: this.Context
        }), this.hKg.set(i, a)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "DropCatchGameplayDropItemMgr spawnDropItem failed, itemId is not found")
    }
    fKg(t) {
        for (const e of this.hKg.values()) e.OnTick(t)
    }
    RecycleDropItem(t) {
        this.Context.GetGameplayCollisionMgr().RemoveCheckCollisionDropItemInstanceId(t);
        var e = this.hKg.get(t);
        e && (e.OnRecycle(), this.lKg.push(e), this.hKg.delete(t))
    }
    GetDropItem(t) {
        return this.hKg.get(t)
    }
    GetSpawnTimeIntervalAttrByPoolId(t) {
        return this.sKg.get(t)?.SpawnTimeInterval
    }
    ConvertDropItem(t, e, r = 0) {
        this.cKg.set(this._Kg++, {
            SourceItemIds: new Set(t),
            TargetItemId: e,
            Duration: r * TimeUtil_1.TimeUtil.InverseMillisecond
        })
    }
    dKg(t) {
        if (0 !== this.cKg.size) {
            this.uKg.length = 0;
            for (var [e, r] of this.cKg) 0 < r.Duration && (r.Duration -= t, r.Duration <= 0) && this.uKg.push(e);
            for (const i of this.uKg) this.cKg.delete(i)
        }
    }
    xWt(t) {
        if (0 !== this.cKg.size)
            for (const e of this.cKg.values())
                if (e.SourceItemIds.has(t)) return e.TargetItemId;
        return t
    }
    GetDropPools() {
        return this.sKg
    }
    Destroy() {
        for (const t of this.hKg.values()) t.Destroy();
        for (const e of this.lKg) e.Destroy();
        this.hKg.clear(), this.lKg.length = 0, this.cKg.clear()
    }
}
exports.DropCatchGameplayDropItemMgr = DropCatchGameplayDropItemMgr;
//# sourceMappingURL=DropCatchGameplayDropItemMgr.js.map