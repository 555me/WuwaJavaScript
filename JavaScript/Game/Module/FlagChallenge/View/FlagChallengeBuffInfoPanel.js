"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBuffInfoPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FlagChallengeBuffInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dDo = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UINiagara],
            [6, UE.UIItem],
            [7, UE.UINiagara],
            [8, UE.UINiagara],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UISprite],
            [12, UE.UIText]
        ]
    }
    OnStart() {
        this.GetItem(0)
            .SetUIActive(!1)
    }
    RefreshView(t) {
        this.dDo = t, this.Usi(), this.GetText(2)
            .ShowTextNew(t.Config.BuffName), this.GetText(3)
            .ShowTextNew(t.Config.BuffDescDetail)
    }
    Usi() {
        switch (this.dDo.GetBuffStatus()) {
            case 1:
                this.SetStateActive();
                break;
            case 2:
                this.SetStateTempActive();
                break;
            case 0:
                this.SetStateNotActive()
        }
    }
    SetStateActive() {
        this.bJ1("Morale_32_Buff_Activated"), this.RJ1("SP_FrameActivated"), this.Ost(this.dDo.Config
                .IconPathActive), this.vOe(!0), this.LJ1("T_FlagChallengeBuffBgActivate"), this.wJ1(7), this
            .AJ1()
    }
    SetStateTempActive() {
        this.bJ1("Morale_32_Buff_TempActivated"), this.RJ1("SP_FrameActivated"), this.Ost(this.dDo.Config
                .IconPathActive), this.vOe(!0), this.LJ1("T_FlagChallengeBuffBgActivateTemp"), this.wJ1(8), this
            .AJ1(9)
    }
    SetStateNotActive() {
        this.bJ1("Morale_32_Buff_NotActivated", !0), this.RJ1("SP_FrameUnactivated"), this.Ost(this.dDo.Config
                .IconPathNormal), this.vOe(!1), this.LJ1("T_FlagChallengeBuffBgUnactivated"), this.wJ1(5), this
            .AJ1(6)
    }
    bJ1(t, e = !1) {
        var i = this.GetText(12);
        i.ShowTextNew(t), i.SetChangeColor(e, i.changeColor)
    }
    RJ1(t) {
        var e = this.GetSprite(11),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t, e, !1)
    }
    Ost(t) {
        var e = this.GetTexture(4);
        this.SetTextureByPath(t, e)
    }
    vOe(t) {
        var e = this.GetTexture(4);
        e.SetChangeColor(t, e.changeColor)
    }
    LJ1(t) {
        var e = this.GetTexture(1),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetTextureByPath(t, e)
    }
    wJ1(t) {
        for (const e of [7, 8, 5]) this.GetUiNiagara(e)
            ?.SetUIActive(t === e)
    }
    AJ1(t) {
        for (const e of [9, 6]) this.GetItem(e)
            ?.SetUIActive(t === e)
    }
}
exports.FlagChallengeBuffInfoPanel = FlagChallengeBuffInfoPanel;
//# sourceMappingURL=FlagChallengeBuffInfoPanel.js.map
