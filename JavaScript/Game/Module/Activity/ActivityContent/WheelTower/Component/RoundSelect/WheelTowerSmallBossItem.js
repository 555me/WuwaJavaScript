"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSmallBossItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    NORMAL_BG_FRAME_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/MowingTower/LevelMode/Normal/T_LevelModeNormalBossItemSelBg.T_LevelModeNormalBossItemSelBg",
    ENDLESS_BG_FRAME_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/MowingTower/LevelMode/Endless/T_LevelModeEndlessBossItemSelBg.T_LevelModeEndlessBossItemSelBg";
class WheelTowerSmallBossItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.vrf = 0, this.IsSmall = !1, this.WYl = void 0, this.Bke = () => {
            this.WYl?.(this.GridIndex, this.vrf)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [11, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UISprite],
            [12, UE.UIItem],
            [13, UE.UISprite],
            [14, UE.UITexture],
            [15, UE.UISprite],
            [16, UE.UISprite],
            [17, UE.UITexture],
            [18, UE.UINiagara],
            [19, UE.UINiagara],
            [20, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Bke]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .bLockStateOnSelect = !0;
        var e = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode,
            t = (this.GetSprite(15)
                ?.SetUIActive(e), this.GetSprite(16)
                ?.SetUIActive(!e), this.GetSprite(13)
                ?.SetChangeColor(e, this.GetSprite(13)
                    ?.changeColor), this.GetTexture(14)
                ?.SetUIActive(!1), e ? ENDLESS_BG_FRAME_PATH : NORMAL_BG_FRAME_PATH);
        this.SetTextureByPath(t, this.GetTexture(17)), this.GetUiNiagara(18)
            ?.SetChangeColor(e, this.GetUiNiagara(18)
                ?.changeColor), this.GetUiNiagara(19)
            ?.SetChangeColor(e, this.GetUiNiagara(19)
                ?.changeColor)
    }
    Refresh(e, t, s) {
        var e = e.BossInfo,
            i = (this.GetItem(1)
                ?.SetUIActive(!0), this.GetItem(4)
                ?.SetUIActive(!1), this.vrf = e.WaveConfigId, ConfigManager_1.ConfigManager.WheelTowerConfig
                .GetWaveConfigById(e.WaveConfigId)),
            i = (this.SetTextureByPath(i.SmallIconInModeView, this.GetTexture(2)), this.IsSmall ? i
                .SmallIconInModeView : i.BigIconInModeView),
            i = (this.SetTextureByPath(i, this.GetTexture(5)), ModelManager_1.ModelManager.WheelTowerModel
                .GetCurrentWaveId()),
            i = (this.GetItem(12)
                ?.SetUIActive(i === this.vrf), this.GetItem(20)
                ?.SetUIActive(i === this.vrf), e.HpPercentage),
            i = (this.GetText(9)
                ?.SetText(i + "%"), this.GetSprite(10)
                ?.SetFillAmount(i / 100), e.HpPercentage <= 0),
            i = (this.SetFinished(i), ModelManager_1.ModelManager.WheelTowerModel.EndlessMode);
        this.GetItem(6)
            ?.SetUIActive(i), i && this.GetText(7)
            ?.SetText("R" + e.Round)
    }
    SetFinished(e) {
        this.GetText(9)
            ?.SetUIActive(!e), this.GetItem(11)
            ?.SetUIActive(e), this.GetItem(3)
            ?.SetUIActive(e);
        var t = this.GetTexture(2),
            t = (t?.SetChangeColor(e, t.changeColor), this.GetTexture(5));
        t?.SetChangeColor(e, t.changeColor)
    }
    SetToggleState(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(e)
    }
    OnSelected(e) {
        this.SetToggleState(!0), this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!0)
    }
    OnDeselected(e) {
        this.SetToggleState(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(!0)
    }
    SetClickCallback(e) {
        this.WYl = e
    }
}
exports.WheelTowerSmallBossItem = WheelTowerSmallBossItem;
//# sourceMappingURL=WheelTowerSmallBossItem.js.map
