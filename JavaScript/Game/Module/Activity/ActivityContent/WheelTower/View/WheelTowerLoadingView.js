"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerLoadingView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LoadingViewBase_1 = require("../../../../Loading/View/LoadingViewBase"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    WheelTowerLoadingBuffInfoPanel_1 = require("../Component/Loading/WheelTowerLoadingBuffInfoPanel"),
    WheelTowerLoadingTeamRoleItem_1 = require("../Component/Loading/WheelTowerLoadingTeamRoleItem"),
    WheelTowerModeTitleItem_1 = require("../Component/WheelTowerModeTitleItem");
class WheelTowerLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.rJg = void 0, this.oJg = void 0, this.nJg = void 0, this.sJg = () => {
            return new WheelTowerLoadingTeamRoleItem_1.WheelTowerLoadingTeamRoleItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpBtnActive(!1), this.rJg = new WheelTowerModeTitleItem_1.WheelTowerModeTitleItem, this.oJg = new WheelTowerLoadingBuffInfoPanel_1.WheelTowerLoadingBuffInfoPanel, this.nJg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.sJg);
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff,
            o = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList,
            i = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            o = (await Promise.all([this.rJg.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.oJg.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.nJg.RefreshByDataAsync(o)]), this.nJg.GetLayoutItemList());
        const t = [];
        o.forEach(e => {
            e.SetUiActive(!1), t.push(e.RefreshRoleSkinAsync())
        }), await Promise.all(t), o.forEach(e => {
            e.SetUiActive(!0)
        }), this.rJg.Refresh(ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.oJg.Refresh(e, i)
    }
    UpdateProgressRate(e) {
        this.GetSprite(5).SetFillAmount(e)
    }
    UpdateProgressValue(e) {
        this.SetTextProgressValue(6, e)
    }
}
exports.WheelTowerLoadingView = WheelTowerLoadingView;
//# sourceMappingURL=WheelTowerLoadingView.js.map