"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.DynamicFlowController = exports.FlowTriggerRange = exports.FlowRangeInfo = exports
    .CharacterDynamicFlowData = exports.DynamicFlowActorInfo = exports.DEFAULT_BUBBLE_LEAVE_HEIGHT = exports
    .DEFAULT_BUBBLE_LEAVE_RANGE = exports.DEFAULT_BUBBLE_ENTER_RANGE = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    DEFAULT_TYPE_PRIORITY = 1;
exports.DEFAULT_BUBBLE_ENTER_RANGE = 500, exports.DEFAULT_BUBBLE_LEAVE_RANGE = 1500, exports
    .DEFAULT_BUBBLE_LEAVE_HEIGHT = 3e3;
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
class FlowRangeInfo {
    constructor() {
        this.MinRadius = 0, this.MaxRadius = 0, this.MinHeight = 0, this.MaxHeight = 0
    }
}
exports.FlowRangeInfo = FlowRangeInfo;
class FlowTriggerRange {
    constructor() {
        this.InnerRange = void 0, this.OuterRange = void 0
    }
    IsInRangeInner(t) {
        return !!this.InnerRange?.IsInRange(t)
    }
    IsInRangeOuter(t) {
        return !!this.OuterRange?.IsInRange(t)
    }
    Init(t) {
        MathUtils_1.MathUtils.CommonTempVector.FromUeVector(t.GetLocation()), MathUtils_1.MathUtils
            .CommonTempRotator.FromUeRotator(t.GetRotation()
                .Rotator()), MathUtils_1.MathUtils.CommonTempVector2.Set(MathUtils_1.MathUtils.CommonTempRotator
                .Pitch, MathUtils_1.MathUtils.CommonTempRotator.Yaw, MathUtils_1.MathUtils.CommonTempRotator.Roll);
        var t = {
                Type: "Cylinder",
                Center: Vector_1.Vector.ZeroVectorProxy,
                Radius: exports.DEFAULT_BUBBLE_LEAVE_RANGE,
                Height: exports.DEFAULT_BUBBLE_LEAVE_HEIGHT
            },
            r = {
                Type: "Cylinder",
                Center: Vector_1.Vector.ZeroVectorProxy,
                Radius: exports.DEFAULT_BUBBLE_ENTER_RANGE,
                Height: exports.DEFAULT_BUBBLE_LEAVE_HEIGHT
            },
            e = {
                Pos: MathUtils_1.MathUtils.CommonTempVector,
                Rot: MathUtils_1.MathUtils.CommonTempVector2
            };
        this.OuterRange = new AiContollerLibrary_1.CylinderRangeEntityInfo(t, e), this.InnerRange =
            new AiContollerLibrary_1.CylinderRangeEntityInfo(r, e)
    }
    ResetRange(t) {
        var r = t.MinHeight || exports.DEFAULT_BUBBLE_LEAVE_HEIGHT,
            e = t.MaxHeight || exports.DEFAULT_BUBBLE_LEAVE_HEIGHT;
        this.InnerRange && (this.InnerRange.HalfHeight = r / 2, this.InnerRange.Radius = t.MinRadius), this
            .OuterRange && (this.OuterRange.HalfHeight = e / 2, this.OuterRange.Radius = t.MaxRadius)
    }
    ClearObject() {
        return this.InnerRange = void 0, !(this.OuterRange = void 0)
    }
}
exports.FlowTriggerRange = FlowTriggerRange;
class DynamicFlowController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.jYo(), Net_1.Net.Register(19915, DynamicFlowController.WYo), Net_1.Net.Register(19899,
                DynamicFlowController.KYo), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(19915), Net_1.Net.UnRegister(19899), !0
        }
        static jYo() {
            this.DynamicFlowTypePriority.set(1, 5), this.DynamicFlowTypePriority.set(2, 20), this
                .DynamicFlowTypePriority.set(3, 20), this.DynamicFlowTypePriority.set(4, 20)
        }
        static CreateCharacterFlowData(t) {
            var r = new CharacterDynamicFlowData,
                e = new DynamicFlowActorInfo;
            return e.PbDataId = t.EntityIds.length ? t.EntityIds[0] : 0, r.MasterInfo = e, r.BubbleData = t, r
                .Type = 3, r
        }
        static CreateCharacterFlowDataForMasterCreatureId(t, r) {
            var e = new CharacterDynamicFlowData,
                o = new DynamicFlowActorInfo;
            return o.CreatureId = t, e.MasterInfo = o, e.BubbleData = r, e.Type = 3, e
        }
        static AddDynamicFlow(t) {
            if (!t?.BubbleData) return !1;
            var r, e = this.GetDynamicFlowPriority(t.Type);
            for (const i of t.BubbleData.EntityIds)
                if (this.PbDataIdFlowActors.has(i)) {
                    var o = this.GetDynamicFlowByActorPbDataId(i);
                    if (e <= this.GetDynamicFlowPriority(o.Type)) return !1
                } return !!t.MasterInfo?.IsValid() && ((r = this.GetFlowActorEntityHandle(t.MasterInfo))
                ?.Entity?.IsInit && (r.Entity?.GetComponent(34))
                ?.PlayDynamicFlowBegin(t), this.UpdateDynamicFlowCache(t, !0), !0)
        }
        static RemoveDynamicFlow(t) {
            var r, t = this.GetMasterActorInfoByActorInfo(t);
            return !!t && !!(r = this.GetDynamicFlowByMasterActorInfo(t)) && ((t = this.GetFlowActorEntityHandle(t))
                ?.Entity?.IsInit && (t.Entity?.GetComponent(34))
                ?.PlayDynamicFlowEnd(), this.UpdateDynamicFlowCache(r, !1), !0)
        }
        static UpdateDynamicFlowCache(t, r) {
            var e = t.MasterInfo;
            if (r) {
                e.PbDataId && (this.PbDataIdFlowDataMap.set(e.PbDataId, t), this.PbDataIdFlowActors.set(e.PbDataId,
                    e)), e.CreatureId && (this.CreatureIdFlowDataMap.set(e.CreatureId, t), this
                    .CreatureIdFlowActors.set(e.CreatureId, e));
                for (const o of t.BubbleData.EntityIds) this.PbDataIdFlowActors.set(o, e);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "添加动态冒泡", ["PbDataId", e.PbDataId], [
                    "CreatureId", e.CreatureId
                ], ["Type", t.Type], ["FlowName", t.BubbleData.Flow.FlowListName])
            } else {
                for (const i of t.BubbleData.EntityIds) this.PbDataIdFlowActors.delete(i);
                this.PbDataIdFlowDataMap.delete(e.PbDataId), this.PbDataIdFlowActors.delete(e.PbDataId), this
                    .CreatureIdFlowDataMap.delete(e.CreatureId), this.CreatureIdFlowActors.delete(e.CreatureId),
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "移除动态冒泡", ["PbDataId", e.PbDataId], [
                        "CreatureId", e.CreatureId
                    ], ["Type", t.Type], ["FlowName", t.BubbleData.Flow.FlowListName])
            }
        }
        static GetFlowActorEntityHandle(r) {
            if (r) {
                let t = void 0;
                return t = !(t = !t && r.PbDataId ? ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(r
                    .PbDataId) : t) && r.CreatureId ? ModelManager_1.ModelManager.CreatureModel?.GetEntity(r
                    .CreatureId) : t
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
            if (t?.IsValid()) return t.PbDataId && this.PbDataIdFlowActors.has(t.PbDataId) ? this.PbDataIdFlowActors
                .get(t.PbDataId) : t.CreatureId && this.CreatureIdFlowActors.has(t.CreatureId) ? this
                .CreatureIdFlowActors.get(t.CreatureId) : void 0
        }
        static GetDynamicFlowByActorInfo(t) {
            t = this.GetMasterActorInfoByActorInfo(t);
            if (t?.IsValid()) return this.GetDynamicFlowByMasterActorInfo(t)
        }
        static GetDynamicFlowByMasterActorInfo(t) {
            if (t.IsValid()) return t.PbDataId && this.PbDataIdFlowDataMap.has(t.PbDataId) ? this
                .PbDataIdFlowDataMap.get(t.PbDataId) : t.CreatureId && this.CreatureIdFlowDataMap.has(t
                    .CreatureId) ? this.CreatureIdFlowDataMap.get(t.CreatureId) : void 0
        }
        static GetDynamicFlowPriority(t) {
            return t && this.DynamicFlowTypePriority.has(t) ? this.DynamicFlowTypePriority.get(t) :
                DEFAULT_TYPE_PRIORITY
        }
        static GetRangeInfoFromConfig(t, r, e) {
            var o = new FlowRangeInfo;
            return o.MinRadius = t, o.MaxRadius = r, o.MinHeight = 0, o.MaxHeight = 0, e && (o.MinRadius = e
                .InnerConfig.Radius, o.MaxRadius = e.OuterConfig.Radius, o.MinHeight = e.InnerConfig.Height, o
                .MaxHeight = e.OuterConfig.Height), o
        }
    }(exports.DynamicFlowController = DynamicFlowController)
    .PbDataIdFlowDataMap = new Map, DynamicFlowController.CreatureIdFlowDataMap = new Map, DynamicFlowController
    .PbDataIdFlowActors = new Map, DynamicFlowController.CreatureIdFlowActors = new Map, DynamicFlowController
    .DynamicFlowTypePriority = new Map, DynamicFlowController.WYo = t => {
        var r = ConfigManager_1.ConfigManager.BubbleConfig.GetBubbleData(t.LIs),
            t = MathUtils_1.MathUtils.LongToNumber(t.F4n);
        r && (t = r.EntityIds.length ? DynamicFlowController.CreateCharacterFlowData(r) : DynamicFlowController
            .CreateCharacterFlowDataForMasterCreatureId(t, r), DynamicFlowController.AddDynamicFlow(t))
    }, DynamicFlowController.KYo = t => {
        var r, e = ConfigManager_1.ConfigManager.BubbleConfig.GetBubbleData(t.LIs),
            t = MathUtils_1.MathUtils.LongToNumber(t.F4n);
        e && (r = new DynamicFlowActorInfo, e.EntityIds.length ? r.PbDataId = e.EntityIds[0] : r.CreatureId = t,
            DynamicFlowController.RemoveDynamicFlow(r))
    };
//# sourceMappingURL=DynamicFlowController.js.map
