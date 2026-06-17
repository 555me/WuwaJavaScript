"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeLevelAreaItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    FlagChallengeDefine_1 = require("../FlagChallengeDefine"),
    FlagChallengeUtils_1 = require("../FlagChallengeUtils");
class FlagChallengeLevelAreaItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Xy = void 0, this._hC = void 0, this.uhC = void 0, this
            .nqe = () => {
                this.uhC?.(this.Pe.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIArtText],
            [5, UE.UITexture],
            [6, UE.UISprite],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    SetResIndex(e) {
        this._hC = e
    }
    Refresh(e, i) {
        this.Pe = e, this.Xy = i, this.RefreshView()
    }
    RefreshView() {
        if (this.Pe && this.Xy) {
            var i = this.Pe,
                s = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(i.ActivityId),
                t = s.GetLevelData(i.GetLevelId())
                .GetUiStyle(),
                a = FlagChallengeDefine_1.flagChallengeStyleRes[t],
                t = FlagChallengeUtils_1.FlagChallengeUtils.GetDynamicRes(t, "AreaItemMap", this._hC),
                h = ConfigManager_1.ConfigManager.UiResourceConfig,
                t = h.GetResourcePath(t),
                t = (this.SetTextureByPath(t, this.GetTexture(1)), this.SetTextureByPath(t, this.GetTexture(9)),
                    this.SetTextureByPath(h.GetResourcePath(a.AreaItemBg), this.GetTexture(2)), this
                    .SetTextureByPath(i.Config.IconPath, this.GetTexture(5)), this.SetSpriteByPath(h
                        .GetResourcePath(a.AreaItemLevelBg), this.GetSprite(3), !1), this.SetSpriteByPath(h
                        .GetResourcePath("SP_MoraleRome" + this.Pe.Config.UiPos), this.GetSprite(6), !1), i
                    .GetRecommendLevel());
            this.GetArtText(4)
                .SetText(t[1].toString()), this.GetItem(8)
                ?.SetUIActive(s.IsAreaAllBossStrongholdPass(this.Pe.Id));
            let e = 0;
            a = i.GetStrongholds();
            for (const r of a) {
                var l = s.GetStrongholdData(r);
                l && l.IsPass && e++
            }
            this.GetText(7)
                .SetText(e + "/" + a.length)
        }
    }
    SetButtonClickCallback(e) {
        this.uhC = e
    }
}
exports.FlagChallengeLevelAreaItem = FlagChallengeLevelAreaItem;
//# sourceMappingURL=FlagChallengeLevelAreaItem.js.map
