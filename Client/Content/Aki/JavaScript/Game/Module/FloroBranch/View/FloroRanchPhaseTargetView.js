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
        var e = this.OpenParam,
            i = e.StageStartData,
            e = (this.PNo = e.CloseCallback, ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetStageTarget(MathUtils_1.MathUtils.LongToNumber(i.j6n)), ModelManager_1.ModelManager.FloroRanchGamePlayModel.CurStage),
            t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(),
            a = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            t = t.GetFloroRanchSubDungeonData(a).GetMaxStage(),
            a = ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsEndlessMode,
            s = this.GetText(1),
            e = (a ? LguiUtil_1.LguiUtil.SetLocalTextNew(s, "FloroRanchStageTarget2", e) : LguiUtil_1.LguiUtil.SetLocalTextNew(s, "FloroRanchStageTarget", e, t), s.SetChangeColor(a, s.changeColor), this.GetItem(7)?.SetUIActive(a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "FloroRanchDayNum", i._lu), ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(MathUtils_1.MathUtils.LongToNumber(i.j6n)));
        this.GetText(4)?.SetText(e), this.GetText(5)?.SetText(MathUtils_1.MathUtils.LongToNumber(i.DS_).toString())
    }
}
exports.FloroRanchPhaseTargetView = FloroRanchPhaseTargetView;
//# sourceMappingURL=FloroRanchPhaseTargetView.js.map