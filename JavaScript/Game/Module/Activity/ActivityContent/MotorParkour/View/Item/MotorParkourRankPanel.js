"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourRankPanel = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
MotorParkourGameRankItem_1 = require("./MotorParkourGameRankItem");
class MotorParkourRankPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.sbf = void 0;
        this.Zed = 0;
        this.Nn1 = () =>
        {

            return new MotorParkourGameRankItem_1.MotorParkourGameRankItem
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIVerticalLayout], [2, UE.UIItem]]
    }
    OnStart()
    {

        this.sbf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.Nn1);
        this.Zed = CommonParamById_1.configCommonParamById.GetIntConfig("MotorRacingRoundTime") ?? 3e3
    }
    RefreshRankList(e)
    {

        this.sbf.RefreshByData(e, () =>
        {

            this.SetActive(!0), TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {

                this.SetActive(!1)
            }; this.Zed)
        }, !0)
    }
}
exports.MotorParkourRankPanel = MotorParkourRankPanel;
//# sourceMappingURL=MotorParkourRankPanel.js.map
