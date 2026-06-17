"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowMainViewProxy = void 0;
const puerts_1 = require("puerts"),
    Info_1 = require("../../../../Core/Common/Info"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    GameMainViewProxy_1 = require("../GameMainViewProxy"),
    MotorcycleArrowBattleMain_1 = require("./ChildPanel/MotorcycleArrowBattleMain"),
    MotorcycleArrowSkillPanel_1 = require("./ChildPanel/MotorcycleArrowSkillPanel");
class MotorcycleArrowMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy {
    constructor() {
        super(...arguments), this.FightInfoPanel = void 0, this.MobileSkillPanel = void 0, this
            .DesktopSkillPanel = void 0, this.Uht = void 0
    }
    async OnBeforeStartAsync() {
        this.Oht(), await Promise.all([this.uRd(), this.rXc(), this.oXc()])
    }
    OnBeforeDestroy() {
        this.kht()
    }
    async uRd() {
        this.FightInfoPanel = await this.CreateChildPanel("UiView_MotorcycleBattleMain", this.View
            .GetContentPanel(), MotorcycleArrowBattleMain_1.MotorcycleArrowBattleMain, !0, !0, 42)
    }
    async oXc() {
        Info_1.Info.IsInTouch() || this.DesktopSkillPanel || await this.sXc()
    }
    async rXc() {
        !Info_1.Info.IsInTouch() || this.MobileSkillPanel || await this.nXc()
    }
    async nXc() {
        this.MobileSkillPanel = await this.CreateChildPanel("DynMotorcycleSkill", this.View.GetContentPanel(),
            MotorcycleArrowSkillPanel_1.MotorcycleArrowSkillPanel, !0, !0, 37)
    }
    async sXc() {
        this.DesktopSkillPanel = await this.CreateChildPanel("PC_DynMotorcycleSkill", UiLayer_1.UiLayer
            .GetBattleViewUnit(1), MotorcycleArrowSkillPanel_1.MotorcycleArrowSkillPanel, !0, !0, 36)
    }
    OnAfterShow() {
        this.FightInfoPanel.Show(), this.MobileSkillPanel?.Show(), this.DesktopSkillPanel?.Show(),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(4),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(0, 39, !1, !0)
    }
    OnAfterHide() {
        this.FightInfoPanel.Hide(), this.MobileSkillPanel?.Hide(), this.DesktopSkillPanel?.Hide(),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(4),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(0, 39, !0, !0)
    }
    Oht() {
        var e = (0, puerts_1.$ref)(void 0),
            t = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        t?.IsValid() && (t.GetScreenEffectFightRoot(e), this.Uht = (0, puerts_1.$unref)(e), this.Uht
            ?.K2_AttachRootComponentTo(this.View.GetContentPanel()), ModelManager_1.ModelManager
            .ScreenEffectModel.SetFightRootInited(!0))
    }
    kht() {
        this.Uht?.IsValid() && this.Uht.K2_DetachFromActor(), this.Uht = void 0, ModelManager_1.ModelManager
            .ScreenEffectModel?.SetFightRootInited(!1)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("sword_skill" === e[0]) return (Info_1.Info.IsInTouch() ? this.MobileSkillPanel : this
                .DesktopSkillPanel)
            ?.GetSkillGuideItem()
    }
}
exports.MotorcycleArrowMainViewProxy = MotorcycleArrowMainViewProxy;
//# sourceMappingURL=MotorcycleArrowMainViewProxy.js.map
