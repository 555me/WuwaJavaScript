"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KingShipResultView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    GeneralLogicTreeController_1 = require("../GeneralLogicTree/GeneralLogicTreeController"),
    KingShipUtil_1 = require("./KingShipUtil");
class KingShipResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.$It = !1, this.Ubu = 0, this.DWu = 0, this.aRo = () => {
            var i;
            this.$It && GeneralLogicTreeController_1.GeneralLogicTreeController.RequestFinishUiGameplay(
                Protocol_1.Aki.Protocol.h3s.Proto_Reigns, this.Ubu.toString()), this.$It && this.DWu ? (
                i = KingShipUtil_1.KingShipUtil.GetKingShipOpenData(this.DWu), UiManager_1.UiManager
                .OpenView("KingShipLoadingView", i, () => {
                    this.CloseMe()
                })) : this.CloseMe()
        }, this.Jvt = () => {
            this.$It && GeneralLogicTreeController_1.GeneralLogicTreeController.RequestFinishUiGameplay(
                Protocol_1.Aki.Protocol.h3s.Proto_Reigns, this.Ubu.toString()), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.Jvt],
            [5, this.aRo]
        ]
    }
    OnStart() {
        var i = this.OpenParam,
            i = (this.$It = i.IsSuccess, this.Ubu = i.ReignsId, this.DWu = i.NextReignsId, i.CardId),
            e = PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" + i + "_CardDesc"),
            e = (this.GetText(3)
                .SetText(e), PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" + i + "_CardTitle")),
            e = (this.GetText(0)
                .SetText(e), PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" + i + "_CardHeader"));
        this.GetText(1)
            .SetText(e)
    }
}
exports.KingShipResultView = KingShipResultView;
//# sourceMappingURL=KingShipResultView.js.map
