"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeBossChallengeBossItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikeBossChallengeBossItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ShowCurrentArrow = !1, this.CurrentData = void 0, this.$pt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UITexture]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(e, t, s) {
        this.CurrentData = e, this.mf0(e.IsSpecial), this._Oe(e.State, e.IsSpecial), this.gf0(e.Id, s), this
            .ff0(e.State, e.IsSpecial), this.Cf0(s)
    }
    SetArrowVisible(e) {
        this.GetSprite(6)
            .SetUIActive(e)
    }
    IsCurrentBoss(e) {
        return this.CurrentData?.Id === e
    }
    PlaySwitchSequence() {
        this.$pt?.PlayOrReplaySequenceByName("Switch")
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0, this.CurrentData = void 0
    }
    mf0(e) {
        this.GetItem(7)
            .SetUIActive(!e), this.GetItem(8)
            .SetUIActive(e)
    }
    _Oe(e, t) {
        e = this.pf0(e);
        e && (this.GetItem(0)
            .SetUIActive(e.ShowUnlock), this.GetItem(2)
            .SetUIActive(e.ShowFinished), (t ? this.GetTexture(9) : this.GetTexture(1))
            .SetUIActive(e.ShowEmptyIcon))
    }
    gf0(e, t) {
        e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueTowerConfig(e);
        e && e.PreviewIcon && this.SetTextureByPath(e.PreviewIcon, this.GetTexture(3))
    }
    ff0(e, t) {
        e = 1 === e;
        this.GetTexture(4)
            .SetUIActive(this.ShowCurrentArrow && !t && e), this.GetTexture(10)
            .SetUIActive(this.ShowCurrentArrow && t && e)
    }
    Cf0(e) {
        e < 0 || (e = this.vf0(e), (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) &&
            this.SetSpriteByPath(e, this.GetSprite(5), !1))
    }
    pf0(e) {
        switch (e) {
            case 2:
                return {
                    ShowUnlock: !1, ShowEmptyIcon: !0, ShowFinished: !1
                };
            case 1:
                return {
                    ShowUnlock: !0, ShowEmptyIcon: !1, ShowFinished: !1
                };
            case 0:
                return {
                    ShowUnlock: !0, ShowEmptyIcon: !1, ShowFinished: !0
                };
            default:
                return
        }
    }
    vf0(e) {
        return "SP_RoguelikeBossChallengeIndex" + e
    }
}
exports.RoguelikeBossChallengeBossItem = RoguelikeBossChallengeBossItem;
//# sourceMappingURL=RoguelikeBossChallengeBossItem.js.map
