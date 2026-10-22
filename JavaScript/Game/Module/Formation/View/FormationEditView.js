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
        this.JtS = void 0;
        this.ZtS = 0;
        this.DOf = !0;
        this.eiS = void 0;
        this.ImS = void 0;
        this.PNo = void 0;
        this.osa = void 0;
        this.uBM = !1;
        this.YrS = [];
        this.zrS = !1;
        this.JrS = void 0;
        this.ZrS = void 0;
        this.eoS = 0;
        this.toS = [];
        this.ioS = 0;
        this.roS = [];
        this.ooS = new Map;
        this.noS = 0;
        this.soS = void 0;
        this.AZs = void 0;
        this.aoS = Vector2D_1.Vector2D.Create();
        this.$0S = 0;
        this.hoS = 0;
        this.loS = Vector2D_1.Vector2D.Create();
        this.IsGamePadSort = !1;
        this.tiS = () =>
        {
            var t = new FormationEditItem;
            return t.OnToggleSelect = this.iiS;
            t.OnRenameSuccess = this.ImS;
            t.OnDragHandleBegin = this.ZDm;
            t.OnDragHandleMove = this._oS;
            t.OnDragHandleEnd = this.tUm, t
        };
        this.iiS = (t, i) => !(this.eiS && !this.eiS(t) || (this.ZtS = t; this.JtS.SelectGridProxy(i, !1); this.M3e(), 0));
        this.ZDm = (t, i) =>
        {
            var s;
            !this.ZrS && !this.zrS && i && this.JtS && this.eIS() && (this.ioS = this.soS.ContentUIItem.GetUIWorldPosition().Z; this.ZrS = t; this.eoS = t.GridIndex; this.noS = 0; this.AZs?.SetEnable(!1); this.soS.StopMovement(); this.soS.SetCanScroll(!1); t.GetRootItem().SetAlpha(DRAG_SOURCE_ALPHA); this.W0S(i); s = (i = this.GetItem(6)).GetUIWorldPosition(); t = t.GetRootItem().GetUIWorldPosition(); this.hoS = t.Z - this.$0S; i.SetUIWorldLocation(new UE.Vector(t.X, s.Y, t.Z)); this.JrS.Refresh(this.YrS[this.eoS], !0; this.eoS); this.yCS(); i.SetUIActive(!0); this.soS.OnLateUpdate.Bind(this.Ntd))
        };
        this._oS = t =>
        {
            var i, s;
            this.ZrS && t && (this.W0S(t); t = this.GetItem(6); i = ((s = this.soS.ContentParentUIItem).GetHeight() - t.GetHeight()) / 2; s = s.GetUIWorldPosition().Z; s = MathUtils_1.MathUtils.Clamp(this.$0S + this.hoS, s - i, s + i); this.loS.FromUeVector2D(t.GetAnchorOffset()); this.loS.Y += s - t.GetUIWorldPosition().Z; t.SetAnchorOffset(this.loS.ToUeVector2D()); this.uoS(); this.coS())
        };
        this.tUm = () =>
        {
            this.ZrS && this.JtS && (this.soS.OnLateUpdate.Unbind(); this.GetItem(6).SetUIActive(!1); this.ZrS.GetRootItem().SetAlpha(1); this.ZrS = void 0; this.soS.SetCanScroll(!0); this.tIS(); this.AZs?.SetEnable(!0); this.c6C(); this.doS())
        };
        this.Ntd = t =>
        {
            var i;
            this.ZrS && (this.moS(t); 0 === this.noS || (i = this.soS.ContentUIItem.Height - this.soS.ContentParentUIItem.Height) <= 0 || (this.soS.SetScrollProgressIncrement(this.noS * AUTO_SCROLL_SPEED * t / i); this.coS()))
        };
        this.iIS = t =>
        {
            this.moS(t);
            this.rIS();
            this.oIS();
            this.nIS()
        };
        this.G4t = () =>
        {
            var t, i;
            UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView") || (i = ModelManager_1.ModelManager.FormationModel.GetEditingRoleIdList(this.ZtS); t = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(!1), (i = new QuickRoleSelectView_1.QuickRoleSelectViewData(5, i, t)).OnConfirm = this.N4t; i.OnHideFinish = this.riS, UiManager_1.UiManager.OpenView("QuickRoleSelectView", i, (t, i) =>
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
                s.SetEditingRoleId(this.ZtS, t + 1, h, !1)
            }
            this.OpenParam?.QuickSelectConfirmCallback?.(this.ZtS);
            this.eiS?.(this.ZtS);
            this.M3e()
        };
        this.riS = () =>
        {
            this.c6C()
        };
        this.p5t = () =>
        {
            !this.uBM && this.oiS() && (this.uBM = !0; this.I5t())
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
        this.JrS = new FormationEditItem;
        this.JrS.IsDragOverlay = !0, await this.JrS.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())
    }
    OnStart()
    {
        var t = this.OpenParam;
        t = (this.uBM = !1; this.eiS = t?.SwitchFormationCallback; this.ImS = t?.RenameFormationCallback; this.PNo = t?.CloseCallback; this.osa = t?.ConfirmCallback; this.ZtS = t?.InitialFormationId ?? ModelManager_1.ModelManager.FormationModel.CurrentFormationId ?? 1, 0 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState());
        this.DOf = ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole() && !t;
        this.soS = this.GetScrollViewWithScrollbar(0);
        this.JtS = new GenericScrollViewNew_1.GenericScrollViewNew(this.soS; this.tiS; this.GetItem(1).GetOwner());
        this.AZs = this.soS.GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.GetItem(6).SetUIActive(!1);
        this.YrS = this.siS();
        this.c6C(!0);
        this.M3e();
        this.RefreshUiBlurBehaviour()
    }
    OnBeforeDestroy()
    {
        this.IsGamePadSort && ControllerHolder_1.ControllerHolder.FormationEditSortController.ReleaseInputBlock(), (this.ZrS || this.IsGamePadSort) && (this.soS?.OnLateUpdate.Unbind(); this.AZs?.SetEnable(!0); this.ZrS = void 0; this.IsGamePadSort = !1)
    }
    OnAfterDestroy()
    {
        this.PNo?.();
        this.PNo = void 0;
        this.uBM && this.osa?.();
        this.osa = void 0
    }
    c6C(s = !1)
    {
        const h = this.YrS;
        e = this.soS.ContentUIItem;
        r = e.GetAlpha();
        s && e.SetAlpha(0);
        this.JtS.RefreshByData(h, () =>
        {
            var t = () =>
            {
                s && e.SetAlpha(r)
            };
            i = h.indexOf(this.ZtS);
            if (0 <= i)
            {
                this.JtS.SelectGridProxy(i, !1);
                i = this.JtS.GetItemByIndex(i);
                if (i) return void this.JtS.LateScrollTo(i, t)
            }
            t()
        })
    }
    siS()
    {
        var i = [];
        s = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
        for (let t = 1; t <= s; t++) i.push(t);
        return i
    }
    eIS()
    {
        this.toS.length = 0;
        this.roS.length = 0;
        this.ooS.clear();
        for (let t = 0; t < this.YrS.length; t++)
        {
            var i = this.JtS.GetItemByIndex(t);
            if (!i) return !1;
            this.toS.push(i.GetUIWorldPosition().Z);
            this.roS.push(i.GetAnchorOffset().Y);
            this.ooS.set(this.YrS[t], t)
        }
        return !0
    }
    tIS()
    {
        for (let t = 0; t < this.roS.length; t++)
        {
            var i;
            s = this.JtS.GetItemByIndex(t);
            s && (i = s.GetAnchorOffset(); s.SetAnchorOffset(new UE.Vector2D(i.X; this.roS[t])))
        }
    }
    doS()
    {
        var t = this.YrS[this.eoS];
        i = this.eoS + 1;
        t !== i && this.goS(t, i)
    }
    async goS(t, i)
    {
        this.zrS = !0;
        var s = await FormationNetHandler_1.FormationNetHandler.ReorderFormationRequest(t, i);
        this.zrS = !1;
        this.RootItem?.IsValid() && (s && (this.ZtS = FormationEditView.foS(this.ZtS, t, i); this.eiS?.(this.ZtS)); this.YrS = this.siS(); this.c6C(); this.M3e())
    }
    static foS(t, i, s)
    {
        return t === i ? s : i < s && i < t && t <= s ? t - 1 : s < i && s <= t && t < i ? t + 1 : t
    }
    coS()
    {
        var t;
        i = this.soS.ContentUIItem.GetUIWorldPosition().Z - this.ioS;
        let s = 0;
        h = Number.MAX_VALUE;
        for (let t = 0; t < this.toS.length; t++)
        {
            var e = Math.abs(this.$0S - (this.toS[t] + i));
            e < h && (h = e; s = t)
        }
        s !== this.eoS && ([t] = this.YrS.splice(this.eoS, 1); this.YrS.splice(s, 0, t); this.eoS = s; this.yCS())
    }
    yCS()
    {
        this.JrS?.SetArrowVisible(0 < this.eoS; this.eoS < this.YrS.length - 1)
    }
    W0S(t)
    {
        LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition; this.aoS);
        this.$0S = this.aoS.Y + UiLayer_1.UiLayer.UiRootItem.GetUIWorldPosition().Z
    }
    uoS()
    {
        var t, i;
        this.noS = 0;
        this.JtS.IsExpand && (t = (i = this.soS.ContentParentUIItem).GetUIWorldPosition().Z; i = i.GetHeight() / 2; this.$0S > t + i - AUTO_SCROLL_EDGE_SIZE ? this.noS = -1 : this.$0S < t - i + AUTO_SCROLL_EDGE_SIZE && (this.noS = 1))
    }
    moS(t)
    {
        var i = 1 - Math.exp(-t / DRAG_SHIFT_SMOOTH_TIME);
        for (let t = 0; t < this.YrS.length; t++)
        {
            var s, h, e, r;
            o = this.ooS.get(this.YrS[t]);
            void 0 !== o && ((o = this.JtS.GetItemByIndex(o)) && (s = o.GetAnchorOffset(), 0 != (e = (h = this.roS[t]) - s.Y))) && (r = Math.abs(e) < DRAG_SHIFT_SNAP_DISTANCE ? h : s.Y + e * i; o.SetAnchorOffset(new UE.Vector2D(s.X, r)))
        }
    }
    CanBeginGamePadSort()
    {
        return !this.ZrS && !this.zrS && void 0 !== this.JtS?.GetScrollItemByKey(this.ZtS)
    }
    BeginGamePadSort()
    {
        var t = this.JtS?.GetScrollItemByKey(this.ZtS);
        t && this.eIS() && (this.IsGamePadSort = !0; this.eoS = t.GridIndex; this.AZs?.SetEnable(!1); t.GetRootItem().SetAlpha(DRAG_SOURCE_ALPHA); this.JrS.Refresh(this.ZtS, !0; this.eoS); this.yCS(); this.GetItem(6).SetUIActive(!0); this.nIS(); this.soS.OnLateUpdate.Bind(this.iIS), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(this.GetItem(6), !1, !0))
    }
    MoveGamePadSort(t)
    {
        var i;
        this.IsGamePadSort && (t = MathUtils_1.MathUtils.Clamp(this.eoS + t, 0; this.YrS.length - 1)) !== this.eoS && ([i] = this.YrS.splice(this.eoS, 1); this.YrS.splice(t, 0, i); this.eoS = t; this.yCS(); this.rIS(); this.nIS(), ModelManager_1.ModelManager.UiNavigationModel.RepeatMove())
    }
    EndGamePadSort(t)
    {
        this.IsGamePadSort && (this.IsGamePadSort = !1; this.soS.OnLateUpdate.Unbind(); this.GetItem(6).SetUIActive(!1); this.sIS()?.SetAlpha(1); this.tIS(); this.AZs?.SetEnable(!0), t ? (this.YrS = this.siS(); this.c6C()) : (this.c6C(); this.doS()); t = this.JtS?.GetScrollItemByKey(this.ZtS)?.GetRootItem()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0)
    }
    rIS()
    {
        var t;
        i = this.sIS();
        i && (t = i.GetAnchorOffset(); i.SetAnchorOffset(new UE.Vector2D(t.X; this.roS[this.eoS])))
    }
    sIS()
    {
        var t = this.ooS.get(this.ZtS);
        return void 0 === t ? void 0 : this.JtS?.GetItemByIndex(t)
    }
    oIS()
    {
        var t = this.sIS();
        t && 0 !== this.JtS.IsItemInViewport(t, 1) && this.JtS.ScrollTo(t)
    }
    nIS()
    {
        var t, i;
        s = this.sIS();
        s && (t = this.GetItem(6); s = s.GetUIWorldPosition(); i = t.GetUIWorldPosition(); t.SetUIWorldLocation(new UE.Vector(s.X, i.Y, s.Z)))
    }
    M3e()
    {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti)
        {
            var i = ModelManager_1.ModelManager.FormationModel;
            s = this.ZtS !== i.CurrentFormationId;
            let t = s;
            t && !this.DOf && (i = i.GetEditingRoleIdList(this.ZtS).some(t => RoleUtils_1.RoleUtils.IsSpecialTrialRole(t)); t = !i);
            this.bs_.SetEnableClick(t);
            this.bs_.SetLocalText(s ? "EditBattleTeamFight" : "EditBattleTeamFighting")
        }
    }
    oiS()
    {
        const i = ModelManager_1.ModelManager.FormationModel;
        var t = i.GetEditingRoleIdList(this.ZtS);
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
        this.aiS = void 0;
        this.hiS = 0;
        this.aPu = !1;
        this.liS = () => new FormationEditHeadItem;
        this._iS = () =>
        {
            const t = this.hiS;
            ControllerHolder_1.ControllerHolder.FormationController.OpenRenameFormationInputView(t, () =>
            {
                this.hiS === t && this.uiS();
                this.OnRenameSuccess?.(t)
            })
        };
        this.CoS = t => !1;
        this.SCS = t =>
        {
            var i = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
            this.SetArrowVisible(0 < this.GridIndex; this.GridIndex < i - 1);
            this.GetItem(5)?.SetUIActive(!0)
        };
        this.MCS = t =>
        {
            this.GetItem(5)?.SetUIActive(!1)
        };
        this.poS = t =>
        {
            this.OnDragHandleBegin?.(this, t)
        };
        this.voS = t =>
        {
            this.OnDragHandleMove?.(t)
        };
        this.yoS = t =>
        {
            this.GetItem(5)?.SetUIActive(!1);
            this.OnDragHandleEnd?.()
        };
        this.Yai = t =>
        {
            1 === t ? this.aPu || (this.OnToggleSelect?.(this.hiS; this.GridIndex) ?? !1) || this.ciS(!1) : this.aPu && this.ciS(!0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIHorizontalLayout], [8, UE.UIItem], [9, UE.UIDraggableComponent], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[2;
this._iS]]
    }
    OnStart()
    {
        var t;
        this.aiS = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.liS; this.GetItem(8).GetOwner());
        this.GetItem(4)?.SetUIActive(this.IsDragOverlay);
        this.GetItem(5)?.SetUIActive(this.IsDragOverlay), !this.IsDragOverlay && (this.GetExtendToggle(0).OnStateChange.Add(this.Yai); t = this.GetDraggable(9)) && (t.NeedInterruptDelegate.Bind(this.CoS), t.OnPointerDownCallBack.Bind(this.SCS), t.OnPointerUpCallBack.Bind(this.MCS), t.OnPointerBeginDragCallBack.Bind(this.poS), t.OnPointerDragCallBack.Bind(this.voS), t.OnPointerEndDragCallBack.Bind(this.yoS), t.OnPointerCancelCallBack.Bind(this.yoS))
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
        this.hiS = i;
        var h = ModelManager_1.ModelManager.FormationModel;
        s = (this.uiS(), FormationDefine_1.formationIndexSprites[i - 1]);
        const e = this.GetSprite(3);
        var s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s);
        r = (this.SetSpriteByPath(s, e, !1, void 0, () =>
        {
            e.GetOwner().GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())?.SetAllStateSprite(e.GetSprite())
        }); this.GetSprite(6)?.SetUIActive(i === h.CurrentFormationId), []);
        for (let t = 1; t <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++) r.push(h.GetEditingRoleId(i, t));
        this.aiS?.RefreshByData(r);
        this.ciS(t)
    }
    OnSelected(t)
    {
        this.ciS(!0)
    }
    OnDeselected(t)
    {
        this.ciS(!1)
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
    uiS()
    {
        var t = ModelManager_1.ModelManager.FormationModel.GetFormationData(this.hiS)?.Name;
        t ? this.GetText(1)?.SetText(t) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), FormationDefine_1.FORMATION_DEFAULT_NAME_TEXT_KEY)
    }
    ciS(t)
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
