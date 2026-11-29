"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationDragData = exports.FormationViewDragController = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiNavigationViewManager_1 = require("../../UiNavigation/New/UiNavigationViewManager");
LguiUtil_1 = require("../../Util/LguiUtil");
FormationDefine_1 = require("../FormationDefine");
FormationRoleDragAvatarItem_1 = require("../View/Slot/FormationRoleDragAvatarItem");
class FormationViewDragController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.XBo)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.XBo)
    }
    static InitDragData(t)
    {
        this.FLg = t;
        this.Oze = Info_1.Info.IsInGamepad();
        this.DraggingIndex = 0;
        this.GamePadSelectModel = !1
    }
    static ClearDragData(t)
    {
        t && this.FLg !== t || (this.FLg?.ClearData(); this.FLg = void 0)
    }
    static AddCustomShieldHotKeyComponentSetData(t)
    {
        this.FLg?.CustomShieldHotKeyComponentSet.add(t)
    }
    static SetCustomShield(t)
    {
        this.FLg && ModelManager_1.ModelManager.UiNavigationModel.CustomShieldHotKeyComponent(this.FLg.CustomShieldHotKeyComponentSet, t)
    }
    static OnGamePadPress()
    {
        (this.FLg?.DraggableSlots[this.FLg.DragItemPosition - 1])?.GamePadPress()
    }
    static OnGamePadRelease()
    {
        (this.FLg?.DraggableSlots[this.FLg.DragItemPosition - 1])?.GamePadRelease()
    }
    static SetGamePadSelectPosition(o)
    {
        var r = this.FLg;
        if (r)
        {
            if (this.GamePadSelectModel) this.dqv = o;
            else
            {
                r.DragItemPosition = o;
                for (const e of r.DraggableSlots) e.GamePadUp()
            }
            var t = r.DraggableSlots[o - 1].GetRootItem().GetUIWorldPosition();
            t = (this.mqv.Set(t.X + FormationDefine_1.GAMEPAD_DRAG_OFFSET_X, t.Y, t.Z + FormationDefine_1.GAMEPAD_DRAG_OFFSET_Z), r.DragRoleItem);
            if (t && (t.GetRootItem().SetUIWorldLocation(this.mqv); t.GetRootItem().IsUIActiveSelf()))
            {
                var a = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
                let e = !1;
                for (let t = 0; t < r.DraggableSlots.length; t++)
                {
                    var i = r.DraggableSlots[t];
                    t === o - 1 ? (i.ShowOtherItemUpState(), o !== r.DragItemPosition && 0 < (i.GetConfigId() ?? 0) && i.GetPlayerId() === a && (e = !0)) : i.EndShowDragItem()
                }
                this.p2y(r; o === r.DragItemPosition, e)
            }
        }
    }
    static SetGamePadSelectModel(t)
    {
        this.GamePadSelectModel = t;
        t = this.FLg;
        t && (this.GamePadSelectModel ? this.dqv = t.DragItemPosition : t.DragItemPosition = this.dqv, ModelManager_1.ModelManager.UiNavigationModel.CustomShieldHotKeyComponent(t.CustomShieldHotKeyComponentSet, !this.GamePadSelectModel))
    }
    static GetDragItemUiActive()
    {
        return this.FLg?.DragRoleItem?.GetRootItem().IsUIActiveSelf() ?? !1
    }
    static GetPositionInRange(t)
    {
        var e;
        o = this.FLg;
        r = o?.DragRoleItem;
        return !(!o || !r) && (o = t.GetLGUISpaceAbsolutePosition(); e = t.GetWidth() / 2; t = t.GetHeight() / 2, (r = r.GetRootItem().GetLGUISpaceAbsolutePosition()).X >= o.X - e) && r.X <= o.X + e && r.Y >= o.Y - t && r.Y <= o.Y + t
    }
    static async riE(t, e, o, r, a)
    {
        var i = t.PrepareDragVisuals;
        if (i && !t.DragRoleItem)
        {
            try
            {
                await i()
            }
            catch (t)
            {
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "编队拖拽节点动态创建失败", ["error", String(t)]))
            }
            this.FLg === t && t.DragItemPosition === r && (i = t.DragRoleItem) && (a ? i.GetRootItem().SetUIWorldLocation(this.mqv) : i.GetRootItem().SetUIWorldLocation(t.TempPointerPosition.ToUeVectorOld()), i.RefreshRoleIcon(e, o))
        }
    }
    static p2y(t, e, o)
    {
        t = t.DragRoleItem;
        t instanceof FormationRoleDragAvatarItem_1.FormationRoleDragAvatarItem && (t.SetDraggingState(e); t.SetBgLightState(o))
    }
    static gqv(e, o)
    {
        for (let t = 0; t < e.DraggableSlots.length; t++) t + 1 !== o && e.DraggableSlots[t].EndShowDragItem()
    }
}
exports.FormationViewDragController = FormationViewDragController, (_a = FormationViewDragController).DraggingIndex = 0;
FormationViewDragController.DragStartMoveFirstRelease = !1;
FormationViewDragController.GamePadSelectModel = !1;
FormationViewDragController.FLg = void 0;
FormationViewDragController.Oze = !1;
FormationViewDragController.dqv = 0;
FormationViewDragController.mqv = new UE.Vector;
FormationViewDragController.XBo = () =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "Formation-InputControllerChange");
    var t = Info_1.Info.IsInGamepad();
    _a.Oze !== t && _a.FLg && (_a.Oze ? _a.CancelDrag() : _a.FLg.DraggableSlots[_a.FLg.DragItemPosition - 1]?.MouseCancelDrag());
    _a.Oze = t
};
FormationViewDragController.OnFormationRoleViewPointDown = (t, e, o, r) =>
{
    var a = _a.FLg;
    a && t && (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition, a.LastDragPos), a.TempPointerPosition.Set(a.LastDragPos.X, 0, a.LastDragPos.Y), a.DragRoleItem?.GetRootItem().SetUIWorldLocation(a.TempPointerPosition.ToUeVectorOld()), a.DragRoleItem?.RefreshRoleIcon(e, o); a.DragItemPosition = r, _a.gqv(a, r), _a.riE(a, e, o, r, !1))
};
FormationViewDragController.OnFormationRoleViewGamePadDown = (t, e, o, r) =>
{
    var a = _a.FLg;
    a && (t = t.GetUIWorldPosition(), _a.mqv.Set(t.X + FormationDefine_1.GAMEPAD_DRAG_OFFSET_X, t.Y, t.Z + FormationDefine_1.GAMEPAD_DRAG_OFFSET_Z), a.DragRoleItem?.RefreshRoleIcon(e, o); a.DragItemPosition = r, _a.gqv(a, r), _a.riE(a, e, o, r, !0))
};
FormationViewDragController.CanFormationRoleViewStartDrag = () => void 0 !== _a.FLg?.DragRoleItem;
FormationViewDragController.OnFormationRoleViewStartDrag = () =>
{
    var t = _a.FLg;
    if (t)
    {
        t.DragRoleItem?.GetRootItem().SetUIActive(!0);
        for (const e of t.DraggableSlots) e.RefreshLockItemState(!0);
        _a.p2y(t, !0, !1), UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey(), Info_1.Info.IsInGamepad() && (_a.DragStartMoveFirstRelease = !0; _a.SetGamePadSelectModel(!0))
    }
};
FormationViewDragController.OnFormationRoleViewMoveDrag = t =>
{
    var r = _a.FLg;
    if (r && t)
    {
        LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition, r.CurDragPos);
        t = Vector2D_1.Vector2D.Create(r.CurDragPos.X, r.CurDragPos.Y).SubtractionEqual(r.LastDragPos);
        if (!t.IsNearlyZero(0))
        {
            t = r.DragRoleItem;
            if (t)
            {
                var t = t.GetRootItem();
                a = (r.TempAnchorOffset.FromUeVector2D(t.GetAnchorOffset()), r.TempAnchorOffset.X += r.CurDragPos.X - r.LastDragPos.X, r.TempAnchorOffset.Y += r.CurDragPos.Y - r.LastDragPos.Y; t.SetAnchorOffset(r.TempAnchorOffset.ToUeVector2D()), r.LastDragPos.DeepCopy(r.CurDragPos), ModelManager_1.ModelManager.PlayerInfoModel.GetId());
                let e = !1;
                o = !1;
                for (let t = 0; t < r.DraggableSlots.length; t++)
                {
                    var i = r.DraggableSlots[t];
                    n = 0 < (i.GetConfigId() ?? 0);
                    s = _a.GetPositionInRange(i.GetRootItem());
                    t + 1 !== r.DragItemPosition && s && (e = !0), n && s ? (i.ShowOtherItemUpState(), t + 1 !== r.DragItemPosition && i.GetPlayerId() === a && (o = !0)) : i.EndShowDragItem()
                }
                _a.p2y(r, !e, o)
            }
        }
    }
};
FormationViewDragController.OnFormationRoleViewEndDrag = t =>
{
    var r = _a.FLg;
    if (r)
    {
        for (const l of r.DraggableSlots) l.RefreshLockItemState(!1);
        r.DragRoleItem?.GetRootItem().SetUIActive(!1), _a.p2y(r, !1, !1);
        var a = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        let e = -1;
        o = 0;
        for (let t = 0; t < r.DraggableSlots.length; t++)
        {
            var i = r.DraggableSlots[t];
            n = i.GetConfigId() ?? 0;
            if (0 < n && i.GetPlayerId() === a && _a.GetPositionInRange(i.GetRootItem()))
            {
                e = t + 1;
                o = n;
                break
            }
        }
        for (const _ of r.DraggableSlots) _.EndShowDragItem();
        var s = r.DragItemPosition;
        e <= 0 || o <= 0 || e === s || t || (t = r.DraggableSlots[s - 1].GetConfigId() ?? 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "编队角色更换-拖拽"), r.ExchangeRoleCallBack?.(e, s, t, o))
    }
};
FormationViewDragController.DragConfirm = () =>
{
    var t = _a.FLg;
    t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "Formation-GamePad-DragConfirm"), t.DraggableSlots[t.DragItemPosition - 1].GamePadUp(); _a.SetGamePadSelectModel(!1))
};
FormationViewDragController.CancelDrag = () =>
{
    var t = _a.FLg;
    t && _a.GamePadSelectModel && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "Formation-GamePad-CancelDrag"), t.DraggableSlots[t.DragItemPosition - 1].GamePadUp(!0); _a.SetGamePadSelectModel(!1))
};
class FormationDragData
{
    constructor()
    {
        this.DraggableSlots = [];
        this.DragRoleItem = void 0;
        this.PrepareDragVisuals = void 0;
        this.CustomShieldHotKeyComponentSet = new Set;
        this.ExchangeRoleCallBack = void 0;
        this.DragItemPosition = 0;
        this.CurDragPos = Vector2D_1.Vector2D.Create();
        this.LastDragPos = Vector2D_1.Vector2D.Create();
        this.TempAnchorOffset = Vector2D_1.Vector2D.Create();
        this.TempPointerPosition = Vector_1.Vector.Create()
    }
    get FormationRoleViewList()
    {
        return this.DraggableSlots
    }
    set FormationRoleViewList(t)
    {
        this.DraggableSlots = t
    }
    ClearData()
    {
        this.DragRoleItem = void 0;
        this.PrepareDragVisuals = void 0;
        for (const t of this.DraggableSlots) t.Reset();
        this.DraggableSlots = [];
        this.CustomShieldHotKeyComponentSet.clear()
    }
}
exports.FormationDragData = FormationDragData;
//# sourceMappingURL=FormationViewDragController.js.map
