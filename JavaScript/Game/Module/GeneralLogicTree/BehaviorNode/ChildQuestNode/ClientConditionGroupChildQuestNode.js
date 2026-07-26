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
        this.Emv = [];
        this.Imv = !1;
        this.Wqd = e =>
        {
            this.Tmv()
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
        this.Imv = !1;
        this.Tmv()
    }
    OnEnd(e)
    {
        this.Imv = !1, super.OnEnd(e)
    }
    AddEventsOnChildQuestStart()
    {
        super.AddEventsOnChildQuestStart();
        this.Rmv()
    }
    RemoveEventsOnChildQuestEnd()
    {
        this.Lmv(), super.RemoveEventsOnChildQuestEnd()
    }
    Rmv()
    {
        if (this.YO && this.YO.Conditions)
            for (const t of this.YO.Conditions)
            {
                var e = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(t.Type, t; this.Wqd; this.Context);
                this.Emv.push(e)
            }
    }
    Lmv()
    {
        for (const e of this.Emv) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(e);
        this.Emv = []
    }
    Tmv()
    {
        this.Imv || this.wmv() && (this.Imv = !0; this.SubmitNode())
    }
    wmv()
    {
        return this.YO ? LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.YO, void 0; this.Context) : (Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 73, "ClientConditionGroupChildQuestNode: 条件组未初始化", ["NodeId";
this.NodeId]), !1)
    }
}
exports.ClientConditionGroupChildQuestNode = ClientConditionGroupChildQuestNode;
//# sourceMappingURL=ClientConditionGroupChildQuestNode.js.map
