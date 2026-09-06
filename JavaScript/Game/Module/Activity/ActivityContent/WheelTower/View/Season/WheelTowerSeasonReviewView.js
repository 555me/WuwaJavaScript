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
        this.Z_v = void 0;
        this.w0f = void 0;
        this.j_v = () => new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem;
        this.euv = () => new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem;
        this.tWt = () =>
        {
            this.CloseMe()
        };
        this.Fwn = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.OpenSeasonMedalView(this.ouv(), !0)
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
        var e = "S" + this.ouv();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "NewTower_medalreview", e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "NewTower_SeasonMedal", e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "NewTower_Endlessmodereview", e);
        this.Z_v = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.j_v);
        this.w0f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.euv);
        this.ruv();
        this.A0f()
    }
    ruv()
    {
        var e = this.ouv();
        const i = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(e, 0);
        e = i.map((e, t) => (
        {
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0,
            HideDetails: !0,
            HideMedalPnl: !0
        }));
        this.Z_v?.RefreshByData(e)
    }
    A0f()
    {
        var e = this.ouv();
        const i = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(e, 1);
        e = i.map((e, t) => (
        {
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0
        }));
        this.w0f?.RefreshByData(e)
    }
    ouv()
    {
        return this.OpenParam?.SeasonId ?? ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId()
    }
}
exports.WheelTowerSeasonReviewView = WheelTowerSeasonReviewView;
//# sourceMappingURL=WheelTowerSeasonReviewView.js.map
