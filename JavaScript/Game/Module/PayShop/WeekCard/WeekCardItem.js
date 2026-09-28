"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardItem = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
WeekCardRewardGrid_1 = require("./WeekCardRewardGrid");
class WeekCardItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.mLg = 0;
        this.DIe = 0;
        this.fLg = 0;
        this.Tqm = 0;
        this.gLg = [];
        this.CLg = !1;
        this.ZAt = new ButtonItem_1.ButtonItem;
        this.H3e = void 0;
        this.HLn = void 0;
        this.p5t = () =>
        {
            1 === this.DIe && this.HLn?.OnReceiveReward(this.mLg)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.p5t]]
    }
    OnStart()
    {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => new WeekCardRewardGrid_1.WeekCardRewardGrid)
    }
    Refresh(t, i)
    {
        this.HLn = t;
        this.mLg = i.mkf;
        this.DIe = i.H6n;
        this.fLg = i.fkf;
        this.Tqm = Number(MathUtils_1.MathUtils.LongToBigInt(i.gkf));
        this.gLg = Object.entries(i.gRf).map(([t, i]) => [Number(t), i]);
        this.CLg = t.IsBuy();
        this.RefreshView()
    }
    RefreshView()
    {
        this.H3e.RefreshByData(this.gLg.map(([t, i]) => (
        {
            ItemId: t,
            Count: i
        })));
        this.GetItem(3).SetUIActive(2 !== this.DIe);
        this.GetItem(5).SetUIActive(this.CLg && 1 === this.DIe);
        this.GetItem(6).SetUIActive(this.CLg && 2 === this.DIe);
        this.GetItem(8).SetAlpha(2 === this.DIe ? .5 : 1);
        this.ZAt.SetUiActive(this.CLg && 1 === this.DIe);
        this.GetItem(7).SetUIActive(1 === this.DIe);
        this.It1();
        this.RefreshTime()
    }
    It1()
    {
        var t = this.HLn?.GetContentRewardTexturePath(this.mLg);
        t && this.SetTextureByPath(t; this.GetTexture(9))
    }
    RefreshTime()
    {
        var t;
        this.GetText(4).SetUIActive(0 === this.DIe);
        this.CLg ? (t = TimeUtil_1.TimeUtil.SetTimeSecond(this.Tqm - TimeUtil_1.TimeUtil.GetServerTimeStamp()); t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(0 < t ? t : .1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WeekCard_1002", t.CountDownText ?? "")) : 1 === this.fLg ? this.GetText(4).ShowTextNew("WeekCard_1001") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WeekCard_1006"; this.fLg)
    }
}
exports.WeekCardItem = WeekCardItem;
//# sourceMappingURL=WeekCardItem.js.map
