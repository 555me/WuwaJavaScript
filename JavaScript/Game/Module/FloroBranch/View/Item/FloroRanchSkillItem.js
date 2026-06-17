"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSkillItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchSkillItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ActivityDataType = 0, this.Fr = () => {
            var e;
            ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ActivityDataType)
                .HasUnFinishedSubIns() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "Farm_SkillBlock") : (e = {
                    CanSelect: !0,
                    ActivityDataType: this.ActivityDataType
                }, UiManager_1.UiManager.OpenView("FloroRanchSkillView", e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.Fr]
        ]
    }
    Refresh(e) {
        this.GetTexture(0)
            ?.SetUIActive(0 !== e), this.GetSprite(1)
            ?.SetUIActive(0 !== e), this.GetSprite(3)
            ?.SetUIActive(0 === e), this.RefreshRedDot(), 0 === e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), "FloroRanchSelectSkill") : (e = ModelManager_1.ModelManager.FloroRanchModel
                .GetFloroRanchSkillData(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name), this
                .SetTextureByPath(e.Icon, this.GetTexture(0)))
    }
    RefreshRedDot() {
        var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ActivityDataType)
            .IsSkillHasRedDot();
        this.GetItem(5)
            ?.SetUIActive(e)
    }
}
exports.FloroRanchSkillItem = FloroRanchSkillItem;
//# sourceMappingURL=FloroRanchSkillItem.js.map
