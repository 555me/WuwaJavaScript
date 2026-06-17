"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeAreaStrongholdItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    FlagChallengeUtils_1 = require("../FlagChallengeUtils"),
    rollTexColor = {
        [1]: "#CCFF00",
        2: "#FF7200",
        3: "#FF0042",
        4: "#FF0042"
    };
class FlagChallengeAreaStrongholdItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.Pe = void 0, this.NTt = void 0, this.$pt = void 0, this.aui = !1, this.kqe = e => {
            this.SetSelected(!0), this.NTt?.(this.Pe.Id)
        }, this.gke = () => !this.aui, this.Pe = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.PlaySequencePurely("Start");
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke);
        var e, t, i = this.Pe.StrongholdConfig.ChallengeLevelId,
            i = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(i),
            s = this.Pe.GetType(),
            h = this.Pe.IsUnlocked(),
            l = this.GetTexture(2),
            r = this.GetTexture(1),
            a = this.GetTexture(3),
            o = this.GetSprite(7),
            n = this.GetSprite(8),
            g = this.GetTexture(4);
        this.GetText(5)
            .SetText(this.Pe.GetIndex()
                .toString()), h ? (h = i.UiStyle, i = ConfigManager_1.ConfigManager.UiResourceConfig, e = this
                .Pe.IsPass, l.SetUIActive(!e), a.SetUIActive(e), r.SetUIActive(!1), t = FlagChallengeUtils_1
                .FlagChallengeUtils.GetDynamicRes(h, "StrongholdItemIncompleteBg", s), this.SetTextureByPath(i
                    .GetResourcePath(t), l), t = FlagChallengeUtils_1.FlagChallengeUtils.GetDynamicRes(h,
                    "StrongholdItemCompleteBg", s), this.SetTextureByPath(i.GetResourcePath(t), a), e = e ?
                "StrongholdItemCompleteIcon" : "StrongholdItemIncompleteIcon", t = FlagChallengeUtils_1
                .FlagChallengeUtils.GetDynamicRes(h, e, s), this.SetTextureByPath(i.GetResourcePath(t), g), o
                .SetUIActive(this.Pe.IsPass), n.SetUIActive(!this.Pe.IsPass), this.Pe.IsBossStronghold() && ((
                        e = this.GetTexture(9))
                    ?.SetUIActive(!0), e?.SetColor(UE.Color.FromHex(rollTexColor[h])))) : (l.SetUIActive(!1), a
                .SetUIActive(!1), r.SetUIActive(!0), o.SetUIActive(!1), n.SetUIActive(!1), g.SetUIActive(!1),
                this.Pe.IsBossStronghold() && this.GetTexture(9)
                ?.SetUIActive(!1))
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    SetSelected(e, t = !1) {
        var i = e ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleStateForce(i, t), this.GetItem(6)
            .SetUIActive(e), this.aui = e
    }
    GetIsBoss() {
        return this.Pe.IsBossStronghold()
    }
}
exports.FlagChallengeAreaStrongholdItem = FlagChallengeAreaStrongholdItem;
//# sourceMappingURL=FlagChallengeAreaStrongholdItem.js.map
