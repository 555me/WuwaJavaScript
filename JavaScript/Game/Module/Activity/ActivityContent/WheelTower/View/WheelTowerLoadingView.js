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
        super(...arguments), this.lqe = void 0, this.dzg = void 0, this.mzg = void 0, this.fzg = void 0, this
            .gzg = () => {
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
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpBtnActive(!1), this
            .dzg = new WheelTowerModeTitleItem_1.WheelTowerModeTitleItem, this.mzg =
            new WheelTowerLoadingBuffInfoPanel_1.WheelTowerLoadingBuffInfoPanel, this.fzg = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(3), this.gzg);
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff,
            o = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList,
            i = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            o = (await Promise.all([this.dzg.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.mzg.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.fzg.RefreshByDataAsync(o)]), this.fzg.GetLayoutItemList());
        const t = [];
        o.forEach(e => {
            e.SetUiActive(!1), t.push(e.RefreshRoleSkinAsync())
        }), await Promise.all(t), o.forEach(e => {
            e.SetUiActive(!0)
        }), this.dzg.Refresh(ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.mzg.Refresh(e,
            i)
    }
    UpdateProgressRate(e) {
        this.GetSprite(5)
            .SetFillAmount(e)
    }
    UpdateProgressValue(e) {
        this.SetTextProgressValue(6, e)
    }
}
exports.WheelTowerLoadingView = WheelTowerLoadingView;
//# sourceMappingURL=WheelTowerLoadingView.js.map
