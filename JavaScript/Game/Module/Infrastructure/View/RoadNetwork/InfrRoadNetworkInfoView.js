"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrRoadNetworkInfoView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
InfrMaterialsDeliveryInfoPanel_1 = require("../MaterialsDelivery/InfrMaterialsDeliveryInfoPanel");
class InfrRoadNetworkInfoView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.LSc = new InfrMaterialsDeliveryInfoPanel_1.InfrMaterialsDeliveryInfoPanel;
        this.CEf = void 0;
        this.i6m = e =>
        {

            this.tPf(e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        await this.QVm()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureSelectRoadNetworkMark; this.i6m)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureSelectRoadNetworkMark; this.i6m)
    }
    async QVm()
    {

        await this.LSc.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(); this.OpenParam.InfoParam)
    }
    OnStart()
    {

        this.tPf(this.OpenParam)
    }
    tPf(e)
    {

        this.CEf = e.CloseCb;
        this.LSc.SetClickBtnBuildCb(e.BuildCb);
        this.LSc.SetClickCaptionCloseBtnCb(() =>
        {

            this.pEf()
        });
        this.LSc.Refresh(e.InfoParam)
    }
    async pEf()
    {

        await this.CloseMeAsync();
        this.CEf?.()
    }
}
exports.InfrRoadNetworkInfoView = InfrRoadNetworkInfoView;
//# sourceMappingURL=InfrRoadNetworkInfoView.js.map
