"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var r;
    o = arguments.length;
    a = o < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(r = e[h]) && (a = (o < 3 ? r(a) : 3 < o ? r(t, i, a) : r(t, i)) || a);
    return 3 < o && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SurvivorsRogueCardBase = void 0;
const UE = require("ue");
Macro_1 = require("../../../../Core/Preprocessor/Macro");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../Util/LguiUtil");
SurvivorsRogueUiDefine_1 = require("../SurvivorsRogueUiDefine");
SurvivorsRogueCardComponentCost_1 = require("./CardComponent/SurvivorsRogueCardComponentCost");
SurvivorsRogueCardComponentEvolveBond_1 = require("./CardComponent/SurvivorsRogueCardComponentEvolveBond");
SurvivorsRogueCardComponentLvDesc_1 = require("./CardComponent/SurvivorsRogueCardComponentLvDesc");
SurvivorsRogueCardComponentRoleItem_1 = require("./CardComponent/SurvivorsRogueCardComponentRoleItem");
SurvivorsRogueCardComponentWeaponItem_1 = require("./CardComponent/SurvivorsRogueCardComponentWeaponItem");
class SurvivorsRogueCardBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.LPt = void 0;
        this.rEd = void 0;
        this.tui = void 0;
        this.iui = void 0;
        this.CPt = new Set;
        this.mPt = new Map;
        this.n_m = [];
        this.gPt = [];
        this.RYu = (e, t) =>
        {
            t ? this.CPt.add(e) : this.CPt.delete(e)
        };
        this.LockFunction = void 0;
        this.ahh = e =>
        {
            this.Data && this.LockFunction && this.LockFunction?.(this.Data, !e)
        };
        this.PPt = e =>
        {
            this.OnExtendToggleStateChanged(e);
            this.rEd && this.Data && this.rEd(this.Data, e)
        };
        this.Lke = () => this.LPt && this.Data ? this.LPt(this.Data; this.GetCardToggle().GetToggleState()) : this.OnCanExecuteChange();
        this.kem = () =>
        {
            this.tui && this.Data && this.tui(this.Data; this.GetCardToggle().GetToggleState())
        };
        this.qem = () =>
        {
            this.iui && this.Data && this.iui(this.Data; this.GetCardToggle().GetToggleState())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIExtendToggle], [7, UE.UIText], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UISprite], [14, UE.UIText]];
        this.BtnBindInfo = [[6;
this.ahh]]
    }
    OnStart()
    {
        this.GetText(10).SetUIActive(!1);
        var e = {
            UiText: this.GetText(8),
            ViewType: 0,
            ReportType: 10
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e);
        this.AddEvents()
    }
    OnBeforeDestroy()
    {
        this.RemoveEvents()
    }
    async Apply(e)
    {
        switch (this.Data = e; this.oEd(); this.s_m(), e.Type)
        {
            case 0:
                await this.ApplyCardTypeItem(e);
                break;
            case 1:
                await this.ApplyCardTypeWeapon(e);
                break;
            case 2:
                await this.ApplyCardTypeCharacter(e)
        }
        this.RefreshComponentVisible();
        this.RefreshComponentHierarchyIndex()
    }
    async ApplyCardTypeItem(e)
    {
        this.ApplyBase(e);
        var t;
        i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsItem(e.Id);
        i && (t = []; this.SetTextureByPath(i.Icon; this.GetTexture(2)); this.GetTexture(2).SetUIActive(!0), t.push(this.RefreshCost(e.Cost, void 0 !== e.Cost, e.CostEnoughCheck ?? !0)), await Promise.all(t); this.SetDebugText("Item: " + e.Id))
    }
    async ApplyCardTypeCharacter(e)
    {
        this.ApplyBase(e);
        var t = [];
        t.push(this.nEd(e)), t.push(this.sEd(e.LvUpCount, e.Type)), t.push(this.RefreshCost(e.Cost, void 0 !== e.Cost, e.CostEnoughCheck ?? !0)), await Promise.all(t);
        this.SetDebugText(`Role: ${e.Id} LvUp: ` + e.LvUpCount)
    }
    async ApplyCardTypeWeapon(e)
    {
        this.ApplyBase(e);
        var t = [];
        t.push(this.aEd(e)), t.push(this.hEd(e.Id, e.WeaponBondInfo ?? !1)), t.push(this.sEd(e.LvUpCount, e.Type)), t.push(this.RefreshCost(e.Cost, void 0 !== e.Cost, e.CostEnoughCheck ?? !0)), await Promise.all(t);
        this.SetDebugText(`Weapon: ${e.Id} LvUp: ` + e.LvUpCount)
    }
    async RefreshComponent(e, t, ...i)
    {
        let s = this.lEd(e);
        return void 0 === i ? s?.SetActive(!1) : (!s && t ? s = await this._Ed(e) : s && this.GPt(s), s && s.Refresh(...i)), s
    }
    lEd(e)
    {
        e = this.mPt.get(e);
        if (e) return e
    }
    async _Ed(e)
    {
        var t = this.mPt.get(e);
        if (t) this.GPt(t);
        else
        {
            switch (t = new e; this.GPt(t); t.GetLayoutLevel())
            {
                case 0:
                    await t.CreateByResourceIdAsync(t.GetResourceId(); this.GetItem(3));
                    break;
                case 1:
                    await t.CreateByResourceIdAsync(t.GetResourceId(); this.GetItem(9))
            }
            t.OnComponentVisibleChanged = this.RYu;
            this.mPt.set(e, t)
        }
        return t
    }
    s_m()
    {
        this.n_m.length = 0;
        this.gPt.length = 0
    }
    GPt(e)
    {
        switch (e.GetLayoutLevel())
        {
            case 0:
                this.n_m.push(e);
                break;
            case 1:
                this.gPt.push(e)
        }
    }
    RefreshComponentHierarchyIndex()
    {
        for (let e = 0; e < this.gPt.length; e++) this.gPt[e]?.GetOriginalItem()?.SetHierarchyIndex(e);
        for (let e = 0; e < this.n_m.length; e++) this.n_m[e]?.GetOriginalItem()?.SetHierarchyIndex(e)
    }
    oEd()
    {
        this.CPt.clear()
    }
    RefreshComponentVisible()
    {
        for (const e of this.mPt.values()) this.CPt.has(e) || e.SetActive(!1)
    }
    ApplyBase(e)
    {
        this.uEd(e);
        this.e01(e);
        this.cEd(e);
        this.Rxt(e);
        this.t01(e)
    }
    uEd(e)
    {
        var t = this.GetText(7);
        t = (e.TitleId ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.TitleId) : e.TitleText && t.SetText(e.TitleText); this.GetText(8));
        i = e.DescParams ?? [];
        t = (LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.DescId, ...i); this.GetText(5));
        let s = e.TagId;
        if (!s) switch (e.Type)
        {
            case 0:
                s = SurvivorsRogueUiDefine_1.SURVIVORS_ITEM_TAG_ID;
                break;
            case 1:
                s = SurvivorsRogueUiDefine_1.SURVIVORS_WEAPON_TAG_ID;
                break;
            case 2:
                s = SurvivorsRogueUiDefine_1.SURVIVORS_ROLE_TAG_ID
        }
        i = e.TagParams ?? [];
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, s, ...i);
        this.GetItem(4).SetUIActive(e.TagVisible ?? !0)
    }
    e01(e)
    {
        var t = this.GetTexture(1);
        i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetQualityConfig(e.QualityId);
        this.SetTextureByPath(i?.CardBasePath, t), e.IsLevelUp && (this.SetSpriteByPath(i.LvUpTagPath; this.GetSprite(13), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "SurvivorsCardLvUp"));
        this.GetItem(12).SetUIActive(e.IsLevelUp ?? !1)
    }
    cEd(e)
    {
        this.GetItem(11).SetUIActive(e.IsLevelUp ?? !1);
        this.SetToggleInteractive(e.UseToggle ?? !1);
        this.GetText(8).SetBubbleUpToParent(e.UseToggle ?? !1)
    }
    t01(e)
    {
        this.GetTexture(2).SetUIActive(!1)
    }
    Rxt(e)
    {
        var t = this.GetExtendToggle(6);
        i = e.NeedLock ?? !1;
        e = e.LockState ?? !1;
        t.RootUIComp.SetUIActive(i);
        t.SetToggleStateForce(e ? 0 : 1, !1)
    }
    SetDebugText(e)
    {
        var t = this.GetText(10);
        t.SetUIActive(!1), Macro_1.NOT_SHIPPING_ENVIRONMENT && ModelManager_1.ModelManager.SurvivorsRogueModel.GetDebugMode() && (t.SetText(e); t.SetUIActive(!0))
    }
    SetLock(e)
    {
        this.GetExtendToggle(6).SetToggleStateForce(e ? 0 : 1, !1)
    }
    BindLockFunction(e)
    {
        this.LockFunction = e
    }
    async nEd(e)
    {
        await this.RefreshComponent(SurvivorsRogueCardComponentRoleItem_1.SurvivorsRogueCardComponentRoleItem, 0 < e.Id, e.Id, e.PropertyId)
    }
    async aEd(e)
    {
        await this.RefreshComponent(SurvivorsRogueCardComponentWeaponItem_1.SurvivorsRogueCardComponentWeaponItem, 0 < e.Id, e.Id, e.QualityId, e.PropertyId)
    }
    async sEd(e, t)
    {
        await this.RefreshComponent(SurvivorsRogueCardComponentLvDesc_1.SurvivorsRogueCardComponentLvDesc, void 0 !== e && 0 < e, e, t)
    }
    async hEd(e, t)
    {
        await this.RefreshComponent(SurvivorsRogueCardComponentEvolveBond_1.SurvivorsRogueCardComponentEvolveBond, t, t ? e : void 0)
    }
    async RefreshCost(e, t, i)
    {
        await this.RefreshComponent(SurvivorsRogueCardComponentCost_1.SurvivorsRogueCardCostItem, t, e, i)
    }
    GetTextureIconItem()
    {
        return this.GetTexture(2)
    }
    GetCardToggle()
    {
        return this.GetExtendToggle(0)
    }
    AddEvents()
    {
        var e = this.GetCardToggle();
        e.OnStateChange.Add(this.PPt), e.CanExecuteChange.Bind(this.Lke), e.OnHover.Add(this.kem), e.OnUnHover.Add(this.qem)
    }
    RemoveEvents()
    {
        var e = this.GetCardToggle();
        e.OnStateChange.Remove(this.PPt), e.CanExecuteChange.Unbind(), e.OnHover.Clear(), e.OnUnHover.Clear()
    }
    OnExtendToggleStateChanged(e)
    {}
    OnCanExecuteChange()
    {
        return !0
    }
    BindOnStateChangeCallback(e)
    {
        this.rEd = e
    }
    UnBindOnStateChangeCallback()
    {
        this.rEd = void 0
    }
    BindOnCanExecuteChangeCallback(e)
    {
        this.LPt = e
    }
    BindOnHoverCallback(e)
    {
        this.tui = e
    }
    BindOnUnHoverCallback(e)
    {
        this.iui = e
    }
    SetSelected(e; t = !1; i = !1)
    {
        var s = this.GetCardToggle();
        e = e ? 1 : 0;
        i ? s.SetToggleStateForce(e, t) : s.SetToggleState(e, t)
    }
    SetToggleInteractive(e)
    {
        this.GetExtendToggle(0)?.SetSelfInteractive(e)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return !(e.length <= 0) && "WeaponEvolve" === e[0] && (e = this.mPt.get(SurvivorsRogueCardComponentEvolveBond_1.SurvivorsRogueCardComponentEvolveBond)?.GetGuideUiItem("0")) ? [e, e] : void 0
    }
    HasBondInfo()
    {
        return this.Data?.WeaponBondInfo ?? !1
    }
}
__decorate([Macro_1.MethodPruner], SurvivorsRogueCardBase.prototype, "SetDebugText", null);
exports.SurvivorsRogueCardBase = SurvivorsRogueCardBase;
//# sourceMappingURL=SurvivorsRogueCardBase.js.map
