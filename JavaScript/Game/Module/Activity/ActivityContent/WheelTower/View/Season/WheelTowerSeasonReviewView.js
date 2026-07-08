"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSeasonReviewView = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
WheelTowerSeasonMedalItem_1 = require("./WheelTowerSeasonMedalItem");
WheelTowerStageMedalItem_1 = require("./WheelTowerStageMedalItem");
class WheelTowerSeasonReviewView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Usv = void 0;
        this.w0f = void 0;
        this.Esv = () => new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem;
        this.Dsv = () => new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem;
        this.tWt = () =>
        {
            this.CloseMe()
        };
        this.Fwn = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.OpenSeasonMedalView(this.Gsv(), !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIHorizontalLayout], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[7;
this.tWt], [8;
this.Fwn]]
    }
    OnStart()
    {
        var e = "S" + this.Gsv();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "NewTower_medalreview", e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "NewTower_SeasonMedal", e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "NewTower_Endlessmodereview", e);
        this.Usv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.Esv);
        this.w0f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.Dsv);
        this.ksv();
        this.A0f()
    }
    ksv()
    {
        var e = this.Gsv();
        const i = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(e, 0);
        e = i.map((e, t) => (
        {
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0,
            HideDetails: !0
        }));
        this.Usv?.RefreshByData(e)
    }
    A0f()
    {
        var e = this.Gsv();
        const i = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(e, 1);
        e = i.map((e, t) => (
        {
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0
        }));
        this.w0f?.RefreshByData(e)
    }
    Gsv()
    {
        return this.OpenParam?.SeasonId ?? ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId()
    }
}
exports.WheelTowerSeasonReviewView = WheelTowerSeasonReviewView;
//# sourceMappingURL=WheelTowerSeasonReviewView.js.map
