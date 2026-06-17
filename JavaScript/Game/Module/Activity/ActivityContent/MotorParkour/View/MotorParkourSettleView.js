"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourSettleView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class MotorParkourSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.cbf = () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
        }, this.dbf = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.MotorParkourController
                .IsNeedShowMotorParkourMainView = !0, ActivityControllerHolder_1.ActivityControllerHolder
                .MotorParkourController.LeaveInstanceDungeon()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UIText],
            [16, UE.UIText],
            [17, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.cbf],
            [5, this.dbf]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            i = e.LevelData,
            t = e.IsNewRecord,
            r = i.GetNewRankList(e.MyScoreTime),
            o = r.findIndex(e => e.IsOwn) + 1;
        this.GetItem(0)
            .SetUIActive(1 === o), this.GetItem(1)
            .SetUIActive(2 === o), this.GetItem(2)
            .SetUIActive(3 === o), this.GetItem(3)
            .SetUIActive(3 < o), this.GetItem(6)
            .SetUIActive(1 === o), this.GetItem(7)
            .SetUIActive(2 === o), this.GetItem(8)
            .SetUIActive(3 === o);
        for (let e = 0; e < 3; e++) {
            var l = r[e],
                s = (l.IsOwn ? (s = ModelManager_1.ModelManager.FunctionModel.GetPlayerName(), this.GetText(12 +
                            2 * e)
                        ?.SetText(s)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12 + 2 * e), l.Name),
                    TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(l.Time * TimeUtil_1.TimeUtil.Millisecond));
            this.GetText(13 + 2 * e)
                ?.SetText(s)
        }
        this.GetItem(10)
            ?.SetUIActive(t);
        o = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e.MyScoreTime * TimeUtil_1.TimeUtil.Millisecond), this
            .GetText(9)
            ?.SetText(o), t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(i.BestRecordTime * TimeUtil_1
                .TimeUtil.Millisecond);
        this.GetText(11)
            ?.SetText(t)
    }
}
exports.MotorParkourSettleView = MotorParkourSettleView;
//# sourceMappingURL=MotorParkourSettleView.js.map
