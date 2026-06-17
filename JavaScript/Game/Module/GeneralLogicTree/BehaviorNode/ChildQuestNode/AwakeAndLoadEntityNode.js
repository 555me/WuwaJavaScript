"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AwakeAndLoadEntityNode = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GeneralLogicTreeController_1 = require("../../GeneralLogicTreeController"),
    TickBehaviorNode_1 = require("./TickBehaviorNode");
class AwakeAndLoadEntityNode extends TickBehaviorNode_1.TickBehaviorNode {
    constructor() {
        super(...arguments), this.fLe = void 0, this.GAc = 0, this.pzd = !1, this.lQa = e => {
            this.GAc = e ? 2 : 0
        }
    }
    OnCreate(e) {
        return !!super.OnCreate(e) && (e = e.Condition)
            .Type === IQuest_1.EChildQuest.AwakeAndLoadEntity && (this.fLe = e.EntityIds, this.IntervalTime =
                1e3, this.pzd = e.IsWaitForShow ?? !1, !0)
    }
    OnTick() {
        if (0 === this.GAc) {
            if (this.fLe && 0 !== this.fLe.length)
                for (const i of this.fLe)
                    if (ModelManager_1.ModelManager.CreatureModel.GetEntityData(i)) {
                        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
                        if (e) {
                            if (!e.IsInit) return;
                            var t = e.Entity.GetComponent(170);
                            if (t && !t.LoadingBaseConfigFinish) return;
                            t = e.Entity.GetComponent(218);
                            if (this.pzd && t && !t.GetIsSceneInteractionLoadCompleted()) return
                        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 18,
                            "GeneralLogicTree.AwakeAndLoadEntityNode AOI范围外的实体", ["TreeConfigId", this
                                .TreeConfigId
                            ], ["NodeId", this.NodeId], ["pbDataId", i])
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 18,
                        "GeneralLogicTree.AwakeAndLoadEntityNode 找不到实体配置", ["entityId", i]);
            this._Qa()
        }
    }
    _Qa() {
        this.Blackboard.ContainTag(6) || this.Blackboard.IsSuspend() || (this.uQa(),
            GeneralLogicTreeController_1.GeneralLogicTreeController.RequestSubmitAwakeAndLoadEntityNode(this
                .Context, this.lQa))
    }
    uQa() {
        this.GAc = 1
    }
}
exports.AwakeAndLoadEntityNode = AwakeAndLoadEntityNode;
//# sourceMappingURL=AwakeAndLoadEntityNode.js.map
