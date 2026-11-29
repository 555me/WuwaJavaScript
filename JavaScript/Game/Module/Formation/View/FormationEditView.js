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
        this.knS = void 0;
        this.GnS = 0;
        this.DOf = !0;
        this.qnS = void 0;
        this.z0S = void 0;
        this.PNo = void 0;
        this.osa = void 0;
        this.hjM = !1;
        this.oaS = [];
        this.naS = !1;
        this.saS = void 0;
        this.aaS = void 0;
        this.haS = 0;
        this.laS = [];
        this._aS = 0;
        this.uaS = [];
        this.caS = new Map;
        this.daS = 0;
        this.maS = void 0;
        this.AZs = void 0;
        this.gaS = Vector2D_1.Vector2D.Create();
        this.KMS = 0;
        this.faS = 0;
        this.CaS = Vector2D_1.Vector2D.Create();
        this.IsGamePadSort = !1;
        this.OnS = () =>
        {
            var t = new FormationEditItem;
            return t.OnToggleSelect = this.FnS;
            t.OnRenameSuccess = this.z0S;
            t.OnDragHandleBegin = this.ZDm;
            t.OnDragHandleMove = this.paS;
            t.OnDragHandleEnd = this.tUm, t
        };
        this.FnS = (t, i) => !(this.qnS && !this.qnS(t) || (this.GnS = t; this.knS.SelectGridProxy(i, !1); this.M3e(), 0));
        this.ZDm = (t, i) =>
        {
            var s;
            !this.aaS && !this.naS && i && this.knS && this.kDS() && (this._aS = this.maS.ContentUIItem.GetUIWorldPosition().Z; this.aaS = t; this.haS = t.GridIndex; this.daS = 0; this.AZs?.SetEnable(!1); this.maS.StopMovement(); this.maS.SetCanScroll(!1); t.GetRootItem().SetAlpha(DRAG_SOURCE_ALPHA); this.QMS(i); s = (i = this.GetItem(6)).GetUIWorldPosition(); t = t.GetRootItem().GetUIWorldPosition(); this.faS = t.Z - this.KMS; i.SetUIWorldLocation(new UE.Vector(t.X, s.Y, t.Z)); this.saS.Refresh(this.oaS[this.haS], !0; this.haS); this.pSS(); i.SetUIActive(!0); this.maS.OnLateUpdate.Bind(this.Ntd))
        };
        this.paS = t =>
        {
            var i, s;
            this.aaS && t && (this.QMS(t); t = this.GetItem(6); i = ((s = this.maS.ContentParentUIItem).GetHeight() - t.GetHeight()) / 2; s = s.GetUIWorldPosition().Z; s = MathUtils_1.MathUtils.Clamp(this.KMS + this.faS, s - i, s + i); this.CaS.FromUeVector2D(t.GetAnchorOffset()); this.CaS.Y += s - t.GetUIWorldPosition().Z; t.SetAnchorOffset(this.CaS.ToUeVector2D()); this.vaS(); this.yaS())
        };
        this.tUm = () =>
        {
            this.aaS && this.knS && (this.maS.OnLateUpdate.Unbind(); this.GetItem(6).SetUIActive(!1); this.aaS.GetRootItem().SetAlpha(1); this.aaS = void 0; this.maS.SetCanScroll(!0); this.GDS(); this.AZs?.SetEnable(!0); this.c6C(); this.SaS())
        };
        this.Ntd = t =>
        {
            var i;
            this.aaS && (this.MaS(t); 0 === this.daS || (i = this.maS.ContentUIItem.Height - this.maS.ContentParentUIItem.Height) <= 0 || (this.maS.SetScrollProgressIncrement(this.daS * AUTO_SCROLL_SPEED * t / i); this.yaS()))
        };
        this.ODS = t =>
        {
            this.MaS(t);
            this.qDS();
            this.FDS();
            this.NDS()
        };
        this.G4t = () =>
        {
            var t, i;
            UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView") || (i = ModelManager_1.ModelManager.FormationModel.GetEditingRoleIdList(this.GnS); t = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(!1), (i = new QuickRoleSelectView_1.QuickRoleSelectViewData(5, i, t)).OnConfirm = this.N4t; i.OnHideFinish = this.NnS, UiManager_1.UiManager.OpenView("QuickRoleSelectView", i, (t, i) =>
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
                s.SetEditingRoleId(this.GnS, t + 1, h, !1)
            }
            this.OpenParam?.QuickSelectConfirmCallback?.(this.GnS);
            this.qnS?.(this.GnS);
            this.M3e()
        };
        this.NnS = () =>
        {
            this.c6C()
        };
        this.p5t = () =>
        {
            !this.hjM && this.VnS() && (this.hjM = !0; this.I5t())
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
        this.saS = new FormationEditItem;
        this.saS.IsDragOverlay = !0, await this.saS.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())
    }
    OnStart()
    {
        var t = this.OpenParam;
        t = (this.hjM = !1; this.qnS = t?.SwitchFormationCallback; this.z0S = t?.RenameFormationCallback; this.PNo = t?.CloseCallback; this.osa = t?.ConfirmCallback; this.GnS = t?.InitialFormationId ?? ModelManager_1.ModelManager.FormationModel.CurrentFormationId ?? 1, 0 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState());
        this.DOf = ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole() && !t;
        this.maS = this.GetScrollViewWithScrollbar(0);
        this.knS = new GenericScrollViewNew_1.GenericScrollViewNew(this.maS; this.OnS; this.GetItem(1).GetOwner());
        this.AZs = this.maS.GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.GetItem(6).SetUIActive(!1);
        this.oaS = this.jnS();
        this.c6C(!0);
        this.M3e();
        this.RefreshUiBlurBehaviour()
    }
    OnBeforeDestroy()
    {
        this.IsGamePadSort && ControllerHolder_1.ControllerHolder.FormationEditSortController.ReleaseInputBlock(), (this.aaS || this.IsGamePadSort) && (this.maS?.OnLateUpdate.Unbind(); this.AZs?.SetEnable(!0); this.aaS = void 0; this.IsGamePadSort = !1)
    }
    OnAfterDestroy()
    {
        this.PNo?.();
        this.PNo = void 0;
        this.hjM && this.osa?.();
        this.osa = void 0
    }
    c6C(s = !1)
    {
        const h = this.oaS;
        e = this.maS.ContentUIItem;
        r = e.GetAlpha();
        s && e.SetAlpha(0);
        this.knS.RefreshByData(h, () =>
        {
            var t = () =>
            {
                s && e.SetAlpha(r)
            };
            i = h.indexOf(this.GnS);
            if (0 <= i)
            {
                this.knS.SelectGridProxy(i, !1);
                i = this.knS.GetItemByIndex(i);
                if (i) return void this.knS.LateScrollTo(i, t)
            }
            t()
        })
    }
    jnS()
    {
        var i = [];
        s = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
        for (let t = 1; t <= s; t++) i.push(t);
        return i
    }
    kDS()
    {
        this.laS.length = 0;
        this.uaS.length = 0;
        this.caS.clear();
        for (let t = 0; t < this.oaS.length; t++)
        {
            var i = this.knS.GetItemByIndex(t);
            if (!i) return !1;
            this.laS.push(i.GetUIWorldPosition().Z);
            this.uaS.push(i.GetAnchorOffset().Y);
            this.caS.set(this.oaS[t], t)
        }
        return !0
    }
    GDS()
    {
        for (let t = 0; t < this.uaS.length; t++)
        {
            var i;
            s = this.knS.GetItemByIndex(t);
            s && (i = s.GetAnchorOffset(); s.SetAnchorOffset(new UE.Vector2D(i.X; this.uaS[t])))
        }
    }
    SaS()
    {
        var t = this.oaS[this.haS];
        i = this.haS + 1;
        t !== i && this.EaS(t, i)
    }
    async EaS(t, i)
    {
        this.naS = !0;
        var s = await FormationNetHandler_1.FormationNetHandler.ReorderFormationRequest(t, i);
        this.naS = !1;
        this.RootItem?.IsValid() && (s && (this.GnS = FormationEditView.IaS(this.GnS, t, i); this.qnS?.(this.GnS)); this.oaS = this.jnS(); this.c6C(); this.M3e())
    }
    static IaS(t, i, s)
    {
        return t === i ? s : i < s && i < t && t <= s ? t - 1 : s < i && s <= t && t < i ? t + 1 : t
    }
    yaS()
    {
        var t;
        i = this.maS.ContentUIItem.GetUIWorldPosition().Z - this._aS;
        let s = 0;
        h = Number.MAX_VALUE;
        for (let t = 0; t < this.laS.length; t++)
        {
            var e = Math.abs(this.KMS - (this.laS[t] + i));
            e < h && (h = e; s = t)
        }
        s !== this.haS && ([t] = this.oaS.splice(this.haS, 1); this.oaS.splice(s, 0, t); this.haS = s; this.pSS())
    }
    pSS()
    {
        this.saS?.SetArrowVisible(0 < this.haS; this.haS < this.oaS.length - 1)
    }
    QMS(t)
    {
        LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition; this.gaS);
        this.KMS = this.gaS.Y + UiLayer_1.UiLayer.UiRootItem.GetUIWorldPosition().Z
    }
    vaS()
    {
        var t, i;
        this.daS = 0;
        this.knS.IsExpand && (t = (i = this.maS.ContentParentUIItem).GetUIWorldPosition().Z; i = i.GetHeight() / 2; this.KMS > t + i - AUTO_SCROLL_EDGE_SIZE ? this.daS = -1 : this.KMS < t - i + AUTO_SCROLL_EDGE_SIZE && (this.daS = 1))
    }
    MaS(t)
    {
        var i = 1 - Math.exp(-t / DRAG_SHIFT_SMOOTH_TIME);
        for (let t = 0; t < this.oaS.length; t++)
        {
            var s, h, e, r;
            o = this.caS.get(this.oaS[t]);
            void 0 !== o && ((o = this.knS.GetItemByIndex(o)) && (s = o.GetAnchorOffset(), 0 != (e = (h = this.uaS[t]) - s.Y))) && (r = Math.abs(e) < DRAG_SHIFT_SNAP_DISTANCE ? h : s.Y + e * i; o.SetAnchorOffset(new UE.Vector2D(s.X, r)))
        }
    }
    CanBeginGamePadSort()
    {
        return !this.aaS && !this.naS && void 0 !== this.knS?.GetScrollItemByKey(this.GnS)
    }
    BeginGamePadSort()
    {
        var t = this.knS?.GetScrollItemByKey(this.GnS);
        t && this.kDS() && (this.IsGamePadSort = !0; this.haS = t.GridIndex; this.AZs?.SetEnable(!1); t.GetRootItem().SetAlpha(DRAG_SOURCE_ALPHA); this.saS.Refresh(this.GnS, !0; this.haS); this.pSS(); this.GetItem(6).SetUIActive(!0); this.NDS(); this.maS.OnLateUpdate.Bind(this.ODS), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(this.GetItem(6), !1, !0))
    }
    MoveGamePadSort(t)
    {
        var i;
        this.IsGamePadSort && (t = MathUtils_1.MathUtils.Clamp(this.haS + t, 0; this.oaS.length - 1)) !== this.haS && ([i] = this.oaS.splice(this.haS, 1); this.oaS.splice(t, 0, i); this.haS = t; this.pSS(); this.qDS(); this.NDS(), ModelManager_1.ModelManager.UiNavigationModel.RepeatMove())
    }
    EndGamePadSort(t)
    {
        this.IsGamePadSort && (this.IsGamePadSort = !1; this.maS.OnLateUpdate.Unbind(); this.GetItem(6).SetUIActive(!1); this.VDS()?.SetAlpha(1); this.GDS(); this.AZs?.SetEnable(!0), t ? (this.oaS = this.jnS(); this.c6C()) : (this.c6C(); this.SaS()); t = this.knS?.GetScrollItemByKey(this.GnS)?.GetRootItem()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0)
    }
    qDS()
    {
        var t;
        i = this.VDS();
        i && (t = i.GetAnchorOffset(); i.SetAnchorOffset(new UE.Vector2D(t.X; this.uaS[this.haS])))
    }
    VDS()
    {
        var t = this.caS.get(this.GnS);
        return void 0 === t ? void 0 : this.knS?.GetItemByIndex(t)
    }
    FDS()
    {
        var t = this.VDS();
        t && 0 !== this.knS.IsItemInViewport(t, 1) && this.knS.ScrollTo(t)
    }
    NDS()
    {
        var t, i;
        s = this.VDS();
        s && (t = this.GetItem(6); s = s.GetUIWorldPosition(); i = t.GetUIWorldPosition(); t.SetUIWorldLocation(new UE.Vector(s.X, i.Y, s.Z)))
    }
    M3e()
    {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti)
        {
            var i = ModelManager_1.ModelManager.FormationModel;
            s = this.GnS !== i.CurrentFormationId;
            let t = s;
            t && !this.DOf && (i = i.GetEditingRoleIdList(this.GnS).some(t => RoleUtils_1.RoleUtils.IsSpecialTrialRole(t)); t = !i);
            this.bs_.SetEnableClick(t);
            this.bs_.SetLocalText(s ? "EditBattleTeamFight" : "EditBattleTeamFighting")
        }
    }
    VnS()
    {
        const i = ModelManager_1.ModelManager.FormationModel;
        var t = i.GetEditingRoleIdList(this.GnS);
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
        this.$nS = void 0;
        this.WnS = 0;
        this.aPu = !1;
        this.KnS = () => new FormationEditHeadItem;
        this.QnS = () =>
        {
            const t = this.WnS;
            ControllerHolder_1.ControllerHolder.FormationController.OpenRenameFormationInputView(t, () =>
            {
                this.WnS === t && this.XnS();
                this.OnRenameSuccess?.(t)
            })
        };
        this.TaS = t => !1;
        this.vSS = t =>
        {
            var i = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
            this.SetArrowVisible(0 < this.GridIndex; this.GridIndex < i - 1);
            this.GetItem(5)?.SetUIActive(!0)
        };
        this.ySS = t =>
        {
            this.GetItem(5)?.SetUIActive(!1)
        };
        this.RaS = t =>
        {
            this.OnDragHandleBegin?.(this, t)
        };
        this.LaS = t =>
        {
            this.OnDragHandleMove?.(t)
        };
        this.waS = t =>
        {
            this.GetItem(5)?.SetUIActive(!1);
            this.OnDragHandleEnd?.()
        };
        this.Yai = t =>
        {
            1 === t ? this.aPu || (this.OnToggleSelect?.(this.WnS; this.GridIndex) ?? !1) || this.YnS(!1) : this.aPu && this.YnS(!0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIHorizontalLayout], [8, UE.UIItem], [9, UE.UIDraggableComponent], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.QnS]]
    }
    OnStart()
    {
        var t;
        this.$nS = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.KnS; this.GetItem(8).GetOwner());
        this.GetItem(4)?.SetUIActive(this.IsDragOverlay);
        this.GetItem(5)?.SetUIActive(this.IsDragOverlay), !this.IsDragOverlay && (this.GetExtendToggle(0).OnStateChange.Add(this.Yai); t = this.GetDraggable(9)) && (t.NeedInterruptDelegate.Bind(this.TaS), t.OnPointerDownCallBack.Bind(this.vSS), t.OnPointerUpCallBack.Bind(this.ySS), t.OnPointerBeginDragCallBack.Bind(this.RaS), t.OnPointerDragCallBack.Bind(this.LaS), t.OnPointerEndDragCallBack.Bind(this.waS), t.OnPointerCancelCallBack.Bind(this.waS))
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
        this.WnS = i;
        var h = ModelManager_1.ModelManager.FormationModel;
        s = (this.XnS(), FormationDefine_1.formationIndexSprites[i - 1]);
        const e = this.GetSprite(3);
        var s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s);
        r = (this.SetSpriteByPath(s, e, !1, void 0, () =>
        {
            e.GetOwner().GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())?.SetAllStateSprite(e.GetSprite())
        }); this.GetSprite(6)?.SetUIActive(i === h.CurrentFormationId), []);
        for (let t = 1; t <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++) r.push(h.GetEditingRoleId(i, t));
        this.$nS?.RefreshByData(r);
        this.YnS(t)
    }
    OnSelected(t)
    {
        this.YnS(!0)
    }
    OnDeselected(t)
    {
        this.YnS(!1)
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
    XnS()
    {
        var t = ModelManager_1.ModelManager.FormationModel.GetFormationData(this.WnS)?.Name;
        t ? this.GetText(1)?.SetText(t) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), FormationDefine_1.FORMATION_DEFAULT_NAME_TEXT_KEY)
    }
    YnS(t)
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
