"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationEditHeadItem = exports.FormationEditItem = exports.FormationEditView = void 0;
const UE = require("ue");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiLayer_1 = require("../../../Ui/UiLayer");
UiManager_1 = require("../../../Ui/UiManager");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
QuickRoleSelectView_1 = require("../../RoleSelect/QuickRoleSelectView");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
FormationNetHandler_1 = require("../Controller/FormationNetHandler");
FormationDefine_1 = require("../FormationDefine");
DRAG_SHIFT_SMOOTH_TIME = .06;
DRAG_SHIFT_SNAP_DISTANCE = .5;
DRAG_SOURCE_ALPHA = 0;
AUTO_SCROLL_EDGE_SIZE = 100;
AUTO_SCROLL_SPEED = 800;
class FormationEditView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.bs_ = void 0;
        this.gHy = void 0;
        this.fHy = 0;
        this.DOf = !0;
        this.CHy = void 0;
        this.PoS = void 0;
        this.PNo = void 0;
        this.osa = void 0;
        this.agM = !1;
        this.EKy = [];
        this.IKy = !1;
        this.TKy = void 0;
        this.RKy = void 0;
        this.wKy = 0;
        this.LKy = [];
        this.bKy = 0;
        this.PKy = [];
        this.DKy = new Map;
        this.AKy = 0;
        this.UKy = void 0;
        this.AZs = void 0;
        this.xKy = Vector2D_1.Vector2D.Create();
        this.xhS = 0;
        this.BKy = 0;
        this.kKy = Vector2D_1.Vector2D.Create();
        this.IsGamePadSort = !1;
        this.pHy = () =>
        {
            var t = new FormationEditItem;
            return t.OnToggleSelect = this.vHy;
            t.OnRenameSuccess = this.PoS;
            t.OnDragHandleBegin = this.ZDm;
            t.OnDragHandleMove = this.GKy;
            t.OnDragHandleEnd = this.tUm, t
        };
        this.vHy = (t, i) => !(this.CHy && !this.CHy(t) || (this.fHy = t; this.gHy.SelectGridProxy(i, !1); this.M3e(), 0));
        this.ZDm = (t, i) =>
        {
            var s;
            !this.RKy && !this.IKy && i && this.gHy && this.SdS() && (this.bKy = this.UKy.ContentUIItem.GetUIWorldPosition().Z; this.RKy = t; this.wKy = t.GridIndex; this.AKy = 0; this.AZs?.SetEnable(!1); this.UKy.StopMovement(); this.UKy.SetCanScroll(!1); t.GetRootItem().SetAlpha(DRAG_SOURCE_ALPHA); this.BhS(i); s = (i = this.GetItem(6)).GetUIWorldPosition(); t = t.GetRootItem().GetUIWorldPosition(); this.BKy = t.Z - this.xhS; i.SetUIWorldLocation(new UE.Vector(t.X, s.Y, t.Z)); this.TKy.Refresh(this.EKy[this.wKy], !0; this.wKy); this.EaS(); i.SetUIActive(!0); this.UKy.OnLateUpdate.Bind(this.Ntd))
        };
        this.GKy = t =>
        {
            var i, s;
            this.RKy && t && (this.BhS(t); t = this.GetItem(6); i = ((s = this.UKy.ContentParentUIItem).GetHeight() - t.GetHeight()) / 2; s = s.GetUIWorldPosition().Z; s = MathUtils_1.MathUtils.Clamp(this.xhS + this.BKy, s - i, s + i); this.kKy.FromUeVector2D(t.GetAnchorOffset()); this.kKy.Y += s - t.GetUIWorldPosition().Z; t.SetAnchorOffset(this.kKy.ToUeVector2D()); this.qKy(); this.OKy())
        };
        this.tUm = () =>
        {
            this.RKy && this.gHy && (this.UKy.OnLateUpdate.Unbind(); this.GetItem(6).SetUIActive(!1); this.RKy.GetRootItem().SetAlpha(1); this.RKy = void 0; this.UKy.SetCanScroll(!0); this.MdS(); this.AZs?.SetEnable(!0); this.c6C(); this.FKy())
        };
        this.Ntd = t =>
        {
            var i;
            this.RKy && (this.NKy(t); 0 === this.AKy || (i = this.UKy.ContentUIItem.Height - this.UKy.ContentParentUIItem.Height) <= 0 || (this.UKy.SetScrollProgressIncrement(this.AKy * AUTO_SCROLL_SPEED * t / i); this.OKy()))
        };
        this.EdS = t =>
        {
            this.NKy(t);
            this.IdS();
            this.TdS();
            this.RdS()
        };
        this.G4t = () =>
        {
            var t, i;
            UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView") || (i = ModelManager_1.ModelManager.FormationModel.GetEditingRoleIdList(this.fHy); t = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(!1), (i = new QuickRoleSelectView_1.QuickRoleSelectViewData(5, i, t)).OnConfirm = this.N4t; i.OnHideFinish = this.yHy, UiManager_1.UiManager.OpenView("QuickRoleSelectView", i, (t, i) =>
            {
                t && this.AddChildViewById(i)
            }))
        };
        this.N4t = i =>
        {
            var s = ModelManager_1.ModelManager.FormationModel;
            for (let t = 0; t < FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++)
            {
                var h = t < i.length ? i[t] : 0;
                s.SetEditingRoleId(this.fHy, t + 1, h, !1)
            }
            this.OpenParam?.QuickSelectConfirmCallback?.(this.fHy);
            this.CHy?.(this.fHy);
            this.M3e()
        };
        this.yHy = () =>
        {
            this.c6C()
        };
        this.p5t = () =>
        {
            !this.agM && this.SHy() && (this.agM = !0; this.I5t())
        };
        this.I5t = () =>
        {
            UiManager_1.UiManager.CloseView(this.Info.Name)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.G4t], [5;
this.I5t]]
    }
    OnCheckIfNeedScene()
    {
        return UiManager_1.UiManager.IsViewOpen("Formation3DView")
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
        this.lqe.SetCloseCallBack(this.I5t);
        this.bs_ = new ButtonItem_1.ButtonItem, await this.bs_.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.bs_.SetFunction(this.p5t);
        this.TKy = new FormationEditItem;
        this.TKy.IsDragOverlay = !0, await this.TKy.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())
    }
    OnStart()
    {
        var t = this.OpenParam;
        t = (this.agM = !1; this.CHy = t?.SwitchFormationCallback; this.PoS = t?.RenameFormationCallback; this.PNo = t?.CloseCallback; this.osa = t?.ConfirmCallback; this.fHy = t?.InitialFormationId ?? ModelManager_1.ModelManager.FormationModel.CurrentFormationId ?? 1, 0 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState());
        this.DOf = ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole() && !t;
        this.UKy = this.GetScrollViewWithScrollbar(0);
        this.gHy = new GenericScrollViewNew_1.GenericScrollViewNew(this.UKy; this.pHy; this.GetItem(1).GetOwner());
        this.AZs = this.UKy.GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.GetItem(6).SetUIActive(!1);
        this.EKy = this.EHy();
        this.c6C(!0);
        this.M3e();
        this.RefreshUiBlurBehaviour()
    }
    OnBeforeDestroy()
    {
        this.IsGamePadSort && ControllerHolder_1.ControllerHolder.FormationEditSortController.ReleaseInputBlock(), (this.RKy || this.IsGamePadSort) && (this.UKy?.OnLateUpdate.Unbind(); this.AZs?.SetEnable(!0); this.RKy = void 0; this.IsGamePadSort = !1)
    }
    OnAfterDestroy()
    {
        this.PNo?.();
        this.PNo = void 0;
        this.agM && this.osa?.();
        this.osa = void 0
    }
    c6C(s = !1)
    {
        const h = this.EKy;
        e = this.UKy.ContentUIItem;
        r = e.GetAlpha();
        s && e.SetAlpha(0);
        this.gHy.RefreshByData(h, () =>
        {
            var t = () =>
            {
                s && e.SetAlpha(r)
            };
            i = h.indexOf(this.fHy);
            if (0 <= i)
            {
                this.gHy.SelectGridProxy(i, !1);
                i = this.gHy.GetItemByIndex(i);
                if (i) return void this.gHy.LateScrollTo(i, t)
            }
            t()
        })
    }
    EHy()
    {
        var i = [];
        s = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
        for (let t = 1; t <= s; t++) i.push(t);
        return i
    }
    SdS()
    {
        this.LKy.length = 0;
        this.PKy.length = 0;
        this.DKy.clear();
        for (let t = 0; t < this.EKy.length; t++)
        {
            var i = this.gHy.GetItemByIndex(t);
            if (!i) return !1;
            this.LKy.push(i.GetUIWorldPosition().Z);
            this.PKy.push(i.GetAnchorOffset().Y);
            this.DKy.set(this.EKy[t], t)
        }
        return !0
    }
    MdS()
    {
        for (let t = 0; t < this.PKy.length; t++)
        {
            var i;
            s = this.gHy.GetItemByIndex(t);
            s && (i = s.GetAnchorOffset(); s.SetAnchorOffset(new UE.Vector2D(i.X; this.PKy[t])))
        }
    }
    FKy()
    {
        var t = this.EKy[this.wKy];
        i = this.wKy + 1;
        t !== i && this.VKy(t, i)
    }
    async VKy(t, i)
    {
        this.IKy = !0;
        var s = await FormationNetHandler_1.FormationNetHandler.ReorderFormationRequest(t, i);
        this.IKy = !1;
        this.RootItem?.IsValid() && (s && (this.fHy = FormationEditView.HKy(this.fHy, t, i); this.CHy?.(this.fHy)); this.EKy = this.EHy(); this.c6C(); this.M3e())
    }
    static HKy(t, i, s)
    {
        return t === i ? s : i < s && i < t && t <= s ? t - 1 : s < i && s <= t && t < i ? t + 1 : t
    }
    OKy()
    {
        var t;
        i = this.UKy.ContentUIItem.GetUIWorldPosition().Z - this.bKy;
        let s = 0;
        h = Number.MAX_VALUE;
        for (let t = 0; t < this.LKy.length; t++)
        {
            var e = Math.abs(this.xhS - (this.LKy[t] + i));
            e < h && (h = e; s = t)
        }
        s !== this.wKy && ([t] = this.EKy.splice(this.wKy, 1); this.EKy.splice(s, 0, t); this.wKy = s; this.EaS())
    }
    EaS()
    {
        this.TKy?.SetArrowVisible(0 < this.wKy; this.wKy < this.EKy.length - 1)
    }
    BhS(t)
    {
        LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition; this.xKy);
        this.xhS = this.xKy.Y + UiLayer_1.UiLayer.UiRootItem.GetUIWorldPosition().Z
    }
    qKy()
    {
        var t, i;
        this.AKy = 0;
        this.gHy.IsExpand && (t = (i = this.UKy.ContentParentUIItem).GetUIWorldPosition().Z; i = i.GetHeight() / 2; this.xhS > t + i - AUTO_SCROLL_EDGE_SIZE ? this.AKy = -1 : this.xhS < t - i + AUTO_SCROLL_EDGE_SIZE && (this.AKy = 1))
    }
    NKy(t)
    {
        var i = 1 - Math.exp(-t / DRAG_SHIFT_SMOOTH_TIME);
        for (let t = 0; t < this.EKy.length; t++)
        {
            var s, h, e, r;
            o = this.DKy.get(this.EKy[t]);
            void 0 !== o && ((o = this.gHy.GetItemByIndex(o)) && (s = o.GetAnchorOffset(), 0 != (e = (h = this.PKy[t]) - s.Y))) && (r = Math.abs(e) < DRAG_SHIFT_SNAP_DISTANCE ? h : s.Y + e * i; o.SetAnchorOffset(new UE.Vector2D(s.X, r)))
        }
    }
    CanBeginGamePadSort()
    {
        return !this.RKy && !this.IKy && void 0 !== this.gHy?.GetScrollItemByKey(this.fHy)
    }
    BeginGamePadSort()
    {
        var t = this.gHy?.GetScrollItemByKey(this.fHy);
        t && this.SdS() && (this.IsGamePadSort = !0; this.wKy = t.GridIndex; this.AZs?.SetEnable(!1); t.GetRootItem().SetAlpha(DRAG_SOURCE_ALPHA); this.TKy.Refresh(this.fHy, !0; this.wKy); this.EaS(); this.GetItem(6).SetUIActive(!0); this.RdS(); this.UKy.OnLateUpdate.Bind(this.EdS), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(this.GetItem(6), !1, !0))
    }
    MoveGamePadSort(t)
    {
        var i;
        this.IsGamePadSort && (t = MathUtils_1.MathUtils.Clamp(this.wKy + t, 0; this.EKy.length - 1)) !== this.wKy && ([i] = this.EKy.splice(this.wKy, 1); this.EKy.splice(t, 0, i); this.wKy = t; this.EaS(); this.IdS(); this.RdS(), ModelManager_1.ModelManager.UiNavigationModel.RepeatMove())
    }
    EndGamePadSort(t)
    {
        this.IsGamePadSort && (this.IsGamePadSort = !1; this.UKy.OnLateUpdate.Unbind(); this.GetItem(6).SetUIActive(!1); this.LdS()?.SetAlpha(1); this.MdS(); this.AZs?.SetEnable(!0), t ? (this.EKy = this.EHy(); this.c6C()) : (this.c6C(); this.FKy()); t = this.gHy?.GetScrollItemByKey(this.fHy)?.GetRootItem()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0)
    }
    IdS()
    {
        var t;
        i = this.LdS();
        i && (t = i.GetAnchorOffset(); i.SetAnchorOffset(new UE.Vector2D(t.X; this.PKy[this.wKy])))
    }
    LdS()
    {
        var t = this.DKy.get(this.fHy);
        return void 0 === t ? void 0 : this.gHy?.GetItemByIndex(t)
    }
    TdS()
    {
        var t = this.LdS();
        t && 0 !== this.gHy.IsItemInViewport(t, 1) && this.gHy.ScrollTo(t)
    }
    RdS()
    {
        var t, i;
        s = this.LdS();
        s && (t = this.GetItem(6); s = s.GetUIWorldPosition(); i = t.GetUIWorldPosition(); t.SetUIWorldLocation(new UE.Vector(s.X, i.Y, s.Z)))
    }
    M3e()
    {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti)
        {
            var i = ModelManager_1.ModelManager.FormationModel;
            s = this.fHy !== i.CurrentFormationId;
            let t = s;
            t && !this.DOf && (i = i.GetEditingRoleIdList(this.fHy).some(t => RoleUtils_1.RoleUtils.IsSpecialTrialRole(t)); t = !i);
            this.bs_.SetEnableClick(t);
            this.bs_.SetLocalText(s ? "EditBattleTeamFight" : "EditBattleTeamFighting")
        }
    }
    SHy()
    {
        const i = ModelManager_1.ModelManager.FormationModel;
        var t = i.GetEditingRoleIdList(this.fHy);
        return 0 === t.length ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamNoRole"), !1) : !t.every(t => i.IsRoleDead(t)) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditFormationAllDead"), !1)
    }
}
exports.FormationEditView = FormationEditView;
class FormationEditItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.IsDragOverlay = !1;
        this.OnToggleSelect = void 0;
        this.OnRenameSuccess = void 0;
        this.OnDragHandleBegin = void 0;
        this.OnDragHandleMove = void 0;
        this.OnDragHandleEnd = void 0;
        this.IHy = void 0;
        this.THy = 0;
        this.aPu = !1;
        this.RHy = () => new FormationEditHeadItem;
        this.wHy = () =>
        {
            const t = this.THy;
            ControllerHolder_1.ControllerHolder.FormationController.OpenRenameFormationInputView(t, () =>
            {
                this.THy === t && this.LHy();
                this.OnRenameSuccess?.(t)
            })
        };
        this.jKy = t => !1;
        this.IaS = t =>
        {
            var i = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
            this.SetArrowVisible(0 < this.GridIndex; this.GridIndex < i - 1);
            this.GetItem(5)?.SetUIActive(!0)
        };
        this.TaS = t =>
        {
            this.GetItem(5)?.SetUIActive(!1)
        };
        this.$Ky = t =>
        {
            this.OnDragHandleBegin?.(this, t)
        };
        this.WKy = t =>
        {
            this.OnDragHandleMove?.(t)
        };
        this.KKy = t =>
        {
            this.GetItem(5)?.SetUIActive(!1);
            this.OnDragHandleEnd?.()
        };
        this.Yai = t =>
        {
            1 === t ? this.aPu || (this.OnToggleSelect?.(this.THy; this.GridIndex) ?? !1) || this.bHy(!1) : this.aPu && this.bHy(!0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIHorizontalLayout], [8, UE.UIItem], [9, UE.UIDraggableComponent], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.wHy]]
    }
    OnStart()
    {
        var t;
        this.IHy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.RHy; this.GetItem(8).GetOwner());
        this.GetItem(4)?.SetUIActive(this.IsDragOverlay);
        this.GetItem(5)?.SetUIActive(this.IsDragOverlay), !this.IsDragOverlay && (this.GetExtendToggle(0).OnStateChange.Add(this.Yai); t = this.GetDraggable(9)) && (t.NeedInterruptDelegate.Bind(this.jKy), t.OnPointerDownCallBack.Bind(this.IaS), t.OnPointerUpCallBack.Bind(this.TaS), t.OnPointerBeginDragCallBack.Bind(this.$Ky), t.OnPointerDragCallBack.Bind(this.WKy), t.OnPointerEndDragCallBack.Bind(this.KKy), t.OnPointerCancelCallBack.Bind(this.KKy))
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnStateChange.Remove(this.Yai);
        var t = this.GetDraggable(9);
        t && (t.NeedInterruptDelegate.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerCancelCallBack.Unbind())
    }
    Refresh(i, t, s)
    {
        this.GridIndex = s;
        this.THy = i;
        var h = ModelManager_1.ModelManager.FormationModel;
        s = (this.LHy(), FormationDefine_1.formationIndexSprites[i - 1]);
        const e = this.GetSprite(3);
        var s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s);
        r = (this.SetSpriteByPath(s, e, !1, void 0, () =>
        {
            e.GetOwner().GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())?.SetAllStateSprite(e.GetSprite())
        }); this.GetSprite(6)?.SetUIActive(i === h.CurrentFormationId), []);
        for (let t = 1; t <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++) r.push(h.GetEditingRoleId(i, t));
        this.IHy?.RefreshByData(r);
        this.bHy(t)
    }
    OnSelected(t)
    {
        this.bHy(!0)
    }
    OnDeselected(t)
    {
        this.bHy(!1)
    }
    GetKey(t, i)
    {
        return t
    }
    SetArrowVisible(t, i)
    {
        this.GetItem(11)?.SetUIActive(t);
        this.GetItem(10)?.SetUIActive(i)
    }
    LHy()
    {
        var t = ModelManager_1.ModelManager.FormationModel.GetFormationData(this.THy)?.Name;
        t ? this.GetText(1)?.SetText(t) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), FormationDefine_1.FORMATION_DEFAULT_NAME_TEXT_KEY)
    }
    bHy(t)
    {
        var i = (this.aPu = t) ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleState(i, !1);
        this.IsDragOverlay || this.GetItem(4)?.SetUIActive(t)
    }
}
exports.FormationEditItem = FormationEditItem;
class FormationEditHeadItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem]]
    }
    Refresh(t, i, s)
    {
        var h;
        e = 0 < t ? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t) : void 0;
        r = this.GetSprite(0);
        o = this.GetTexture(1);
        a = this.GetSprite(2);
        this.GetItem(4)?.SetUIActive(void 0 === e);
        this.GetItem(3)?.SetUIActive(void 0 !== e), e ? (r.SetUIActive(!0), (h = ConfigManager_1.ConfigManager.RoleConfig.GetRoleQualityInfo(e.QualityId)) && r.SetColor(UE.Color.FromHex(h.QualityColor)); o.SetUIActive(!0); h = (((h = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t)?.GetRoleSkinId() ?? 0) ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(h) : void 0) || e).RoleHeadIcon; this.SetTextureByPath(h, o); e = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(t); a.SetUIActive(h = -1 < e), h && (t = UE.Rotator.MakeFromEuler(new UE.Vector(0; 0 === e ? 0 : 180, 0)); a.SetUIRelativeRotation(t))) : (r.SetUIActive(!1); o.SetUIActive(!1); a.SetUIActive(!1))
    }
}
exports.FormationEditHeadItem = FormationEditHeadItem;
//# sourceMappingURL=FormationEditView.js.map
