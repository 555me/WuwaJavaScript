"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerCoverRecordResetBossItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerCoverRecordResetBossItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    Refresh(e, i) {
        var s = e.BossRound,
            t = i.BossRound,
            r = e.BossWave,
            e = e.NeedChallengeBossWaveNum,
            r = StringUtils_1.StringUtils.Format("{0}/{1}", r.toString(), e.toString()),
            e = i.BossWave,
            i = i.NeedChallengeBossWaveNum,
            e = StringUtils_1.StringUtils.Format("{0}/{1}", e.toString(), i.toString());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTowerEndlessFinishedNum", s.toString()),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelTowerEndlessFinishedNum", t.toString()),
            this.GetText(2)
            .SetText(r), this.GetText(4)
            .SetText(e)
    }
}
exports.WheelTowerCoverRecordResetBossItem = WheelTowerCoverRecordResetBossItem;
//# sourceMappingURL=WheelTowerCoverRecordResetBossItem.js.map
