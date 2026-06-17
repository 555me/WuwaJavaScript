"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTaskTagItem = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleTaskTagItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    Refresh(e) {
        this.GetItem(1)
            .SetUIActive(3 === e.Type), this.GetItem(2)
            .SetUIActive(2 === e.Type), 2 === e.Type ? (i = e.EndTime, t = TimeUtil_1.TimeUtil.GetServerTime(),
                i = Math.max(i - t, 1), t = this.FOe(i), i = TimeUtil_1.TimeUtil.GetCountDownDataFormat2(i, t[
                    0], t[1])
                .CountDownText ?? "", this.GetText(3)
                .SetText(StringUtils_1.StringUtils.Format("{0}", i))) : 3 === e.Type && (t = e.RewardInfo
                .WaitRewardCount + e.RewardInfo.RewardedCount, i = e.RewardInfo.MaxRewardCount, LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(3), "MotorBike_TechCube_RepeatStatus", t, i));
        var i, t = this.GetSprite(0);
        t.SetChangeColor(3 === e.Type, t.changeColor)
    }
    FOe(e) {
        return e > CommonDefine_1.SECOND_PER_DAY ? [3, 2] : e > CommonDefine_1.SECOND_PER_HOUR ? [2, 1] : e >
            CommonDefine_1.SECOND_PER_MINUTE ? [1, 0] : [0, 0]
    }
}
exports.MotorcycleTaskTagItem = MotorcycleTaskTagItem;
//# sourceMappingURL=MotorcycleTaskTagItem.js.map
