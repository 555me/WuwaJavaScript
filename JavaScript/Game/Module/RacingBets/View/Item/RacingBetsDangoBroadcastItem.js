"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoBroadcastItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RacingBetsDefine_1 = require("../../RacingBetsDefine");
class RacingBetsDangoBroadcastItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Kv1 = 0, this.IRC = 0, this.Xv1 = 0, this.Yv1 = !1, this.Kxc = void 0, this
            .$pt = void 0, this.eop = !1, this.kjp = !1, this.Mxe = i => {
                "TipsHide" === i && this.eop && (this.GetItem(0)
                    .SetUIActive(!1), this.eop = !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt
            .BindSequenceCloseEvent(this.Mxe)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    Init(i) {
        this.Kxc = i
    }
    OnTick(i) {
        this.Yv1 ? (this.zv1(i), this.Xv1 += i, this.Xv1 > this.IRC && !this.kjp && (this.kjp = !0, this.eop = !
            0, this.$pt?.PlaySequencePurely("TipsHide")), this.Xv1 > this.Kv1 && (this.Xv1 = 0, this
            .Yv1 = !1)) : this.Jv1()
    }
    zv1(i) {
        var e = this.GetItem(3);
        e.SetAnchorOffsetX(e.GetAnchorOffsetX() - i * RacingBetsDefine_1.RACING_BETS_DANGO_BROADCAST_MOVE_SPEED)
    }
    Jv1() {
        this.Yv1 = !0, this.eop = !1, this.kjp = !1;
        var i = this.GetText(1),
            e = this.GetItem(3),
            t = this.GetTexture(2),
            s = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRuleRate(),
            h = (Math.random() < s ? (s = this.Kxc.GetRandomRuleText(), i.ShowTextNew(s), t.SetUIActive(!1)) :
                ({
                        Text: s,
                        DangoId: h
                    } = this.Kxc.GetDangoBroadcastText(), i.ShowTextNew(s), s = ConfigManager_1.ConfigManager
                    .DangoConfig.GetDangoById(h), this.SetTextureShowUntilLoaded(s.Icon, t), t.SetUIActive(!0)),
                this.GetItem(0)
                .SetUIActive(!0), this.$pt?.PlaySequencePurely("TipsShow"), this.GetItem(0)
                .Width),
            s = (e.SetAnchorOffsetX(h), i.GetTextRenderSize()
                .X);
        s += t.Width, this.IRC = (h + s) / RacingBetsDefine_1.RACING_BETS_DANGO_BROADCAST_MOVE_SPEED, this.Kv1 =
            this.IRC + RacingBetsDefine_1.RACING_BETS_DANGO_BROADCAST_INTERVAL
    }
}
exports.RacingBetsDangoBroadcastItem = RacingBetsDangoBroadcastItem;
//# sourceMappingURL=RacingBetsDangoBroadcastItem.js.map
