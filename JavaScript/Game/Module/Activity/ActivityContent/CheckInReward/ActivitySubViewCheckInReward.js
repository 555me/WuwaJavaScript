"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewCheckInReward = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoginDefine_1 = require("../../../Login/Data/LoginDefine");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityTimePointRewardController_1 = require("../TimePointReward/ActivityTimePointRewardController");
CheckInRewardCard_1 = require("./CheckInRewardCard");
CheckInRewardDefine_1 = require("./CheckInRewardDefine");
class ActivitySubViewCheckInReward extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.HwS = [2, 3];
        this.ActivityTimePointRewardData = void 0;
        this.jwS = [];
        this.wNe = e =>
        {
            this.ActivityBaseData.Id === e && this.Z3e()
        };
        this.UFe = () =>
        {
            var i = [];
            t = this.ActivityTimePointRewardData.GetRewardDataList();
            for (let e = 0; e < this.HwS.length; e++) 1 === t[e].RewardState && i.push(t[e].Id);
            0 !== i.length && ActivityControllerHolder_1.ActivityControllerHolder.ActivityTimePointRewardController.GetBatchRewardById(ActivityTimePointRewardController_1.CHECK_IN_REWARD_ACTIVITY_ID, i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UITexture]]
    }
    OnSetData()
    {
        this.ActivityTimePointRewardData = this.ActivityBaseData
    }
    async OnBeforeStartAsync()
    {
        var i = [];
        for (let e = 0; e < this.HwS.length; e++)
        {
            var t;
            r = this.GetButton(this.HwS[e])?.GetOwner();
            r ? (t = new CheckInRewardCard_1.CheckInRewardCard, (this.jwS[e] = t).OnClickAction = this.UFe, i.push(t.CreateThenShowByActorAsync(r))) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 114, "[ActivitySubViewCheckInReward] 卡片组件缺失", ["ComponentId";
this.HwS[e]])
        }
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(9) === LoginDefine_1.ELoginSex.Girl ? CheckInRewardDefine_1.CheckInRewardDefine.BgPathId_1 : CheckInRewardDefine_1.CheckInRewardDefine.BgPathId_2;
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        i.push(this.SetTextureAsync(e; this.GetTexture(7))), await Promise.all(i)
    }
    OnStart()
    {
        this.$wS();
        this.FNe()
    }
    OnTimer(e)
    {
        this.FNe()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    async OnBeforeShowSelfAsync()
    {
        await this.Z3e()
    }
    async Z3e()
    {
        var i = this.ActivityTimePointRewardData.GetRewardDataList();
        for (let e = 0; e < this.HwS.length; e++) this.jwS[e].SetItemTexturePath(e);
        this.jwS[e].Refresh(i[e])
    }
    $wS()
    {
        var e = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(ActivityTimePointRewardController_1.CHECK_IN_REWARD_ACTIVITY_ID);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Desc)
    }
    FNe()
    {
        var [e, i] = this.GetTimeVisibleAndRemainTime();
        this.GetText(1).SetActive(e), e && this.GetText(1).SetText(i)
    }
}
exports.ActivitySubViewCheckInReward = ActivitySubViewCheckInReward;
//# sourceMappingURL=ActivitySubViewCheckInReward.js.map
