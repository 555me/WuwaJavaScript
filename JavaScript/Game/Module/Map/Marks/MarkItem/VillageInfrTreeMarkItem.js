"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VillageInfrTreeMarkItem = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
VillageInfrTreeMarkItemView_1 = require("../MarkItemView/VillageInfrTreeMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class VillageInfrTreeMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{
    constructor(e, r, t, a, i; n = 1)
    {
        super(e, r, t, a, i, n);
        this.InnerView = void 0
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.UpdateGamePlayState()
    }
    get IconPath()
    {
        return this.IsLocked ? this.MarkConfig.LockMarkPic : this.MarkConfig.UnlockMarkPic
    }
    set IconPath(e)
    {}
    CreateView()
    {
        return new VillageInfrTreeMarkItemView_1.VillageInfrTreeMarkItemView(this)
    }
    GetMarkItemViewType()
    {
        return 36
    }
    GamePlayIsFinish()
    {
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeConfigByMarkId(this.MarkId);
        return ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(e.Id)?.Status === Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete
    }
    UpdateGamePlayState()
    {
        this.MarkItemEntity.GamePlay.GamePlayState = this.GamePlayIsFinish() ? 2 : 1
    }
}
exports.VillageInfrTreeMarkItem = VillageInfrTreeMarkItem;
//# sourceMappingURL=VillageInfrTreeMarkItem.js.map
