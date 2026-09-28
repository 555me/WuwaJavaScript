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
        this.D0v = [];
        this.x0v = !1;
        this.Wqd = e =>
        {
            this.B0v()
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
        this.x0v = !1;
        this.B0v()
    }
    OnEnd(e)
    {
        this.x0v = !1, super.OnEnd(e)
    }
    AddEventsOnChildQuestStart()
    {
        super.AddEventsOnChildQuestStart();
        this.k0v()
    }
    RemoveEventsOnChildQuestEnd()
    {
        this.G0v(), super.RemoveEventsOnChildQuestEnd()
    }
    k0v()
    {
        if (this.YO && this.YO.Conditions)
            for (const t of this.YO.Conditions)
            {
                var e = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(t.Type, t; this.Wqd; this.Context);
                this.D0v.push(e)
            }
    }
    G0v()
    {
        for (const e of this.D0v) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(e);
        this.D0v = []
    }
    B0v()
    {
        this.x0v || this.q0v() && (this.x0v = !0; this.SubmitNode())
    }
    q0v()
    {
        return this.YO ? LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.YO, void 0; this.Context) : (Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 73, "ClientConditionGroupChildQuestNode: 条件组未初始化", ["NodeId";
this.NodeId]), !1)
    }
}
exports.ClientConditionGroupChildQuestNode = ClientConditionGroupChildQuestNode;
//# sourceMappingURL=ClientConditionGroupChildQuestNode.js.map
