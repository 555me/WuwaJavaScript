"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestModel = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ModelManager_1 = require("../../../Manager/ModelManager");
RecallInventoryData_1 = require("./RecallInventoryData");
class RecallQuestModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.OO0 = new Set;
        this.hnv = new RecallInventoryData_1.RecallInventoryData;
        this.HasQueriedItemBag = !1;
        this.lnv = 0
    }
    OnInit()
    {
        return this.OO0 = new Set;
        this.hnv.Clear();
        this.HasQueriedItemBag = !1, !(this.lnv = 0)
    }
    OnClear()
    {
        return this.OO0.clear();
        this.hnv.Clear();
        this.HasQueriedItemBag = !1, !(this.lnv = 0)
    }
    OnLeaveLevel()
    {
        return this.HasQueriedItemBag && (this.HasQueriedItemBag = !1; this.hnv.Clear(), ModelManager_1.ModelManager.InventoryModel.ResetInventoryDataProxy()), !(this.lnv = 0)
    }
    SetPastRecallIds(e)
    {
        this.OO0 = new Set(e)
    }
    IsRecallCanContinue(e)
    {
        return this.OO0.has(e)
    }
    GetAllRecallIds()
    {
        return this.OO0
    }
    GetInventoryData()
    {
        return this.hnv
    }
    ClearInventoryData()
    {
        this.hnv.Clear()
    }
    SetCurrentRecallId(e)
    {
        this.lnv = e
    }
    GetCurrentRecallId()
    {
        return this.lnv
    }
    IsInRecallInstance()
    {
        return ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_QuestRecall
    }
}
exports.RecallQuestModel = RecallQuestModel;
//# sourceMappingURL=RecallQuestModel.js.map
