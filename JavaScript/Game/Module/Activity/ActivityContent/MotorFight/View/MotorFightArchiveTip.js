"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightArchiveTip = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    MotorFightLevelDetailView_1 = require("./MotorFightLevelDetailView");
class MotorFightArchiveTip extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.oMg = 0, this.nMg = 0, this.xMo = () => {
            var i = this.CNe.GetLevelDataById(this.nMg);
            ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController
                .EnterMotorFightDungeonDirectly(this.nMg, i.RoleId, !0)
        }, this.sMg = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.RequestSettlement(!1);
            var i = this.CNe.GetLevelDataById(this.oMg),
                i = new MotorFightLevelDetailView_1.MotorFightLevelDetailViewModel(this.CNe, i);
            this.CloseMe(), UiManager_1.UiManager.OpenView("MotorFightLevelDetailView", i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.xMo],
            [1, this.sMg]
        ]
    }
    OnBeforeShow() {
        this.oMg = this.OpenParam, this.CNe = ActivityControllerHolder_1.ActivityControllerHolder
            .MotorFightController.GetMotorFightActivityData();
        var i, t = this.CNe.GetLastSavedLevelData();
        t ? (this.nMg = t.gG_, i = this.CNe.GetLevelDataById(this.nMg), i = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew(i.LevelName), this.GetText(2)
            ?.SetText(i), i = MathUtils_1.MathUtils.LongToNumber(t.fAs), i = TimeUtil_1.TimeUtil
            .GetTimeDataFormatWithHour(i), this.GetText(3)
            ?.SetText(i), this.GetText(4)
            ?.SetText(t.SMs.toString())) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity",
            71, "摩托战斗存档数据不存在")
    }
}
exports.MotorFightArchiveTip = MotorFightArchiveTip;
//# sourceMappingURL=MotorFightArchiveTip.js.map
