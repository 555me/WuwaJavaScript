"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineMarkItem = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
DollGrabMachineMarkItemView_1 = require("../MarkItemView/DollGrabMachineMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class DollGrabMachineMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{
    constructor(e, r, t, a, i; M = 1)
    {
        super(e, r, t, a, i, M)
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.UpdateGamePlayState()
    }
    CreateView()
    {
        return new DollGrabMachineMarkItemView_1.DollGrabMachineMarkItemView(this)
    }
    GetMarkItemViewType()
    {
        return 35
    }
    UpdateGamePlayState()
    {
        var e = this.GetEntityId();
        ModelManager_1.ModelManager.MapModel.IsMarkHideByServer(this.MapId, e) ? this.MarkItemEntity.GamePlay.GamePlayState = 3 : (e = ModelManager_1.ModelManager.DollGrabModel.IsDollGrabMachineDeliveryComplete(this.MapId, e); this.MarkItemEntity.GamePlay.GamePlayState = e ? 2 : 1)
    }
    GetEntityId()
    {
        return this.MarkConfig?.EntityConfigId ?? 0
    }
}
exports.DollGrabMachineMarkItem = DollGrabMachineMarkItem;
//# sourceMappingURL=DollGrabMachineMarkItem.js.map
