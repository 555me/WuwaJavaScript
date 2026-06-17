"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EntityPhotoBehaviorNode = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class EntityPhotoBehaviorNode extends ChildQuestNodeBase_1.ChildQuestNodeBase {
    constructor() {
        super(...arguments), this.TakePlace = void 0, this.TakeTime = void 0, this.TakeTargetArray = [], this
            .OverrideConfig = void 0
    }
    IsOverrideConfig() {
        return void 0 !== this.OverrideConfig
    }
    get RangeEntity() {
        var e = this.OverrideConfig?.PosCondition?.RangeEntity ?? this.TakePlace?.RangeEntity;
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Photo", 26, "拍照节点未配置坐标", ["TreeId",
            this.InnerTreeConfigId
        ], ["NodeId", this.InnerNodeId]), 0) : e
    }
    get CorrelativeEntities() {}
    OnCreate(e) {
        return !!super.OnCreate(e) && ((e = e.Condition)
            .Type === IQuest_1.EChildQuest.TakePhoto ? (this.TakeTime = e.TimeCondition, this.TakePlace = e
                .PosCondition, this.TakeTargetArray = e.PhotoTargets, !0) : e.Type === IQuest_1.EChildQuest
            .TakePhoto2 && (this.OverrideConfig = e, !0))
    }
    UseSubmitNode() {
        this.SubmitNode()
    }
    OnStart(e) {
        super.OnStart(e)
    }
    OnEnd(e) {
        super.OnEnd(e)
    }
    OnDestroy() {
        super.OnDestroy()
    }
    GetDungeonId() {
        return this.Blackboard?.DungeonId
    }
}
exports.EntityPhotoBehaviorNode = EntityPhotoBehaviorNode;
//# sourceMappingURL=EntityPhotoBehaviorNode.js.map
