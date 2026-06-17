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
        super(...arguments), this.hKg = new Map, this.lKg = 1, this._Kg = new Map, this.uKg = [], this.cKg = 0,
            this.dKg = [], this.mKg = new Map, this.kEC = []
    }
    Init() {
        var t = this.Context.GetProxy()
            .GetGameplayConfig();
        if (t) {
            this.hKg.clear(), this.lKg = 1;
            for (const i of this._Kg.keys()) this.RecycleDropItem(i);
            this.mKg.clear(), this.dKg.length = 0, this.cKg = 0;
            for (const a of t.DropPoolList) {
                var e, r = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropPoolById(a);
                r && (e = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("SpawnTimeInterval", r
                    .DropTimeInterval), e = {
                    PoolId: a,
                    LastSpawnTime: -1,
                    SpawnTimeInterval: e,
                    LastSpawnPosX: 0,
                    SpawnPosInterval: r.DropPosInterval,
                    AliasTable: DropCatchGameplayHelper_1.DropCatchGameplayHelper.BuildAliasTable(r
                        .DropItemList),
                    TimeRange: [r.TimeRange[0] * TimeUtil_1.TimeUtil.InverseMillisecond]
                }, 1 < r.TimeRange.length && e.TimeRange.push(e.TimeRange[0] + r.TimeRange[1] *
                    TimeUtil_1.TimeUtil.InverseMillisecond), this.hKg.set(a, e))
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87,
            "DropCatchGameplayDropItemMgr init failed, gameplayConfig is null")
    }
    OnTick(t) {
        this.fKg(t), this.gKg(), this.CKg(t)
    }
    gKg() {
        this.kEC.length = 0;
        var t, e, r = this.Context.GetGameplayTimeMgr()
            .GetTime();
        for ([t, e] of this.hKg) r < e.TimeRange[0] || (1 < e.TimeRange.length && r > e.TimeRange[1] ? this.kEC
            .push(t) : -1 === e.LastSpawnTime ? (this.pKg(e, !0), e.LastSpawnTime = r) : r - e
            .LastSpawnTime >= e.SpawnTimeInterval.GetFinalValue() * TimeUtil_1.TimeUtil
            .InverseMillisecond && (this.pKg(e, !1), e.LastSpawnTime = r));
        for (const i of this.kEC) this.hKg.delete(i)
    }
    pKg(t, e) {
        var r, i = DropCatchGameplayHelper_1.DropCatchGameplayHelper.SampleFromAliasTable(t.AliasTable); - 1 ===
            i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "随机到了空Item") : (i = this.xWt(i), (r =
                ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(i)) ? (r = r.Size[
                0] / 2, e = e ? this.WiC(t, r) : this.vKg(t.SpawnPosInterval, t.LastSpawnPosX, r), this
                .SpawnDropItem(i, e), t.LastSpawnPosX = e) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "DropCatch", 87, `SpawnFromPool failed, itemId ${i} not found in config`))
    }
    WiC(t, e) {
        t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropPoolById(t.PoolId);
        return t && t.DropInitPosX !== INVALID_SPAWN_POS_X ? t.DropInitPosX : MathUtils_1.MathUtils
            .GetRandomRange(this.Context.GetGameplayArea()
                .MinX + e, this.Context.GetGameplayArea()
                .MaxX - e)
    }
    vKg(t, e, r) {
        var i = this.Context.GetGameplayArea()
            .MinX + r,
            r = this.Context.GetGameplayArea()
            .MaxX - r - i;
        return ((e + MathUtils_1.MathUtils.GetRandomRange(-t, t) - i) % r + r) % r + i
    }
    async SpawnDropItem(t, e, r) {
        var i = this.lKg++,
            a = this.uKg.pop() ?? new DropCatchGameplayDropItem_1.DropCatchGameplayDropItem,
            o = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(t);
        o ? (await a.OnInit({
            InstanceId: i,
            ItemId: t,
            PosX: e,
            PosY: r ?? this.Context.GetGameplayArea()
                .MaxY + o.Size[1] / 2,
            Context: this.Context
        }), this._Kg.set(i, a)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87,
            "DropCatchGameplayDropItemMgr spawnDropItem failed, itemId is not found")
    }
    CKg(t) {
        for (const e of this._Kg.values()) e.OnTick(t)
    }
    RecycleDropItem(t) {
        this.Context.GetGameplayCollisionMgr()
            .RemoveCheckCollisionDropItemInstanceId(t);
        var e = this._Kg.get(t);
        e && (e.OnRecycle(), this.uKg.push(e), this._Kg.delete(t))
    }
    GetDropItem(t) {
        return this._Kg.get(t)
    }
    GetSpawnTimeIntervalAttrByPoolId(t) {
        return this.hKg.get(t)
            ?.SpawnTimeInterval
    }
    ConvertDropItem(t, e, r = 0) {
        this.mKg.set(this.cKg++, {
            SourceItemIds: new Set(t),
            TargetItemId: e,
            Duration: r * TimeUtil_1.TimeUtil.InverseMillisecond
        })
    }
    fKg(t) {
        if (0 !== this.mKg.size) {
            this.dKg.length = 0;
            for (var [e, r] of this.mKg) 0 < r.Duration && (r.Duration -= t, r.Duration <= 0) && this.dKg.push(
                e);
            for (const i of this.dKg) this.mKg.delete(i)
        }
    }
    xWt(t) {
        if (0 !== this.mKg.size)
            for (const e of this.mKg.values())
                if (e.SourceItemIds.has(t)) return e.TargetItemId;
        return t
    }
    GetDropPools() {
        return this.hKg
    }
    Destroy() {
        for (const t of this._Kg.values()) t.Destroy();
        for (const e of this.uKg) e.Destroy();
        this._Kg.clear(), this.uKg.length = 0, this.mKg.clear()
    }
}
exports.DropCatchGameplayDropItemMgr = DropCatchGameplayDropItemMgr;
//# sourceMappingURL=DropCatchGameplayDropItemMgr.js.map
