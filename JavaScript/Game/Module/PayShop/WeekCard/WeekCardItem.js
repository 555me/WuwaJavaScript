"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeekCardItem = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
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
        this.p5t = () =>
        {

            1 === this.DIe && ControllerHolder_1.ControllerHolder.WeekCardController.RequestWeekCardReward(this.mLg)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.p5t]]
    }
    OnStart()
    {

        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => new WeekCardRewardGrid_1.WeekCardRewardGrid)
    }
    Refresh(e)
    {

        this.mLg = e.mkf;
        this.DIe = e.H6n;
        this.fLg = e.fkf;
        this.Tqm = Number(MathUtils_1.MathUtils.LongToBigInt(e.gkf));
        this.gLg = Object.entries(e.gRf).map(([e, t]) => [Number(e), t]);
        this.CLg = ModelManager_1.ModelManager.WeekCardModel.GetHasBuyWeekCard();
        this.RefreshView()
    }
    RefreshView()
    {

        this.H3e.RefreshByData(this.gLg.map(([e, t]) => (
        {

            ItemId: e,
            Count: t
        })));
        this.GetItem(3).SetUIActive(2 !== this.DIe);
        this.GetItem(5).SetUIActive(this.CLg && 1 === this.DIe);
        this.GetItem(6).SetUIActive(this.CLg && 2 === this.DIe);
        this.GetItem(8).SetAlpha(2 === this.DIe ? .5 : 1);
        this.ZAt.SetUiActive(this.CLg && 1 === this.DIe);
        this.GetItem(7).SetUIActive(1 === this.DIe);
        this.RefreshTime()
    }
    RefreshTime()
    {

        var e;
        this.GetText(4).SetUIActive(0 === this.DIe);
        this.CLg ? (e = TimeUtil_1.TimeUtil.SetTimeSecond(this.Tqm - TimeUtil_1.TimeUtil.GetServerTimeStamp()); e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(0 < e ? e : .1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WeekCard_1002", e.CountDownText ?? "")) : 1 === this.fLg ? this.GetText(4).ShowTextNew("WeekCard_1001") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WeekCard_1006"; this.fLg)
    }
}
exports.WeekCardItem = WeekCardItem;
//# sourceMappingURL=WeekCardItem.js.map
