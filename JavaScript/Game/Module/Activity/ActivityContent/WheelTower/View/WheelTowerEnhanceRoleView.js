"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerEnhanceRoleView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    RoleTagMediumIconItem_1 = require("../../../../RoleUi/RoleTag/RoleTagMediumIconItem"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    WheelTowerEnhanceRoleGridItem_1 = require("../Component/EnhanceRole/WheelTowerEnhanceRoleGridItem"),
    WheelTowerRoleEnhanceSkillItem_1 = require("../Component/EnhanceRole/WheelTowerRoleEnhanceSkillItem"),
    TEXT_SPECIAL_UP_ROLE_TIPS = "NewTower_Addenergy";
class WheelTowerEnhanceRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.HI1 = 0, this.Wke = [], this.lqe = void 0, this.B61 = void 0, this.ESc =
            void 0, this.jlo = void 0, this.T81 = i => {
                this.HI1 = i;
                var e = this.Wke.findIndex(e => e === i);
                this.B61?.SelectGridProxy(e), this.PlayOrReplaySequence("Switch"), this.RPd()
            }, this.uyi = () => {
                var e = new WheelTowerEnhanceRoleGridItem_1.WheelTowerEnhanceRoleGridItem;
                return e.SetToggleClickCallback(this.T81), e
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIMultiTemplateLayout],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.B61 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this
                .GetItem(2)
                .GetOwner(), this.uyi), this.Wke = ModelManager_1.ModelManager.WheelTowerModel
            .GetEnhanceRoleIdList(), this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(
                5), () => new RoleTagMediumIconItem_1.RoleTagMediumIconItem), this.jlo = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(6), () => new WheelTowerRoleEnhanceSkillItem_1
                .WheelTowerRoleEnhanceSkillItem), await this.B61.RefreshByDataAsync(this.Wke, !1, !0), this.T81(
                this.Wke[0])
    }
    RPd() {
        var e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.HI1),
            e = (this.SetTextureShowUntilLoaded(e.FormationRoleCard, this.GetTexture(3)), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(4), e.Name), ModelManager_1.ModelManager.RoleModel
                .GetRoleTagByRoleInfo(e)),
            i = void 0 !== e && 0 < e.length,
            e = (this.ESc?.RefreshByData(e), this.ESc?.GetRootUiItem()
                ?.SetUIActive(i), ModelManager_1.ModelManager.WheelTowerModel.GetEnhanceSkillInfoList(this.HI1)
                ),
            i = (this.jlo?.RefreshByData(e), ModelManager_1.ModelManager.WheelTowerModel
                .GetSpecialUpRoleAddEnergy(this.HI1) ?? 0);
        this.GetItem(7)
            ?.SetUIActive(0 < i), this.GetText(8)
            ?.SetText("+" + i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), TEXT_SPECIAL_UP_ROLE_TIPS,
                i)
    }
}
exports.WheelTowerEnhanceRoleView = WheelTowerEnhanceRoleView;
//# sourceMappingURL=WheelTowerEnhanceRoleView.js.map
