"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerMedalRuleView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
class WheelTowerMedalRuleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.F_C = void 0, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.AMo);
        var e = this.OpenParam;
        const i = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
        i && (e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigListByGroupId(e.GroupId)) &&
            0 !== e.length && (e = [...e].sort((e, i) => e.Target - i.Target)
                .map(e => ({
                    MedalId: e.Id,
                    IsCompleted: e.Target <= i.Progress
                })), this.F_C = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this
                    .GetItem(3)
                    .GetOwner(), () => new WheelTowerMedalRuleItem), await this.F_C.RefreshByDataAsync(e))
    }
}
exports.WheelTowerMedalRuleView = WheelTowerMedalRuleView;
class WheelTowerMedalRuleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    Refresh(e, i, t) {
        var r = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(e.MedalId);
        r && (this.SetTextureByPath(r.Icon, this.GetTexture(0)), this.GetText(1)
            ?.ShowTextNew(r.Desc), this.GetItem(2)
            ?.SetUIActive(e.IsCompleted), this.GetText(3)
            ?.SetUIActive(!e.IsCompleted))
    }
}
//# sourceMappingURL=WheelTowerMedalRuleView.js.map
