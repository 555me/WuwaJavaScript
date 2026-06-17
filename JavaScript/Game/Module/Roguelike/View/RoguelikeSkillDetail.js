"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeSkillDetail = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    RoleLevelUpSuccessController_1 = require("../../RoleUi/RoleLevel/RoleLevelUpSuccessController"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeController_1 = require("../RoguelikeController");
class RoguelikeSkillDetail extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.Ilo = () => {
            var e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId()
                .SkillPoint,
                e = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e),
                i = ModelManager_1.ModelManager.RoguelikeModel.RoguelikeSkillDataMap.get(this.Data.Id);
            if (e < (this.Data?.Consule[i] ?? 0)) ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsById("Roguelike_Skill_Point_Not_Enough");
            else {
                const t = this.Data;
                RoguelikeController_1.RoguelikeController.RoguelikeTalentLevelUpRequest(this.Data.Id)
                    .then(() => {
                        this.Refresh(this.Data);
                        var e = ConfigManager_1.ConfigManager.RoguelikeConfig
                            ?.GetRogueTalentTreeDescConfig(t.Describe),
                            e = {
                                Title: "Text_ResonanceUnlockSuccess_Text",
                                TextList: [{
                                    TextId: e.BaseDesc,
                                    Params: e.Params
                                }]
                            };
                        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController
                            .OpenSuccessEffectView(e)
                    })
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [9, UE.UIButtonComponent],
            [8, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [5, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UITexture],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UITexture]
        ], this.BtnBindInfo = [
            [9, this.Ilo]
        ]
    }
    OnStart() {}
    Refresh(e) {
        this.Data = e;
        var i = ModelManager_1.ModelManager.RoguelikeModel.RoguelikeSkillDataMap.get(e.Id),
            t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueTalentTreeDescConfig(e.Describe),
            s = i >= e.Consule.length,
            l = t.TalentIcon,
            r = l.includes("Atlas"),
            o = this.GetTexture(17),
            a = (o.SetUIActive(!r), this.GetSprite(1)),
            r = (a.SetUIActive(r), r ? this.SetSpriteByPath(l, a, !1) : this.SetTextureByPath(l, o), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(0), t.TalentName), LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(3), "Text_LevelNumber_Text", i), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(4), t.BaseDesc, ...t.Params), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                    "Text_LevelNumber_Text", i + 1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t
                    .BaseDesc, ...t.Params), ModelManager_1.ModelManager.RoguelikeModel
                .GetParamConfigBySeasonId()),
            a = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCurrencyConfig(r.SkillPoint),
            l = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeCurrency(r.SkillPoint),
            o = e.Consule[i],
            t = o <= l,
            r = this.GetText(8);
        r.SetText(o?.toString()), t ? r.SetChangeColor(!1, r.changeColor) : r.SetChangeColor(!0, r.changeColor),
            this.SetTextureByPath(a.IconSmall, this.GetTexture(12)), this.UpdateDetail(i, s)
    }
    UpdateDetail(e, i) {
        e < 0 ? (this.GetItem(2)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!1), this.GetButton(9)
            .RootUIComp.SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!0), this.GetItem(13)
            .SetUIActive(!1)) : 0 === e ? (this.GetItem(2)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!0), this.GetButton(9)
            .RootUIComp.SetUIActive(!0), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!1)) : (this.GetItem(2)
            .SetUIActive(!i), this.GetItem(5)
            .SetUIActive(!i), this.GetItem(16)
            .SetUIActive(!i), this.GetButton(9)
            .RootUIComp.SetUIActive(!i), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(i))
    }
}
exports.RoguelikeSkillDetail = RoguelikeSkillDetail;
//# sourceMappingURL=RoguelikeSkillDetail.js.map
