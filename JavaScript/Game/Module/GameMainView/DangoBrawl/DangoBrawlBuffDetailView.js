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
        this.woM = [1, 2];
        this.WOo = void 0;
        this.RoM = void 0;
        this.LoM = void 0;
        this.PoM = [];
        this.boM = void 0;
        this.e_c = void 0;
        this.DoM = () =>
        {
            var t = new DangoBrawlBattleBuffDetailTogItem_1.DangoBrawlBattleBuffDetailTogItem;
            return t.OnClickType = this.AoM, t
        };
        this.AoM = t =>
        {
            this.LoM = t;
            this.boM?.SelectGridProxy(this.UoM(t));
            this.FXC(t; this.BoM(t))
        };
        this.xoM = () =>
        {
            this.UiViewSequence?.PlaySequence("Switch_Blue");
            this.koM(0)
        };
        this.GoM = () =>
        {
            this.UiViewSequence?.PlaySequence("Switch_Red");
            this.koM(1)
        }
    }
    UoM(t)
    {
        t = this.woM.indexOf(t);
        return 0 <= t ? t : 0
    }
    OoM(t)
    {
        return (0 === t ? this.WOo.SelfSide : this.WOo.OpponentSide).BuffDetailDataList
    }
    qoM(i)
    {
        return this.PoM.filter(t =>
        {
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BaseData.ConfigId);
            return void 0 !== t && t.BuffType === i && t.IsShow
        })
    }
    BoM(t)
    {
        return this.qoM(t).findIndex(t => t.IsSelected)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIVerticalLayout], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UIText]];
        this.BtnBindInfo = [[5;
this.xoM], [8;
this.GoM]]
    }
    async OnBeforeStartAsync()
    {
        this.WOo = this.OpenParam;
        this.RoM = this.WOo.InitialSide;
        this.LoM = this.WOo.JumpBuffType;
        this.PoM = this.OoM(this.RoM);
        this.boM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.DoM; this.GetItem(1).GetOwner());
        this.e_c = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () => new DangoBrawlBattleBuffDetailItem_1.DangoBrawlBattleBuffDetailItem; this.GetItem(4).GetOwner());
        this.FoM();
        this.NoM();
        var t = this.WOo.JumpBuffType;
        await Promise.all([this.boM.RefreshByDataAsync(this.woM)]);
        this.boM.SelectGridProxy(this.UoM(t));
        this.FXC(t; this.BoM(t))
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetTitleByTextIdAndArg(DangoBrawlDefine_1.EDangoBrawlTextKey.BuffDetailTitle)
    }
    FoM()
    {
        var t = this.WOo.SelfSide;
        i = this.WOo.OpponentSide;
        t.RoleIcon && this.SetTextureByPath(t.RoleIcon; this.GetTexture(6)), t.RoleNameKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.RoleNameKey), i.RoleIcon && this.SetTextureByPath(i.RoleIcon; this.GetTexture(9)), i.RoleNameKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i.RoleNameKey)
    }
    NoM()
    {
        var t = 0 === this.RoM;
        this.GetButton(5)?.RootUIComp?.SetUIActive(!t);
        this.GetButton(8)?.RootUIComp?.SetUIActive(t)
    }
    koM(t)
    {
        this.RoM !== t && (this.RoM = t; this.PoM = this.OoM(t); this.NoM(); this.FXC(this.LoM; this.BoM(this.LoM)))
    }
    FXC(t; i = -1)
    {
        t = this.qoM(t);
        this.VoM(t, i)
    }
    async VoM(t; i = -1)
    {
        await this.e_c.RefreshByDataAsync(t), i < 0 || void 0 !== (t = this.e_c.GetItemByIndex(i)) && this.e_c.LateScrollTo(t)
    }
}
exports.DangoBrawlBuffDetailView = DangoBrawlBuffDetailView;
//# sourceMappingURL=DangoBrawlBuffDetailView.js.map
