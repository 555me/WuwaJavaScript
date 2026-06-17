"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WaitSceneReferenceEntityPlaySequenceNode = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    TickBehaviorNode_1 = require("./TickBehaviorNode");
class WaitSceneReferenceEntityPlaySequenceNode extends TickBehaviorNode_1.TickBehaviorNode {
    constructor() {
        super(...arguments), this.wDe = 0, this.$Pe = "", this.YJc = !1, this.PXt = void 0
    }
    get CorrelativeEntities() {
        return this.PXt
    }
    OnCreate(e) {
        return !!super.OnCreate(e) && (e = e.Condition)
            .Type === IQuest_1.EChildQuest.WaitUntilLevelSequenceReachMark && (this.wDe = e.EntityId, this
                .PXt = [this.wDe], this.$Pe = e.Mark, !0)
    }
    OnStart(e) {
        super.OnStart(e), this.YJc = !1
    }
    OnTick(e) {
        var t;
        this.YJc || (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.wDe))
            ?.Entity?.Valid && t.Entity.IsInit && ((t = t.Entity.GetComponent(177)) ? t.IsPlayToMarkFinished(
                this.$Pe) && this.SubmitNode() : (this.RemoveTimer(), Log_1.Log.CheckError() && Log_1.Log
                .Error("GeneralLogicTree", 18,
                    "WaitSceneReferenceEntityPlaySequenceNode.OnTick:找不到实体身上的SceneItemReferenceComponent组件",
                    ["treeConfigId", this.TreeConfigId], ["nodeId", this.NodeId], ["pbDataId", this.wDe])))
    }
    OnAfterSubmit(e) {
        super.OnAfterSubmit(e), this.YJc = e
    }
}
exports.WaitSceneReferenceEntityPlaySequenceNode = WaitSceneReferenceEntityPlaySequenceNode;
//# sourceMappingURL=WaitSceneReferenceEntityPlaySequenceNode.js.map
