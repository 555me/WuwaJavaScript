"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleNetController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../Core/Net/Net"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    REQUEST_TIME_GAP = 2e3;
class BattleNetController {
    static async RequestCaptureEntity(t) {
        var e = Time_1.Time.Now;
        if (e - this.C0r < REQUEST_TIME_GAP) return !1;
        this.C0r = e;
        var r, e = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t);
        return ModelManager_1.ModelManager.CreatureModel.GetEntity(e) ? ((r = Protocol_1.Aki.Protocol.ocs.create())
            .s5n = MathUtils_1.MathUtils.NumberToLong(e), !(!(r = await Net_1.Net.CallAsync(26158, r)) || 0 !==
                r.G9n && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 29, "幻象收复失败", ["ErrCode", r.G9n]), 1)
                )) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 29,
            "[CreatureController.RequestCaptureEntity] 请求幻象收复失败, Entity为空。", ["CreatureDataId", e], [
                "EntityId", t
            ]), !1)
    }
    static async RequestBatchCaptureEntity(e) {
        var t = Time_1.Time.Now;
        if (t - this.jku < REQUEST_TIME_GAP) return [];
        this.jku = t;
        var r = new Map,
            o = Protocol_1.Aki.Protocol.MBm.create();
        o.r6n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        for (const _ of e) {
            var a = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(_);
            ModelManager_1.ModelManager.CreatureModel.GetEntity(a) ? (r.set(a, _), o.BVn.push(MathUtils_1.MathUtils
                .NumberToLong(a))) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 96,
                "[CreatureController.RequestBatchCaptureEntity] 客户端 请求幻象收复失败, Entity为空。", ["CreatureDataId", a],
                ["entityIds", e])
        }
        var l = await Net_1.Net.CallAsync(25822, o),
            i = [];
        if (l && 0 === l.G9n)
            for (let t = 0; t < l?.BVn.length; t++) {
                var s, n = MathUtils_1.MathUtils.LongToNumber(l?.BVn[t]);
                r.has(n) && ((s = EntitySystem_1.EntitySystem.Get(r.get(n))) ? i.push(s.Id) : Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("World", 96,
                        "[CreatureController.RequestBatchCaptureEntity] 没找到幻象实体Id", ["ErrCode", l?.G9n], [
                            "upIds", e
                        ], ["downIds", l?.BVn], ["creatureDataId", n]))
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 96,
                "[CreatureController.RequestBatchCaptureEntity] 服务端 判定批量幻象收复失败", ["ErrCode", l?.G9n], ["upIds",
                    e
                ], ["downIds", l?.BVn]);
        return i
    }
    static async RequestBatchCollect(t) {
        if (Time_1.Time.Now - this.Mn0 < .5 * REQUEST_TIME_GAP) return [];
        this.Mn0 = Time_1.Time.Now;
        var e = Protocol_1.Aki.Protocol.Q$p.create();
        e.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner();
        for (const a of t) e.PSs.push(MathUtils_1.MathUtils.NumberToLong(a));
        var r = await Net_1.Net.CallAsync(28079, e),
            o = [];
        if (r && 0 === r.G9n)
            for (const l of r.PSs) o.push(MathUtils_1.MathUtils.LongToNumber(l));
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 96, "[RequestBatchCollect] 服务端 判定批量收集失败", ["ErrCode",
            r?.G9n
        ], ["upIds", t], ["downIds", r?.PSs]);
        return o
    }
}(exports.BattleNetController = BattleNetController)
.C0r = 0, BattleNetController.jku = 0, BattleNetController.Mn0 = 0;
//# sourceMappingURL=BattleNetController.js.map
