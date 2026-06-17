"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTalentTreeSkillInfoPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonCostItem_1 = require("../../../Common/PropItem/CommonCostItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsActivityController_1 = require("../../Activity/SurvivorsActivityController"),
    SurvivorsActivityDefine_1 = require("../../Activity/SurvivorsActivityDefine"),
    SurvivorsTalentTreeMediumItemGrid_1 = require("./SurvivorsTalentTreeMediumItemGrid");
class SurvivorsTalentTreeSkillInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this._Vd = void 0, this.ucc = void 0, this.U1a = void 0, this.s4e = void 0, this
            .uVd = void 0, this.W2e = () => new SurvivorsTalentTreeMediumItemGrid_1
            .SurvivorsTalentTreeMediumItemGrid, this.L3e = () => {
                if (this.U1a.IsEnough) {
                    const i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetTalentTreeEffect(this._Vd
                        .EffectId);
                    i && SurvivorsActivityController_1.SurvivorsActivityController
                        .SurvivorsTalentLevelUpRequest(this._Vd.NodeId, () => {
                            1 === i.ShowType ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                                .ShowTipsByTextId("SurvivorsTalentTreeUnlocked") : UiManager_1.UiManager
                                .OpenView("SurvivorsTalentUnlockView", i)
                        })
                } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "SurvivorsTalentTreeNotEnough")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [15, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.U1a = new CommonCostItem_1.CommonCostItem, this.ucc = new ButtonItem_1.ButtonItem, this.uVd =
            new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock;
        var i = [this.U1a.CreateThenShowByActorAsync(this.GetItem(11)
            .GetOwner()), this.ucc.CreateThenShowByActorAsync(this.GetItem(14)
            .GetOwner()), this.uVd.CreateThenShowByActorAsync(this.GetItem(12)
            .GetOwner())];
        await Promise.all(i), this.ucc.SetFunction(this.L3e), this.s4e = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(9), this.W2e)
    }
    async RefreshAsync(i) {
        this._Vd = i;
        var e, t, r, o, s, n, a = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetTalentTreeNode(i
        .NodeId);
        a && (e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetTalentTreeEffect(i.EffectId)) && (o = [
                this.SetSpriteAsync(a.Icon, this.GetSprite(4), !1), this.s4e.RefreshByDataAsync(e
                    .UnlockItem ?? [])
            ], await Promise.all(o), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Title),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.Desc, e.DescParams), e.Consume.forEach((
                i, e) => {
                this.U1a.UpdateItem(e, i), this.U1a.RefreshCountEnableState()
            }), t = -1 === (o = i.Status), r = 1 === o, o = 0 === o, s = (n = ModelManager_1.ModelManager
                .SurvivorsRogueModel.ActivityData)
            .IsEnoughUpgradeNode(i), n = n.IsPreNodeUpgraded(i), this.GetItem(12)
            .SetUIActive(!n || t), this.GetItem(13)
            .SetUIActive(r), this.GetItem(14)
            .SetUIActive(n && o), this.GetSprite(2)
            .SetUIActive(r), this.GetSprite(3)
            .SetUIActive(!r), this.uVd.SetTextByTextId("SurvivorsTalentTreePreLock"), t && this.uVd
            .SetTextByTextId(a.UnlockConditionDesc), this.GetSprite(15)
            .SetColor(UE.Color.FromHex(SurvivorsActivityDefine_1.effectShowTypeColorRecord[e.ShowType])),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Tag), this.ucc.SetEnableClick(s), 3 === a
            .Type ? (this.GetItem(6)
                .SetUIActive(!1), this.GetItem(8)
                .SetUIActive(!0)) : (this.GetItem(6)
                .SetUIActive(!0), this.GetItem(8)
                .SetUIActive(!1)))
    }
}
exports.SurvivorsTalentTreeSkillInfoPanel = SurvivorsTalentTreeSkillInfoPanel;
//# sourceMappingURL=SurvivorsTalentTreeSkillInfoPanel.js.map
