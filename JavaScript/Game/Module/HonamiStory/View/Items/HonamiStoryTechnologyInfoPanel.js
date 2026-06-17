"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTechnologyInfoPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonCostItem_1 = require("../../../Common/PropItem/CommonCostItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    HonamiStoryController_1 = require("../../HonamiStoryController");
class HonamiStoryTechnologyInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Xim = void 0, this.ucc = void 0, this.U1a = void 0, this.uVd = void 0, this
            .Yim =
            "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity28/HonamiStory/HonamiStorySkillTree/SP_SkillFrmLockNor.SP_SkillFrmLockNor",
            this.zim =
            "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity28/HonamiStory/HonamiStorySkillTree/SP_SkillFrmANor.SP_SkillFrmANor",
            this.L3e = () => {
                HonamiStoryController_1.HonamiStoryController.SendHonamiStoryActivateTalentRequest(this.Xim.Id,
                    () => {
                        var i = ModelManager_1.ModelManager.HonamiStoryModel;
                        i.CurrentSelectNodeItem?.PlayActivateAnim(), i.CurrentSelectNode && UiManager_1
                            .UiManager.OpenView("HonamiStoryTechSuccessEffectView", i.CurrentSelectNode
                                .GetConfig)
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.U1a = new CommonCostItem_1.CommonCostItem, this.ucc = new ButtonItem_1.ButtonItem, this.uVd =
            new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock;
        var i = [this.U1a.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner()), this.ucc.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner()), this.uVd.CreateThenShowByActorAsync(this.GetItem(6)
            .GetOwner())];
        await Promise.all(i), this.ucc.SetFunction(this.L3e), this.GetText(2)
            .SetText(""), this.GetText(3)
            .SetText(""), this.GetText(7)
            .SetText(""), this.GetText(9)
            .SetText(""), this.GetItem(4)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1)
    }
    Refresh(i) {
        if (i) {
            this.Xim = i;
            var t, e = this.Xim.GetConfig,
                s = ModelManager_1.ModelManager.HonamiStoryModel.CheckNodeCanActiveAndIsEnough(i),
                o = 2 === this.Xim.GetNodeStatus ? this.zim : this.Yim,
                o = (this.SetSpriteByPath(o, this.GetSprite(0), !1), this.SetTextureByPath(e.Icon, this
                        .GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name),
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.Desc), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(9), e.MidTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(3), e.MidDexc), e.ConsumeItems);
            switch (o && 0 !== o.size ? (this.U1a.SetUiActive(!0), o.forEach((i, t) => {
                    this.U1a.UpdateItem(t, i), this.U1a.RefreshCountEnableState()
                })) : this.U1a.SetUiActive(!1), this.GetItem(5)
                .SetUIActive(!1), this.GetItem(6)
                .SetUIActive(!1), this.GetItem(8)
                .SetUIActive(!1), this.Xim.GetNodeStatus) {
                case 2:
                    this.U1a.SetUiActive(!1), this.GetItem(8)
                        .SetUIActive(!0);
                    break;
                case 1:
                    s ? this.GetItem(5)
                        .SetUIActive(!0) : (this.GetItem(6)
                            .SetUIActive(!0), this.uVd.SetTextByTextId("HonamiStory_Tech_NotEnough"));
                    break;
                case 0:
                    this.GetItem(6)
                        .SetUIActive(!0), i.PreNodeIsActive ? (t = i.GetConfig.LockPanelTip, this.uVd
                            .SetTextByTextId(t)) : this.uVd.SetTextByTextId("HonamiStory_Tech_PreNodeLock")
            }
        }
    }
}
exports.HonamiStoryTechnologyInfoPanel = HonamiStoryTechnologyInfoPanel;
//# sourceMappingURL=HonamiStoryTechnologyInfoPanel.js.map
