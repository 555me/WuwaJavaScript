"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonH5SubView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityController_1 = require("../../../ActivityController");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class CommonH5SubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.CommonInfoPanel = void 0;
        this.rcr = void 0;
        this.tmu = () =>
        {
            return this.ActivityBaseData.GetRewardClaimState()
        };
        this.AOe = () =>
        {
            this.BNe()
        };
        this.Jk_ = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e = this.ActivityBaseData;
                ActivityControllerHolder_1.ActivityControllerHolder.CommonH5Controller.HandleOnEnterClick(e)
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetItem(0);
        t = this.ActivityBaseData;
        t = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(t.GetBgPrefabPath(), e);
        t && (this.rcr = new UiSequencePlayer_1.UiSequencePlayer(t.GetComponentByClass(UE.UIItem.StaticClass())); this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo; this.CommonInfoPanel.SetData(this.ActivityBaseData); this.CommonInfoPanel.SetClickFunc(this.Jk_); this.CommonInfoPanel.SetShowReceivedCallBack(this.tmu); e = this.GetItem(1).GetOwner(), await this.CommonInfoPanel.CreateThenShowByActorAsync(e))
    }
    OnBeforeShow()
    {
        this.BNe();
        this.CommonInfoPanel.SetBtnText("Activity_Exploration_Go");
        this.rcr.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonH5ActivityRedDot; this.AOe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonH5ActivityRedDot; this.AOe)
    }
    BNe()
    {
        var e = this.ActivityBaseData.RedPointShowState;
        this.CommonInfoPanel.SetFunctionRedDotVisible(e)
    }
}
exports.CommonH5SubView = CommonH5SubView;
//# sourceMappingURL=CommonH5SubView.js.map
