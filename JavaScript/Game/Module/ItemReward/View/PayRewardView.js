"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayRewardView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiInteractLogReport_1 = require("../../../Ui/LogReport/UiInteractLogReport");
ItemRewardController_1 = require("../ItemRewardController");
CommonRewardComponent_1 = require("./CommonRewardComponent");
class PayRewardView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.UMC = void 0;
        this.$Ge = () =>
        {
            var e = this.xMC();
            e ? this.BMC(e) : (UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(10); this.CloseMe())
        };
        this.JSi = () =>
        {
            this.UiViewSequence?.PlaySequencePurely("Start01", !0)
        };
        this.dSt = () =>
        {
            this.UMC?.OnClickMaskButton()
        }
    }
    GetItemForComponent(e)
    {
        return this.GetItem(e)
    }
    GetTextForComponent(e)
    {
        return this.GetText(e)
    }
    GetGridLayoutForComponent(e)
    {
        return this.GetGridLayout(e)
    }
    GetButtonForComponent(e)
    {
        return this.GetButton(e)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIGridLayout]];
        this.BtnBindInfo = [[0;
this.dSt]]
    }
    OnAddEventListener()
    {
        this.UMC?.AddEventListener()
    }
    OnRemoveEventListener()
    {
        this.UMC?.RemoveEventListener()
    }
    async OnCreateAsync()
    {
        var e = {
            OnCloseView: this.$Ge,
            OnRefreshView: this.JSi
        };
        return this.UMC = new CommonRewardComponent_1.CommonRewardComponent(this,
        {
            TitleText: 1,
            TitlePanelItem: 2,
            RewardItemListItem: 3,
            ContinueText: 4,
            LeftButton: 5,
            RightButton: 6,
            RewardItemLoopListItem: 7,
            ListContentItem: 8,
            MaskButton: 0
        }, e), Promise.resolve()
    }
    async OnBeforeStartAsync()
    {
        await this.UMC?.InitializeAsync("PayRewardView")
    }
    OnStart()
    {
        var e = this.xMC();
        e && this.BMC(e)
    }
    BMC(e)
    {
        this.UMC?.OnRefreshRewardView(e);
        e = e.GetRewardInfo().AudioId;
        ItemRewardController_1.ItemRewardController.PlayAudio(e)
    }
    OnAfterPlayStartSequence()
    {
        this.UiViewSequence.PlaySequence("Switch")
    }
    OnAfterShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnShowRewardView)
    }
    OnBeforePlayCloseSequence()
    {
        this.UiViewSequence.StopSequenceByKey("Switch")
    }
    OnBeforeDestroy()
    {
        this.UMC?.HandleCloseCallback();
        this.UMC?.Destroy();
        this.UMC = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCloseRewardView), ModelManager_1.ModelManager.ItemRewardModel.ClearCurrentRewardData()
    }
    xMC()
    {
        var e = ModelManager_1.ModelManager.ItemRewardModel.CacheCommonRewardDataList;
        if (0 < e.length)
        {
            e = e.shift();
            if (e) return e
        }
    }
}
exports.PayRewardView = PayRewardView;
//# sourceMappingURL=PayRewardView.js.map
