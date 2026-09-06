"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffSubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActivityController_1 = require("../../Activity/ActivityController");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../Activity/View/SubView/ActivitySubViewGeneralInfo");
LguiUtil_1 = require("../../Util/LguiUtil");
class SheriffSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.t4f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.zdp = e =>
        {
            e === this.ActivityBaseData?.Id && this.c9v()
        };
        this._Qm = () =>
        {
            var e = ModelManager_1.ModelManager.SheriffModel,
                {
                    Spent: t,
                    AllNum: i
                } = e.GetShopGoodsPriceInfo();
            LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "Sheriff_Shop_2", t, i);
            this.GetItem(3).SetUIActive(e.CheckShopRedDot())
        };
        this.jho = () =>
        {
            ModelManager_1.ModelManager.SheriffModel.ClearShopRedDot(), UiManager_1.UiManager.OpenView("SheriffShopView", void 0, (e, t) =>
            {
                e && UiManager_1.UiManager.GetViewByName("CommonActivityView")?.AddChildViewById(t)
            })
        };
        this.tWt = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                ActivityControllerHolder_1.ActivityControllerHolder.SheriffController?.OpenSheriffMap()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.jho]]
    }
    async OnBeforeStartAsync()
    {
        this.t4f.SetData(this.ActivityBaseData), await Promise.all([this.t4f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())])
    }
    OnStart()
    {
        this._Qm();
        this.G_l();
        this.c9v()
    }
    OnRefreshView()
    {
        this._Qm();
        this.G_l();
        this.c9v()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods; this._Qm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSheriffShopRedDotRefresh; this._Qm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.zdp)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods; this._Qm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSheriffShopRedDotRefresh; this._Qm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.zdp)
    }
    c9v()
    {
        this.t4f.SetFunctionRedDotVisible(this.ActivityBaseData?.IsUnlockRedDotActive() ?? !1)
    }
    G_l()
    {
        this.t4f.SetClickFunc(this.tWt);
        this.t4f.SetBtnText("Activity_110600001_Go")
    }
}
exports.SheriffSubView = SheriffSubView;
//# sourceMappingURL=SheriffSubView.js.map
