"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
TabViewComponent_1 = require("../../../../../Common/TabComponent/TabViewComponent");
DynamicTabConfig_1 = require("../../../../../DynamicTab/DynamicTabConfig");
HelpController_1 = require("../../../../../Help/HelpController");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlHandBookTabItem_1 = require("./DangoBrawlHandBookTabItem");
class DangoBrawlHandBookView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.zFd = void 0;
        this.hcM = void 0;
        this.lqe = void 0;
        this.yvt = [];
        this.Tvt = void 0;
        this.lcM = void 0;
        this.ERf = e =>
        {
            var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData;
            void 0 !== t && t.Id === e && this._cM()
        };
        this.pqe = (e, t) =>
        {
            void 0 !== this.lcM && this.lcM.SetToggleState(0);
            this.lcM = t;
            this.lcM.SetToggleState(1);
            t = this.yvt[e];
            e = t.ChildViewName;
            this.Tvt.ToggleCallBack(t, e, void 0; this.OpenParam)
        };
        this.dpt = () =>
        {
            HelpController_1.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.HandBookHelpId)
        };
        this.Rvt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.yvt = (new DynamicTabConfig_1.DynamicTabConfig).GetViewTabList("DangoBrawlHandBookView");
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.zFd = new DangoBrawlHandBookTabItem_1.DangoBrawlHandBookTabItem;
        this.hcM = new DangoBrawlHandBookTabItem_1.DangoBrawlHandBookTabItem;
        this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(3)), await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.zFd.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.hcM.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())]);
        this.lqe.SetHelpCallBack(this.dpt);
        this.lqe.SetCloseCallBack(this.Rvt);
        this.zFd.RefreshTabIndex(DangoBrawlInterface_1.EDangoBrawlHandBookTab.Item);
        this.hcM.RefreshTabIndex(DangoBrawlInterface_1.EDangoBrawlHandBookTab.Occupation);
        this.zFd.OnClickToggleBack = this.pqe;
        this.hcM.OnClickToggleBack = this.pqe;
        this._cM(), (this.ucM() === DangoBrawlInterface_1.EDangoBrawlHandBookTab.Occupation ? this.hcM : this.zFd).SetToggleState(1, !0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    _cM()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData;
        this.zFd?.SetRedDotVisible(!0 === e?.HasNewItemRedDot());
        this.hcM?.SetRedDotVisible(!1)
    }
    OnBeforeShow()
    {
        this._cM()
    }
    OnBeforeDestroy()
    {
        this.Tvt?.DestroyTabViewComponent();
        this.Tvt = void 0
    }
    ucM()
    {
        var e = this.OpenParam;
        return e instanceof DangoBrawlInterface_1.DangoBrawlHandBookViewOpenData ? e.Tab : "number" == typeof e ? e : DangoBrawlInterface_1.EDangoBrawlHandBookTab.Item
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (0 !== e.length)
        {
            var t = this.Tvt?.GetCurrentTabView();
            if (void 0 !== t)
            {
                if (2 === e.length && "CoreItem" === e[0])
                {
                    var i = Number.parseInt(e[1], 10);
                    if (!Number.isNaN(i)) return void 0 !== (i = t.GetWeaponItemRootItem(i)) ? [i, i] : void 0
                }
                return 1 === e.length && "CombineInfoBtn" === e[0] && void 0 !== (i = t.GetItemTipsCombineInfoItem()) ? [i, i] : void 0
            }
        }
    }
}
exports.DangoBrawlHandBookView = DangoBrawlHandBookView;
//# sourceMappingURL=DangoBrawlHandBookView.js.map
