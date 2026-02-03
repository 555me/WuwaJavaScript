"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowBossHpItem = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    DigitScroll_1 = require("../Utilities/DigitScroll"),
    MotorcycleUtil_1 = require("../Utilities/MotorcycleUtil"),
    SCROLL_DURATION = 500;
class MotorcycleArrowBossHpItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.HpArtText = void 0, this.ShieldArtText = void 0, this.TimeText = void 0, this.KOg = new DigitScroll_1.DigitScroll, this.XOg = new DigitScroll_1.DigitScroll, this.YOg = void 0, this.JOg = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UIArtText],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        this.HpArtText = this.GetArtText(1), this.ShieldArtText = this.GetArtText(3), this.TimeText = this.GetText(5), this.YOg = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(0)), this.JOg = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(2)), this.KOg.Init(0, 0, SCROLL_DURATION), this.XOg.Init(0, 0, SCROLL_DURATION)
    }
    UpdateHeadStateInfo(e, t = !0) {
        var i;
        t ? (t = this.KOg.SetTarget(e.CurHp), i = this.XOg.SetTarget(e.Shield), t < 0 && this.YOg?.PlayOrReplaySequenceByName("Hit"), i < 0 && this.JOg?.PlayOrReplaySequenceByName("Hit")) : (this.KOg.Reset(e.CurHp), this.XOg.Reset(e.Shield), this.GetItem(2).SetUIActive(0 < e.Shield)), this.HpArtText?.SetText(MotorcycleUtil_1.MotorcycleUtil.CompactNumberFormat(this.KOg.Current)), this.ShieldArtText?.SetText(MotorcycleUtil_1.MotorcycleUtil.CompactNumberFormat(this.XOg.Current))
    }
    OnTick(e) {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
            t = t.BossFightTime - Time_1.Time.WorldTime + t.BossFightStartTime;
        this.TimeText?.SetText(MotorcycleUtil_1.MotorcycleUtil.TimeFormat(t < 0 ? 0 : t)), this.KOg.IsFinished() || (t = this.KOg.Tick(e), this.HpArtText?.SetText(MotorcycleUtil_1.MotorcycleUtil.CompactNumberFormat(t))), this.XOg.IsFinished() || (t = this.XOg.Tick(e), this.ShieldArtText?.SetText(MotorcycleUtil_1.MotorcycleUtil.CompactNumberFormat(t)))
    }
}
exports.MotorcycleArrowBossHpItem = MotorcycleArrowBossHpItem;
//# sourceMappingURL=MotorcycleArrowBossHpItem.js.map