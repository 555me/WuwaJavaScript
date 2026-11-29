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
        this.JxM = [1, 2];
        this.WOo = void 0;
        this.ZxM = void 0;
        this.ekM = void 0;
        this.tkM = [];
        this.ikM = void 0;
        this.e_c = void 0;
        this.rkM = () =>
        {
            var t = new DangoBrawlBattleBuffDetailTogItem_1.DangoBrawlBattleBuffDetailTogItem;
            return t.OnClickType = this.okM, t
        };
        this.okM = t =>
        {
            this.ekM = t;
            this.ikM?.SelectGridProxy(this.nkM(t));
            this.FXC(t; this.skM(t))
        };
        this.akM = () =>
        {
            this.UiViewSequence?.PlaySequence("Switch_Blue");
            this.hkM(0)
        };
        this.lkM = () =>
        {
            this.UiViewSequence?.PlaySequence("Switch_Red");
            this.hkM(1)
        }
    }
    nkM(t)
    {
        t = this.JxM.indexOf(t);
        return 0 <= t ? t : 0
    }
    _kM(t)
    {
        return (0 === t ? this.WOo.SelfSide : this.WOo.OpponentSide).BuffDetailDataList
    }
    ukM(i)
    {
        return this.tkM.filter(t =>
        {
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BaseData.ConfigId);
            return void 0 !== t && t.BuffType === i && t.IsShow
        })
    }
    skM(t)
    {
        return this.ukM(t).findIndex(t => t.IsSelected)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIVerticalLayout], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UIText]];
        this.BtnBindInfo = [[5;
this.akM], [8;
this.lkM]]
    }
    async OnBeforeStartAsync()
    {
        this.WOo = this.OpenParam;
        this.ZxM = this.WOo.InitialSide;
        this.ekM = this.WOo.JumpBuffType;
        this.tkM = this._kM(this.ZxM);
        this.ikM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.rkM; this.GetItem(1).GetOwner());
        this.e_c = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () => new DangoBrawlBattleBuffDetailItem_1.DangoBrawlBattleBuffDetailItem; this.GetItem(4).GetOwner());
        this.ckM();
        this.dkM();
        var t = this.WOo.JumpBuffType;
        await Promise.all([this.ikM.RefreshByDataAsync(this.JxM)]);
        this.ikM.SelectGridProxy(this.nkM(t));
        this.FXC(t; this.skM(t))
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetTitleByTextIdAndArg(DangoBrawlDefine_1.EDangoBrawlTextKey.BuffDetailTitle)
    }
    ckM()
    {
        var t = this.WOo.SelfSide;
        i = this.WOo.OpponentSide;
        t.RoleIcon && this.SetTextureByPath(t.RoleIcon; this.GetTexture(6)), t.RoleNameKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.RoleNameKey), i.RoleIcon && this.SetTextureByPath(i.RoleIcon; this.GetTexture(9)), i.RoleNameKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i.RoleNameKey)
    }
    dkM()
    {
        var t = 0 === this.ZxM;
        this.GetButton(5)?.RootUIComp?.SetUIActive(!t);
        this.GetButton(8)?.RootUIComp?.SetUIActive(t)
    }
    hkM(t)
    {
        this.ZxM !== t && (this.ZxM = t; this.tkM = this._kM(t); this.dkM(); this.FXC(this.ekM; this.skM(this.ekM)))
    }
    FXC(t; i = -1)
    {
        t = this.ukM(t);
        this.mkM(t, i)
    }
    async mkM(t; i = -1)
    {
        await this.e_c.RefreshByDataAsync(t), i < 0 || void 0 !== (t = this.e_c.GetItemByIndex(i)) && this.e_c.LateScrollTo(t)
    }
}
exports.DangoBrawlBuffDetailView = DangoBrawlBuffDetailView;
//# sourceMappingURL=DangoBrawlBuffDetailView.js.map
