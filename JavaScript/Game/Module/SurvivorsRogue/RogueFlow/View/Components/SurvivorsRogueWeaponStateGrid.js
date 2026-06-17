"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueWeaponStateGrid = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    SurvivorsRogueUiDefine_1 = require("../../../SurvivorsRogueUiDefine");
class SurvivorsRogueWeaponStateGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Data = void 0, this._6d = -1, this.YP = () => {
            var i;
            this.Data.IsDisable ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("SurvivorsCombat_WeaponNoUsed") : this.Data.IsLock ? ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "SurvivorsWeaponAttribute_WaveUnlockTips", this.Data.UnlockBatch) : (i = {
                    SkipTabType: 1,
                    SkipWeaponId: this.Data.WeaponData?.ConfigId
                }, UiManager_1.UiManager.OpenView("SurvivorsTabMainView", i))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UISprite],
            [7, UE.UIItem],
            [9, UE.UIItem],
            [11, UE.UIItem],
            [6, UE.UIItem],
            [8, UE.UIItem],
            [10, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(i, t, e) {
        this.Data = i, this.SetSelectOn(!1), i.IsDisable ? this.RAd() : i.IsLock ? this.wAd() : this.LAd()
    }
    RAd() {
        this.GetItem(13)
            .SetUIActive(!0), this.GetItem(12)
            .SetUIActive(!1), this.GetText(4)
            .SetUIActive(!1), this.GetTexture(2)
            .SetUIActive(!1);
        var i = this.GetSprite(1)
            .changeColor;
        this.GetSprite(1)
            .SetChangeColor(!0, i), this.GetSprite(5)
            .SetUIActive(!1), this.GetText(4)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1)
    }
    wAd() {
        this.GetItem(13)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!0), this.GetText(4)
            .SetUIActive(!1), this.GetTexture(2)
            .SetUIActive(!1);
        var i = this.GetSprite(1)
            .changeColor,
            i = (this.GetSprite(1)
                .SetChangeColor(!0, i), this.GetSprite(5)
                .SetUIActive(!1), this.GetText(4));
        void 0 !== this.Data?.UnlockBatch && LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                "SurvivorsWeaponAttribute_WaveUnlockButton", this.Data.UnlockBatch), this.GetItem(14)
            .SetUIActive(void 0 !== this.Data?.UnlockBatch), i.SetUIActive(void 0 !== this.Data?.UnlockBatch)
    }
    LAd() {
        this.GetItem(13)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!1);
        var i, t, e, r = this.Data.WeaponData;
        r && (i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(r.ConfigId), t =
            ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponEvolve(r
                .GetCurrentEvolveId()), i) && t && (t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig
            .GetQualityConfig(t.Quality)) && (e = this.GetText(4), LguiUtil_1.LguiUtil.SetLocalTextNew(e,
                SurvivorsRogueUiDefine_1.SURVIVORS_LV_KEY, r.Data.F6n), e.SetUIActive(!0), this.GetItem(14)
            .SetUIActive(!0), this.SetTextureShowUntilLoaded(i.Icon, this.GetTexture(2)), r = UE.Color
            .FromHex(t.WeaponColor), e = this.GetSprite(1)
            .changeColor, this.GetSprite(1)
            .SetChangeColor(!1, e), this.GetSprite(5)
            .SetChangeColor(!0, r), this.GetSprite(5)
            .SetUIActive(!0), -1 === this.Data.BondPosition ? this.SetConnected(!0, 0) : 1 === this.Data
            .BondPosition ? this.SetConnected(!1, 0) : this.SetDisConnected())
    }
    SetSelectOn(i) {
        this.GetItem(3)
            .SetUIActive(i), i ? this.SPe.PlayOrReplaySequenceByName("PreArm") : this.SPe.StopSequenceByKey(
                "PreArm", !1, !0)
    }
    SetLevelUp() {
        this.SPe.StopSequenceByKey("PreArm", !1, !0), this.SPe.PlayOrReplaySequenceByName("LevelUp")
    }
    SetSingleAnim(i) {
        this.SPe.StopCurrentSequence(!1, !0), this.SPe.PlayOrReplaySequenceByName(i)
    }
    SetConnected(i, t) {
        this.SetDisConnected();
        this._6d = (i ? [7, 9, 11] : [6, 8, 10])[t], this.GetItem(this._6d)
            ?.SetUIActive(!0), this.SPe.PlayOrReplaySequenceByName("Connect")
    }
    SetDisConnected() {
        0 <= this._6d && this.GetItem(this._6d)
            ?.SetUIActive(!1), this._6d = -1
    }
    SetQualityById(i) {
        var i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetQualityConfig(i);
        i && (i = UE.Color.FromHex(i.WeaponColor), this.GetSprite(5)
            .SetChangeColor(!0, i))
    }
    GetKey(i, t) {
        return i.WeaponData?.ConfigId ?? 0
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t = this.GetButton(0)
            ?.GetRootComponent();
        return t ? [t, t] : void 0
    }
}
exports.SurvivorsRogueWeaponStateGrid = SurvivorsRogueWeaponStateGrid;
//# sourceMappingURL=SurvivorsRogueWeaponStateGrid.js.map
