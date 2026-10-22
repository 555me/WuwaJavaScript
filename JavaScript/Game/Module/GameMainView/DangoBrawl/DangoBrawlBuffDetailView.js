"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBuffDetailView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
DangoBrawlBattleBuffDetailItem_1 = require("./Item/DangoBrawlBattleBuffDetailItem");
DangoBrawlBattleBuffDetailTogItem_1 = require("./Item/DangoBrawlBattleBuffDetailTogItem");
class DangoBrawlBuffDetailView extends UiViewBase_1.UiViewBase
{
    constructor(t)
    {
        super(t);
        this.QyM = [1, 2];
        this.WOo = void 0;
        this.XyM = void 0;
        this.YyM = void 0;
        this.zyM = [];
        this.JyM = void 0;
        this.e_c = void 0;
        this.ZyM = () =>
        {
            var t = new DangoBrawlBattleBuffDetailTogItem_1.DangoBrawlBattleBuffDetailTogItem;
            return t.OnClickType = this.eSM, t
        };
        this.eSM = t =>
        {
            this.YyM = t;
            this.JyM?.SelectGridProxy(this.tSM(t));
            this.FXC(t; this.iSM(t))
        };
        this.rSM = () =>
        {
            this.UiViewSequence?.PlaySequence("Switch_Blue");
            this.oSM(0)
        };
        this.nSM = () =>
        {
            this.UiViewSequence?.PlaySequence("Switch_Red");
            this.oSM(1)
        }
    }
    tSM(t)
    {
        t = this.QyM.indexOf(t);
        return 0 <= t ? t : 0
    }
    sSM(t)
    {
        return (0 === t ? this.WOo.SelfSide : this.WOo.OpponentSide).BuffDetailDataList
    }
    aSM(i)
    {
        return this.zyM.filter(t =>
        {
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BaseData.ConfigId);
            return void 0 !== t && t.BuffType === i && t.IsShow
        })
    }
    iSM(t)
    {
        return this.aSM(t).findIndex(t => t.IsSelected)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIVerticalLayout], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UIText]];
        this.BtnBindInfo = [[5;
this.rSM], [8;
this.nSM]]
    }
    async OnBeforeStartAsync()
    {
        this.WOo = this.OpenParam;
        this.XyM = this.WOo.InitialSide;
        this.YyM = this.WOo.JumpBuffType;
        this.zyM = this.sSM(this.XyM);
        this.JyM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.ZyM; this.GetItem(1).GetOwner());
        this.e_c = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () => new DangoBrawlBattleBuffDetailItem_1.DangoBrawlBattleBuffDetailItem; this.GetItem(4).GetOwner());
        this.hSM();
        this.lSM();
        var t = this.WOo.JumpBuffType;
        await Promise.all([this.JyM.RefreshByDataAsync(this.QyM)]);
        this.JyM.SelectGridProxy(this.tSM(t));
        this.FXC(t; this.iSM(t))
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetTitleByTextIdAndArg(DangoBrawlDefine_1.EDangoBrawlTextKey.BuffDetailTitle)
    }
    hSM()
    {
        var t = this.WOo.SelfSide;
        i = this.WOo.OpponentSide;
        t.RoleIcon && this.SetTextureByPath(t.RoleIcon; this.GetTexture(6)), t.RoleNameKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.RoleNameKey), i.RoleIcon && this.SetTextureByPath(i.RoleIcon; this.GetTexture(9)), i.RoleNameKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i.RoleNameKey)
    }
    lSM()
    {
        var t = 0 === this.XyM;
        this.GetButton(5)?.RootUIComp?.SetUIActive(!t);
        this.GetButton(8)?.RootUIComp?.SetUIActive(t)
    }
    oSM(t)
    {
        this.XyM !== t && (this.XyM = t; this.zyM = this.sSM(t); this.lSM(); this.FXC(this.YyM; this.iSM(this.YyM)))
    }
    FXC(t; i = -1)
    {
        t = this.aSM(t);
        this._SM(t, i)
    }
    async _SM(t; i = -1)
    {
        await this.e_c.RefreshByDataAsync(t), i < 0 || void 0 !== (t = this.e_c.GetItemByIndex(i)) && this.e_c.LateScrollTo(t)
    }
}
exports.DangoBrawlBuffDetailView = DangoBrawlBuffDetailView;
//# sourceMappingURL=DangoBrawlBuffDetailView.js.map
