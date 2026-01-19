"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DynamicFlowController = exports.CharacterDynamicFlowData = exports.DynamicFlowActorInfo = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    DEFAULT_TYPE_PRIORITY = 1;
class DynamicFlowActorInfo {
    constructor() {
        this.CreatureId = 0, this.PbDataId = 0
    }
    IsValid() {
        return !!this.CreatureId || !!this.PbDataId
    }
}
exports.DynamicFlowActorInfo = DynamicFlowActorInfo;
class CharacterDynamicFlowData {
    constructor() {
        this.MasterInfo = void 0, this.BubbleData = void 0, this.Type = void 0, this.Callback = void 0
    }
}
exports.CharacterDynamicFlowData = CharacterDynamicFlowData;
class DynamicFlowController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.jYo(), Net_1.Net.Register(19915, DynamicFlowController.WYo), Net_1.Net.Register(19899, DynamicFlowController.KYo), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(19915), Net_1.Net.UnRegister(19899), !0
    }
    static jYo() {
        this.DynamicFlowTypePriority.set(1, 5), this.DynamicFlowTypePriority.set(2, 20), this.DynamicFlowTypePriority.set(3, 20), this.DynamicFlowTypePriority.set(4, 20)
    }
    static CreateCharacterFlowData(t) {
        var r = new CharacterDynamicFlowData,
            o = new DynamicFlowActorInfo;
        return o.PbDataId = t.EntityIds.length ? t.EntityIds[0] : 0, r.MasterInfo = o, r.BubbleData = t, r.Type = 3, r
    }
    static CreateCharacterFlowDataForMasterCreatureId(t, r) {
        var o = new CharacterDynamicFlowData,
            a = new DynamicFlowActorInfo;
        return a.CreatureId = t, o.MasterInfo = a, o.BubbleData = r, o.Type = 3, o
    }
    static AddDynamicFlow(t) {
        if (!t?.BubbleData) return !1;
        var r, o = this.GetDynamicFlowPriority(t.Type);
        for (const e of t.BubbleData.EntityIds)
            if (this.PbDataIdFlowActors.has(e)) {
                var a = this.GetDynamicFlowByActorPbDataId(e);
                if (o <= this.GetDynamicFlowPriority(a.Type)) return !1
            } return !!t.MasterInfo?.IsValid() && ((r = this.GetFlowActorEntityHandle(t.MasterInfo))?.Entity?.IsInit && (r.Entity?.GetComponent(31))?.PlayDynamicFlowBegin(t), this.UpdateDynamicFlowCache(t, !0), !0)
    }
    static RemoveDynamicFlow(t) {
        var r, t = this.GetMasterActorInfoByActorInfo(t);
        return !!t && !!(r = this.GetDynamicFlowByMasterActorInfo(t)) && ((t = this.GetFlowActorEntityHandle(t))?.Entity?.IsInit && (t.Entity?.GetComponent(31))?.PlayDynamicFlowEnd(), this.UpdateDynamicFlowCache(r, !1), !0)
    }
    static UpdateDynamicFlowCache(t, r) {
        var o = t.MasterInfo;
        if (r) {
            o.PbDataId && (this.PbDataIdFlowDataMap.set(o.PbDataId, t), this.PbDataIdFlowActors.set(o.PbDataId, o)), o.CreatureId && (this.CreatureIdFlowDataMap.set(o.CreatureId, t), this.CreatureIdFlowActors.set(o.CreatureId, o));
            for (const a of t.BubbleData.EntityIds) this.PbDataIdFlowActors.set(a, o);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "添加动态冒泡", ["PbDataId", o.PbDataId], ["CreatureId", o.CreatureId], ["Type", t.Type], ["FlowName", t.BubbleData.Flow.FlowListName])
        } else {
            for (const e of t.BubbleData.EntityIds) this.PbDataIdFlowActors.delete(e);
            this.PbDataIdFlowDataMap.delete(o.PbDataId), this.PbDataIdFlowActors.delete(o.PbDataId), this.CreatureIdFlowDataMap.delete(o.CreatureId), this.CreatureIdFlowActors.delete(o.CreatureId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "移除动态冒泡", ["PbDataId", o.PbDataId], ["CreatureId", o.CreatureId], ["Type", t.Type], ["FlowName", t.BubbleData.Flow.FlowListName])
        }
    }
    static GetFlowActorEntityHandle(r) {
        if (r) {
            let t = void 0;
            return t = !(t = !t && r.PbDataId ? ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(r.PbDataId) : t) && r.CreatureId ? ModelManager_1.ModelManager.CreatureModel?.GetEntity(r.CreatureId) : t
        }
    }
    static GetDynamicFlowByActorPbDataId(t) {
        t = this.PbDataIdFlowActors.get(t);
        if (t) return this.GetDynamicFlowByMasterActorInfo(t)
    }
    static GetDynamicFlowByMasterActorPbDataId(t) {
        if (t) return this.PbDataIdFlowDataMap.get(t)
    }
    static GetMasterActorInfoByActorInfo(t) {
        if (t?.IsValid()) return t.PbDataId && this.PbDataIdFlowActors.has(t.PbDataId) ? this.PbDataIdFlowActors.get(t.PbDataId) : t.CreatureId && this.CreatureIdFlowActors.has(t.CreatureId) ? this.CreatureIdFlowActors.get(t.CreatureId) : void 0
    }
    static GetDynamicFlowByActorInfo(t) {
        t = this.GetMasterActorInfoByActorInfo(t);
        if (t?.IsValid()) return this.GetDynamicFlowByMasterActorInfo(t)
    }
    static GetDynamicFlowByMasterActorInfo(t) {
        if (t.IsValid()) return t.PbDataId && this.PbDataIdFlowDataMap.has(t.PbDataId) ? this.PbDataIdFlowDataMap.get(t.PbDataId) : t.CreatureId && this.CreatureIdFlowDataMap.has(t.CreatureId) ? this.CreatureIdFlowDataMap.get(t.CreatureId) : void 0
    }
    static GetDynamicFlowPriority(t) {
        return t && this.DynamicFlowTypePriority.has(t) ? this.DynamicFlowTypePriority.get(t) : DEFAULT_TYPE_PRIORITY
    }
}(exports.DynamicFlowController = DynamicFlowController).PbDataIdFlowDataMap = new Map, DynamicFlowController.CreatureIdFlowDataMap = new Map, DynamicFlowController.PbDataIdFlowActors = new Map, DynamicFlowController.CreatureIdFlowActors = new Map, DynamicFlowController.DynamicFlowTypePriority = new Map, DynamicFlowController.WYo = t => {
    var r = ConfigManager_1.ConfigManager.BubbleConfig.GetBubbleData(t.LIs),
        t = MathUtils_1.MathUtils.LongToNumber(t.F4n);
    r && (t = r.EntityIds.length ? DynamicFlowController.CreateCharacterFlowData(r) : DynamicFlowController.CreateCharacterFlowDataForMasterCreatureId(t, r), DynamicFlowController.AddDynamicFlow(t))
}, DynamicFlowController.KYo = t => {
    var r, o = ConfigManager_1.ConfigManager.BubbleConfig.GetBubbleData(t.LIs),
        t = MathUtils_1.MathUtils.LongToNumber(t.F4n);
    o && (r = new DynamicFlowActorInfo, o.EntityIds.length ? r.PbDataId = o.EntityIds[0] : r.CreatureId = t, DynamicFlowController.RemoveDynamicFlow(r))
};
//# sourceMappingURL=DynamicFlowController.js.map