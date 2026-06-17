"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchPhaseTargetView = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class FloroRanchPhaseTargetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PNo = void 0, this.ofu = () => {
            this.CloseMe(), this.PNo && this.PNo()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.ofu]
        ]
    }
    OnBeforeShow() {
        var e, i, t = this.OpenParam,
            a = t.StageStartData,
            t = (this.PNo = t.CloseCallback, ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetStageTarget(
                    MathUtils_1.MathUtils.LongToNumber(a.j6n)), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.CurStage),
            s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        s && (e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, s = s
            .GetFloroRanchSubDungeonData(e)
            .GetMaxStage(), e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsEndlessMode, i = this
            .GetText(1), e ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "FloroRanchStageTarget2", t) :
            LguiUtil_1.LguiUtil.SetLocalTextNew(i, "FloroRanchStageTarget", t, s), i.SetChangeColor(e, i
                .changeColor), this.GetItem(7)
            ?.SetUIActive(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "FloroRanchDayNum", a
                ._lu), t = ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(MathUtils_1.MathUtils
                .LongToNumber(a.j6n)), this.GetText(4)
            ?.SetText(t), this.GetText(5)
            ?.SetText(MathUtils_1.MathUtils.LongToNumber(a.DS_)
                .toString()))
    }
}
exports.FloroRanchPhaseTargetView = FloroRanchPhaseTargetView;
//# sourceMappingURL=FloroRanchPhaseTargetView.js.map
