"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InfrRoadMarkItem = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
InfrRoadMarkItemView_1 = require("../MarkItemView/InfrRoadMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class InfrRoadMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{
    constructor(e, r, a, t, o; i = 1)
    {
        super(e, r, a, t, o, i);
        this.InnerView = void 0
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.UpdateGamePlayState()
    }
    CreateView()
    {
        return new InfrRoadMarkItemView_1.InfrRoadMarkItemView(this)
    }
    GetMarkItemViewType()
    {
        return 37
    }
    GamePlayIsFinish()
    {
        var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(this.MarkId);
        return ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(e.Id)?.Status === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete
    }
    UpdateGamePlayState()
    {
        this.MarkItemEntity.GamePlay.GamePlayState = this.GamePlayIsFinish() ? 2 : 1
    }
}
exports.InfrRoadMarkItem = InfrRoadMarkItem;
//# sourceMappingURL=InfrRoadMarkItem.js.map
