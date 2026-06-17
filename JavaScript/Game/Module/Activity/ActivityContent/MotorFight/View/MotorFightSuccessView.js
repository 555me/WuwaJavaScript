"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightSuccessView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class MotorFightSuccessView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.H3e = void 0, this.W2e = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.cbf = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController
                .ReChallengeMotorFightDungeon()
        }, this.dbf = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.LeaveInstanceDungeon()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIArtText],
            [7, UE.UIItem],
            [8, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [10, this.dbf],
            [11, this.cbf]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        if (e && e.bgg) {
            this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), this.W2e);
            var i, o, r = [];
            for ([i, o] of Object.entries(e.Lgg)) r.push([{
                ItemId: Number(i),
                IncId: 0
            }, o]);
            await this.H3e.RefreshByDataAsync(r);
            let t = 0;
            for (const n of e.bgg.bMs) t += n.m9n;
            this.GetItem(9)
                ?.SetUIActive(e.wgg), this.GetText(0)
                ?.SetText("" + e.bgg.Pgg), this.GetText(2)
                ?.SetText("" + (e.bgg.vDd + t)), this.GetText(4)
                ?.SetText("" + e.bgg.s4g), this.GetArtText(6)
                ?.SetText(e.bgg.Yma.toString());
            var s = e.bgg.Agg;
            s && (this.GetText(1)
                    ?.SetText("+" + s.Ugg), this.GetText(3)
                    ?.SetText("+" + s.aE_), this.GetText(5)
                    ?.SetText("+" + s.a4g)), this.GetItem(7)
                ?.SetUIActive(e.Rgg)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗结算数据异常")
    }
}
exports.MotorFightSuccessView = MotorFightSuccessView;
//# sourceMappingURL=MotorFightSuccessView.js.map
