"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CheckInRewardCard = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
CheckInRewardDefine_1 = require("./CheckInRewardDefine");
CheckInRewardItem_1 = require("./CheckInRewardItem");
class CheckInRewardCard extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.WwS = [];
        this.OnClickAction = void 0;
        this.KwS = "";
        this.QwS = "";
        this.XwS = "";
        this.YwS = "";
        this.zwS = [1, 2];
        this.UFe = () =>
        {
            1 === this.Pe?.RewardState && this.OnClickAction?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIText], [4, UE.UIText], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[5;
this.UFe]]
    }
    async OnBeforeStartAsync()
    {
        var i = [];
        for (let e = 0; e < this.zwS.length; e++)
        {
            var t;
            s = this.GetButton(this.zwS[e])?.GetOwner();
            s ? (t = new CheckInRewardItem_1.CheckInRewardItem, (this.WwS[e] = t).OnClickAction = this.UFe, i.push(t.CreateThenShowByActorAsync(s))) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 114, "[ActivitySubViewCheckInReward] 签到按钮组件缺失", ["ComponentId";
this.zwS[e]])
        }
        await Promise.all(i)
    }
    Refresh(e)
    {
        this.Pe = e;
        this.sbi();
        this.JwS();
        this.ZwS()
    }
    sbi()
    {
        let e = 0;
        for (const i of ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(this.Pe.Id).Rewards) this.WwS[e++].Refresh(this.Pe, i.Item1, i.Item2)
    }
    JwS()
    {
        var e = this.Pe.CurrentCheckInCount;
        i = this.Pe.ConditionCount;
        e = e < i ? `<color=${CheckInRewardDefine_1.CheckInRewardDefine.TxtTimeMaskColor}>${e}</color>/` + i : `<color=${CheckInRewardDefine_1.CheckInRewardDefine.TxtTimeNormalColor}>${i}</color>/` + i;
        this.GetText(3).SetText(e)
    }
    ZwS()
    {
        switch (this.Pe?.RewardState)
        {
            case 0:
                return this.eLS(!0, !1, !1, !1, !1);
                this.WwS[0].SetTextIcon(this.QwS);
                this.WwS[1].SetTextIcon(this.YwS);
                this.GetButton(5)?.SetSelfInteractive(!1), void LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), CheckInRewardDefine_1.CheckInRewardDefine.TxtRewardNormal);
            case 1:
                return this.eLS(!1, !0, !1, !1, !0);
                this.WwS[0].SetTextIcon(this.KwS);
                this.WwS[1].SetTextIcon(this.XwS);
                this.GetButton(5)?.SetSelfInteractive(!0), void LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), CheckInRewardDefine_1.CheckInRewardDefine.TxtRewardReceive);
            case 2:
                this.eLS(!1, !1, !0, !0, !1);
                this.WwS[0].SetTextIcon(this.QwS);
                this.WwS[1].SetTextIcon(this.YwS);
                this.GetButton(5)?.SetSelfInteractive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), CheckInRewardDefine_1.CheckInRewardDefine.TxtRewardFinished)
        }
    }
    eLS(e, i, t, s, h)
    {
        this.GetItem(6)?.SetUIActive(e);
        this.GetItem(7)?.SetUIActive(i);
        this.GetItem(8)?.SetUIActive(t);
        this.GetItem(9)?.SetUIActive(s);
        this.GetItem(0)?.SetUIActive(h)
    }
    SetItemTexturePath(e = 0)
    {
        0 === e ? (this.KwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon01Hor; this.QwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon01Nor; this.XwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon02Hor; this.YwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon02Nor) : (this.KwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon01Hor; this.QwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon01Nor; this.XwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon03Hor; this.YwS = CheckInRewardDefine_1.CheckInRewardDefine.TextIcon03Nor)
    }
}
exports.CheckInRewardCard = CheckInRewardCard;
//# sourceMappingURL=CheckInRewardCard.js.map
