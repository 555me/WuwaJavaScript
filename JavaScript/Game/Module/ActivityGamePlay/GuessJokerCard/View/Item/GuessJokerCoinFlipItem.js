"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerCoinFlipItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LoginDefine_1 = require("../../../../Login/Data/LoginDefine"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class GuessJokerCoinFlipItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.NTt = () => {}, this.YNg = !1, this.QJu = () => {
            this.YNg && this.NTt()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.QJu]
        ]
    }
    Refresh() {
        var e, i = ModelManager_1.ModelManager.GuessJokerGamePlayModel.FirstPlayerTurn,
            s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
            s = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(s);
        void 0 !== s && (s = s.CoinIconPath, e = ModelManager_1.ModelManager.WorldLevelModel.Sex ===
            LoginDefine_1.ELoginSex.Boy ? "T_GhostCardFlipCoin_Boy" : "T_GhostCardFlipCoin_Girl", e =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), 1 === i ? (this
                .SetTextureByPath(s, this.GetTexture(1)), this.SetTextureByPath(s, this.GetTexture(4)), this
                .SetTextureByPath(e, this.GetTexture(3))) : (this.SetTextureByPath(e, this.GetTexture(1)),
                this.SetTextureByPath(e, this.GetTexture(4)), this.SetTextureByPath(s, this.GetTexture(3))),
            e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerNameByType(i), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(2), "GuessJoker_FirstPlayerText", e))
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    SetClickEnable(e) {
        this.YNg = e
    }
}
exports.GuessJokerCoinFlipItem = GuessJokerCoinFlipItem;
//# sourceMappingURL=GuessJokerCoinFlipItem.js.map
