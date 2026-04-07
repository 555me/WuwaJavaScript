"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoBroadcastItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RacingBetsDefine_1 = require("../../RacingBetsDefine");
class RacingBetsDangoBroadcastItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Kv1 = 0, this.DMC = 0, this.Xv1 = 0, this.Yv1 = !1, this.Kxc = void 0, this.$pt = void 0, this.kYC = !1, this.Mxe = e => {
            "TipsHide" === e && (this.GetItem(0).SetUIActive(!1), this.kYC = !1)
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
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt.BindSequenceCloseEvent(this.Mxe)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    Init(e) {
        this.Kxc = e
    }
    OnTick(e) {
        this.Yv1 ? (this.zv1(e), this.Xv1 += e, this.Xv1 > this.DMC && !this.kYC && (this.kYC = !0, this.$pt?.PlaySequencePurely("TipsHide")), this.Xv1 > this.Kv1 && (this.Xv1 = 0, this.Yv1 = !1)) : this.Jv1()
    }
    zv1(e) {
        var i = this.GetItem(3);
        i.SetAnchorOffsetX(i.GetAnchorOffsetX() - e * RacingBetsDefine_1.RACING_BETS_DANGO_BROADCAST_MOVE_SPEED)
    }
    Jv1() {
        this.Yv1 = !0, this.kYC = !1;
        var e = this.GetText(1),
            i = this.GetItem(3),
            t = this.GetItem(0).Width,
            s = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData().Id,
            a = this.GetTexture(2),
            n = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRuleRate();
        Math.random() < n ? (e.ShowTextNew(ConfigManager_1.ConfigManager.RacingBetsConfig.GetRandomRuleText(s)), a.SetUIActive(!1)) : ({
            Text: n,
            DangoId: s
        } = this.Kxc.GetDangoBroadcastText(), e.ShowTextNew(n), n = ConfigManager_1.ConfigManager.DangoConfig.GetDangoById(s), this.SetTextureShowUntilLoaded(n.Icon, a), a.SetUIActive(!0)), i.SetAnchorOffsetX(t), this.DMC = (t + e.GetTextRenderSize().X) / RacingBetsDefine_1.RACING_BETS_DANGO_BROADCAST_MOVE_SPEED, this.Kv1 = this.DMC + RacingBetsDefine_1.RACING_BETS_DANGO_BROADCAST_INTERVAL, this.GetItem(0).SetUIActive(!0), this.$pt?.PlaySequencePurely("TipsShow")
    }
}
exports.RacingBetsDangoBroadcastItem = RacingBetsDangoBroadcastItem;
//# sourceMappingURL=RacingBetsDangoBroadcastItem.js.map