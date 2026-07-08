"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ClientConditionGroupChildQuestNode = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
LevelGeneralController_1 = require("../../../../LevelGamePlay/LevelGeneralController");
LevelListenerCenter_1 = require("../../../../LevelGamePlay/LevelListeners/LevelListenerCenter");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class ClientConditionGroupChildQuestNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{
    constructor()
    {
        super(...arguments);
        this.YO = void 0;
        this.N1v = [];
        this.V1v = !1;
        this.Wqd = e =>
        {
            this.H1v()
        }
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {
        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.CheckClientConditionGroup && (this.YO = e.Condition, !0)
    }
    OnStart(e)
    {
        super.OnStart(e);
        this.V1v = !1;
        this.H1v()
    }
    OnEnd(e)
    {
        this.V1v = !1, super.OnEnd(e)
    }
    AddEventsOnChildQuestStart()
    {
        super.AddEventsOnChildQuestStart();
        this.j1v()
    }
    RemoveEventsOnChildQuestEnd()
    {
        this.$1v(), super.RemoveEventsOnChildQuestEnd()
    }
    j1v()
    {
        if (this.YO && this.YO.Conditions)
            for (const t of this.YO.Conditions)
            {
                var e = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(t.Type, t; this.Wqd; this.Context);
                this.N1v.push(e)
            }
    }
    $1v()
    {
        for (const e of this.N1v) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(e);
        this.N1v = []
    }
    H1v()
    {
        this.V1v || this.W1v() && (this.V1v = !0; this.SubmitNode())
    }
    W1v()
    {
        return this.YO ? LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.YO, void 0; this.Context) : (Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 72, "ClientConditionGroupChildQuestNode: 条件组未初始化", ["NodeId";
this.NodeId]), !1)
    }
}
exports.ClientConditionGroupChildQuestNode = ClientConditionGroupChildQuestNode;
//# sourceMappingURL=ClientConditionGroupChildQuestNode.js.map
