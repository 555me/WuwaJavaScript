"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationUnitNodeHandle = void 0;
const Info_1 = require("../../../../../Core/Common/Info"),
    GlobalData_1 = require("../../../../GlobalData"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    BattleLinkEnergyButton_1 = require("../BattleChildView/BattleLinkEnergyButton"),
    BattleTimeDilationButton_1 = require("./BattleTimeDilationButton"),
    BattleWeeklyRogueButton_1 = require("./BattleWeeklyRogueButton"),
    BATTLE_TIME_DILATION_UI = "UiItem_BattlePhotoHourglass";
class FormationUnitNodeHandle {
    constructor() {
        this.gNu = void 0, this.CNu = void 0, this.O8c = void 0, this.pNu = void 0, this.c2d = void 0
    }
    async InitializeAsync(t) {
        await this.rNu(t)
    }
    Init(t, i) {
        this.vNu(t, i), this.q8c(), this.yNu(), this.d2d()
    }
    Destroy() {
        this.CNu && (this.CNu.Destroy(), this.CNu = void 0, this.O8c = void 0, this.pNu = void 0)
    }
    Tick(t) {
        this.CNu?.Tick(t)
    }
    OnInputControllerChange(t, i) {
        this.vNu(t, i)
    }
    async rNu(t) {
        t = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_BattleViewUnitNode_Prefab", t,
            GlobalData_1.GlobalData.World, 100, "BattleUi");
        this.gNu = t.RootComponent, this.gNu.SetAnchorAlign(2, 2), this.gNu.SetWidth(340), this.gNu.SetHeight(170),
            this.gNu.SetUIActive(!1)
    }
    GetRootItem() {
        return this.gNu
    }
    SetNodeVisible(t) {
        this.gNu?.SetUIActive(t)
    }
    vNu(t, i) {
        this.gNu && (Info_1.Info.IsInGamepad() ? i : t)
            ?.AddChildToRoleHeadPanel(this.gNu)
    }
    GetLinkEnergyButton() {
        return this.O8c
    }
    q8c() {
        var t, i;
        this.O8c || (ModelManager_1.ModelManager.BattleLinkModel?.CheckInNewBattleLink() || ModelManager_1
            .ModelManager.BattleLinkModel?.CheckInSpecialBattleLink()) && (i = (t = new BattleLinkEnergyButton_1
                .BattleLinkEnergyButton)
            .GetResourceId()) && (this.O8c = t, this.O8c.InitHandle(this), this.O8c.CreateByResourceIdAsync(i,
            this.gNu), this.CNu = this.O8c)
    }
    ShowLinkButton(t) {
        var i;
        t ? this.O8c ? this.O8c?.SetVisible(!0) : (i = (t = new BattleLinkEnergyButton_1.BattleLinkEnergyButton)
            .GetResourceId()) && (this.O8c = t, this.O8c.InitHandle(this), this.O8c.CreateByResourceIdAsync(i,
                this.gNu)
            .then(() => {
                this.O8c?.SetVisible(!0)
            }), this.CNu = this.O8c) : this.O8c?.SetVisible(!1)
    }
    GetWeeklyRogueButton() {
        return this.pNu
    }
    yNu() {
        this.pNu || ModelManager_1.ModelManager.WeeklyRogueModel?.CheckIsInWeeklyRogue() && (this.pNu =
            new BattleWeeklyRogueButton_1.BattleWeeklyRogueButton, this.pNu.InitHandle(this), this.pNu
            .CreateByResourceIdAsync("UiItem_WeeklyRogueButton", this.gNu), this.CNu = this.pNu, this.pNu
            .SetVisible(!0))
    }
    GetBattleTimeDilationButton() {
        return this.c2d
    }
    d2d() {
        this.c2d || ModelManager_1.ModelManager.BattleUiModel?.IsTimeDilationSkillButtonEnable() && (this.c2d =
            new BattleTimeDilationButton_1.BattleTimeDilationButton, this.c2d.InitHandle(this), this.c2d
            .CreateByResourceIdAsync(BATTLE_TIME_DILATION_UI, this.gNu), this.CNu = this.c2d, this.c2d
            .SetVisible(!0))
    }
    UpdateTimeDilationButton() {
        ModelManager_1.ModelManager.BattleUiModel?.IsTimeDilationSkillButtonEnable() ?? !1 ? this.c2d ? this.c2d
            ?.SetVisible(!0) : (this.c2d = new BattleTimeDilationButton_1.BattleTimeDilationButton, this.c2d
                .InitHandle(this), this.c2d.CreateByResourceIdAsync(BATTLE_TIME_DILATION_UI, this.gNu)
                .then(() => {
                    this.c2d?.SetVisible(ModelManager_1.ModelManager.BattleUiModel
                        ?.IsTimeDilationSkillButtonEnable() ?? !1)
                }), this.CNu = this.c2d) : this.c2d?.SetVisible(!1)
    }
}
exports.FormationUnitNodeHandle = FormationUnitNodeHandle;
//# sourceMappingURL=FormationUnitNodeHandle.js.map
