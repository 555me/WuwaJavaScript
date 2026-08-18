"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateBonusViewContent = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
GachaAccumulateBonusContentBase_1 = require("../GachaAccumulateBonusContentBase");
GachaAccumulateRewardItem_1 = require("./GachaAccumulateRewardItem");
class GachaAccumulateBonusViewContent extends GachaAccumulateBonusContentBase_1.GachaAccumulateBonusContentBase
{
    constructor()
    {
        super(...arguments);
        this.rcr = void 0;
        this.eGe = void 0;
        this.xqp = () =>
        {};
        this.d2t = () => new GachaAccumulateRewardItem_1.GachaAccumulateRewardItem;
        this.xpt = () =>
        {
            this.xqp()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIHorizontalLayout], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.xpt]]
    }
    OnStart()
    {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.eGe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.d2t)
    }
    async PlayStartSequence()
    {
        var e = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Start", e)
    }
    async PlayCloseSequence()
    {
        var e = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Close", e)
    }
    SetOnClickBackButtonCallBack(e)
    {
        this.xqp = e
    }
    RefreshView(e)
    {
        var t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 默认奖励刷新", ["累抽组", e], ["当前抽数", t?.CurGachaNum ?? 0], ["奖励档位数", t?.GroupData?.RewardInfos.length ?? 0]);
        this.abn(e);
        this.v4e(e)
    }
    async v4e(t)
    {
        var a = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(t);
        i = [];
        for (let e = 0; e < a.GroupData.RewardInfos.length; e++)
        {
            var r = 0 < e ? a.GroupData.RewardInfos[e - 1] : void 0;
            s = a.GroupData.RewardInfos[e];
            u = new GachaAccumulateRewardItem_1.GachaAccumulateRewardItemData;
            u.AccumulateId = t;
            u.Data = s;
            u.LastData = r;
            u.IfSpecial = s.GetIfResonantGift(), i.push(u)
        }
        await this.eGe.RefreshByDataAsync(i);
        this.eGe.BindLateUpdate(() =>
        {
            this.RefreshSlider();
            this.eGe.UnBindLateUpdate()
        })
    }
    RefreshSlider()
    {
        var t = this.eGe.GetDisplayGridNum();
        if (1 < t)
        {
            var a = this.eGe.GetGrid(1).GetAnchorOffsetX() - this.eGe.GetGrid(0).GetAnchorOffsetX();
            for (let e = 1; e < t; e++) this.eGe.GetLayoutItemByIndex(e).RefreshSpriteWidth(a)
        }
    }
    abn(e)
    {
        var t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e).GroupData.RewardInfos;
        t = t[t.length - 1].GachaNum;
        e = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e).CurGachaNum;
        t <= e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "GachaAccumulateAllFinishProgressText") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "GachaAccumulateProgressText", e, t)
    }
}
exports.GachaAccumulateBonusViewContent = GachaAccumulateBonusViewContent;
//# sourceMappingURL=GachaAccumulateBonusViewContent.js.map
