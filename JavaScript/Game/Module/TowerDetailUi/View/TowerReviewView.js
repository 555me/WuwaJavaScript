"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerReviewView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TowerQuickPassById_1 = require("../../../../Core/Define/ConfigQuery/TowerQuickPassById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    TowerData_1 = require("../TowerData"),
    TowerReviewItem_1 = require("./TowerReviewItem");
class TowerReviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ucc = void 0, this.HDo = void 0, this.rZc = !1, this.sbi = () => {
            return new TowerReviewItem_1.TowerReviewItem
        }, this.L3e = () => {
            ModelManager_1.ModelManager.TowerModel.ClearHandleData(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.ucc = new ButtonItem_1.ButtonItem, await this.ucc.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.ucc.SetFunction(this.L3e)
    }
    OnStart() {
        this.HDo = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.sbi), this.Og()
    }
    OnBeforeDestroy() {
        this.HDo = void 0, this.rZc && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnTowerReviewGoToReward)
    }
    Og() {
        var e = TowerData_1.VARIATION_RISK_DIFFICULTY,
            i = ModelManager_1.ModelManager.TowerModel.GetDifficultyAllAreaFirstFloor(e, !0);
        if (i) {
            this.HDo.RefreshByData(i), this.GetText(2)
                .SetText(ModelManager_1.ModelManager.TowerModel.GetDifficultyMaxStars(e, !0) + "/" +
                    ModelManager_1.ModelManager.TowerModel.GetDifficultyAllStars(e, !0)), this.rZc = !1;
            for (const r of ModelManager_1.ModelManager.TowerModel.GetDifficultyAllFloor(e)) {
                var t = ModelManager_1.ModelManager.TowerModel.GetFloorData(r);
                if (t && t.IsQuickPass) {
                    this.rZc = !0;
                    break
                }
            }
            this.GetText(3)
                .SetUIActive(this.rZc), this.rZc && (i = ModelManager_1.ModelManager.TowerModel.QuickPassId, (
                        e = TowerQuickPassById_1.configTowerQuickPassById.GetConfig(i)) ? LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(3), e.TipText) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "CycleTower", 43, "TowerReviewView: QuickPass config not found", ["QuickPassId", i]));
            e = this.rZc ? "CycleTowerReward" : "CycleTowerConfirm";
            this.ucc.SetLocalTextNew(e)
        }
    }
}
exports.TowerReviewView = TowerReviewView;
//# sourceMappingURL=TowerReviewView.js.map
