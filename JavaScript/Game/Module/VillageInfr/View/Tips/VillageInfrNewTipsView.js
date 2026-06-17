"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrNewTipsView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VillageInfrNewTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.DOt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.DOt = new SmallItemGrid_1.SmallItemGrid, await this.DOt.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnStart() {
        var e, i = this.OpenParam,
            i = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(i),
            t = i.Requirement.keys()
            .next()
            .value;
        void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品id!"), this
            .CloseMe()) : void 0 === (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t)) ?
            (Log_1.Log.CheckError() && Log_1.Log.Error("Item", 8, "新物品提示错误, 没有物品配置!", ["itemId", t]), this
                .CloseMe()) : (this.DOt.Apply({
                Type: 4,
                Data: t,
                ItemConfigId: t
            }), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "VillageInfr_Tips_Itemsatisfies",
                new LguiUtil_1.TableTextArgNew(e.Name)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                3), "VillageInfr_Tips_Deliverytips", new LguiUtil_1.TableTextArgNew(i.Name)))
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.ItemModel.LastCloseTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
    OnFinishShow() {
        this.CloseMe()
    }
}
exports.VillageInfrNewTipsView = VillageInfrNewTipsView;
//# sourceMappingURL=VillageInfrNewTipsView.js.map
