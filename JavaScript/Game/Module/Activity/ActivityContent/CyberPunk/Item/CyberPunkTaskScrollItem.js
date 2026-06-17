"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CyberPunkTaskScrollItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid");
ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController");
SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class CyberPunkTaskScrollItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.sOn = void 0;
        this.pWp = [];
        this.x_0 = 0;
        this.B_0 = "";
        this.bOe = void 0;
        this.uuf = void 0;
        this.JGe = () =>
        {

            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = () => this.sOn?.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken, t
        };
        this.Fy1 = () =>
        {

            var t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData()?.GetClaimableTaskIds();
            t?.length && ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.RequestTaskReward(t)
        };
        this.Tu1 = () =>
        {

            if (0 < this.x_0 && !(ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData())?.IsFunctionUnlocked(this.x_0)) return void(this.B_0 && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(this.B_0));
            var t = parseInt(this.pWp[0], 10);
            t <= 0 || (t = ConfigManager_1.ConfigManager.SkipInterfaceConfig?.GetAccessPathConfig(t)) && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.Id, t.Val1)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIText]];
        this.BtnBindInfo = [[0;
this.Tu1]]
    }
    OnStart()
    {

        var t = this.GetScrollViewWithScrollbar(5);
        t && (this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(t; this.JGe));
        this.uuf = new ButtonItem_1.ButtonItem(this.GetButton(7).RootUIComp);
        this.uuf.SetFunction(this.Fy1)
    }
    Refresh(t, e, r)
    {

        this.sOn = t;
        var i = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerRewardConfigById(t.Id);
        i && (this.pWp = i.SkipParam ?? []; this.x_0 = i.SkipCondition ?? 0; this.B_0 = i.HintText ?? ""; this.bOe?.RefreshByData(t.RewardList); this.T2e(t); this._Oe(t.Status, i.SkipType))
    }
    GetKey(t, e)
    {

        return t.Id
    }
    ResetScroll()
    {

        this.GetScrollViewWithScrollbar(5)?.SetScrollProgress(1)
    }
    T2e(t)
    {

        this.GetText(4)?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.QuestName) ?? "");
        t = t.GetProgressText();
        this.GetText(8)?.SetText(this.vWp(t))
    }
    vWp(t)
    {

        var e = t.split("/");
        return 2 !== e.length ? t : ([t, e] = e, `<color=#${

parseInt(t,10)===parseInt(e,10)?"fefe22":"ffffff"
}>${

t
}</color>/` + e)
    }
    _Oe(t, e)
    {

        var r = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish;
        i = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken;
        t = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning;
        e = 0 < (e ?? 0);
        o = 0 < this.pWp.length;
        this.GetSprite(2)?.SetUIActive(i);
        this.GetItem(3)?.SetUIActive(i);
        this.GetButton(0)?.RootUIComp?.SetUIActive(t && e && o);
        this.GetText(1)?.SetUIActive(t && (!e || !o)), (this.GetButton(7)?.RootUIComp)?.SetUIActive(r);
        this.uuf?.SetEnableClick(r);
        this.uuf?.SetRedDotVisible(!1);
        this.GetItem(6)?.SetUIActive(r)
    }
}
exports.CyberPunkTaskScrollItem = CyberPunkTaskScrollItem;
//# sourceMappingURL=CyberPunkTaskScrollItem.js.map
