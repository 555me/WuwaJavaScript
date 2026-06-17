"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AtomicProcessBehaviorNode = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    AsyncTask_1 = require("../../../../World/Task/AsyncTask"),
    TaskSystem_1 = require("../../../../World/Task/TaskSystem"),
    ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class AtomicProcessBehaviorNode extends ChildQuestNodeBase_1.ChildQuestNodeBase {
    constructor() {
        super(...arguments), this.DOm = () => {
            this.SubmitNode()
        }
    }
    get CorrelativeEntities() {}
    OnCreate(e) {
        return !!super.OnCreate(e) && e.Condition.Type === IQuest_1.EChildQuest.AtomicProcess
    }
    OnStart(e) {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLevelFlowFinished, this.DOm),
            ControllerHolder_1.ControllerHolder.LevelFlowController.InitTaskTreeInfo(this.TreeIncId, this
                .NodeId), ControllerHolder_1.ControllerHolder.LevelFlowController.StartLevelFlow()
    }
    OnEnd(e) {
        e ? EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLevelFlowFinished, this.DOm) : this
        .Vvg()
    }
    Vvg() {
        var e;
        ModelManager_1.ModelManager.LevelFlowModel.IsEnd || (e = new AsyncTask_1.AsyncTask(
            "LevelFlowPrepareRollback", async () => {
                const r = new CustomPromise_1.CustomPromise;
                return ModelManager_1.ModelManager.LevelFlowModel.RollBackLevelFlow(e => {
                    r.SetResult()
                }), await r.Promise, !0
            }), TaskSystem_1.TaskSystem.AddTask(e))
    }
}
exports.AtomicProcessBehaviorNode = AtomicProcessBehaviorNode;
//# sourceMappingURL=AtomicProcessBehaviorNode.js.map
