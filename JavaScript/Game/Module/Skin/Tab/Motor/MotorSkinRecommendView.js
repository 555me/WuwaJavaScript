"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorSkinRecommendView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    MotorSkinRecommendItem_1 = require("./MotorSkinRecommendItem");
class MotorSkinRecommendView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.s2g = void 0, this.A6i = void 0, this.t3i = () => {
            this.Og()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.ExtraParams,
            i = (this.A6i = ModelManager_1.ModelManager.PayShopModel.GetRecommendDataById(e), ModelManager_1
                .ModelManager.PayGiftModel.GetPayShopGoodsById(this.A6i.RecommendId)),
            i = (i || Log_1.Log.CheckError() && Log_1.Log.Error("Shop", 5, "PayGiftData is null", ["id", e]),
                this.A6i.PrefabPath),
            e = [];
        this.s2g = new MotorSkinRecommendItem_1.MotorSkinItemContent, e.push(this.s2g.CreateByResourceIdAsync(
                i)), await Promise.all(e), this.s2g.SetUiActive(!0), this.s2g.GetOriginalItem()
            .SetUIParent(this.GetItem(0))
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess, this.t3i)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess, this.t3i)
    }
    OnBeforeShow() {
        this.Og(), (this.GetTabBehavior(UiTabSequence_1.UiTabSequence)
                ?.GetLevelSequencePlayer())
            .PlayLevelSequenceByName("Start")
    }
    Og() {
        this.s2g.Refresh(this.A6i.Id)
    }
}
exports.MotorSkinRecommendView = MotorSkinRecommendView;
//# sourceMappingURL=MotorSkinRecommendView.js.map
