"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationDragData = exports.FormationDragController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiNavigationViewManager_1 = require("../UiNavigation/New/UiNavigationViewManager"),
    LguiUtil_1 = require("../Util/LguiUtil");
class FormationDragController extends UiControllerBase_1.UiControllerBase {
    static InitDragData(t) {
        this.HLg = t, this.Oze = Info_1.Info.IsInGamepad(), this.DraggingIndex = 0, this.GamePadSelectModel = !1
    }
    static SetCustomShield(t) {
        ModelManager_1.ModelManager.UiNavigationModel.CustomShieldHotKeyComponent(this.HLg.CustomShieldHotKeyComponentSet, t)
    }
    static AddCustomShieldHotKeyComponentSetData(t) {
        this.HLg?.CustomShieldHotKeyComponentSet.add(t)
    }
    static ClearDragData() {
        this.HLg?.ClearData(), this.HLg = void 0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo)
    }
    static OnGamePadPress() {
        this.HLg && this.HLg.FormationRoleViewList[this.HLg.DragItemPosition - 1].GamePadPress()
    }
    static OnGamePadRelease() {
        this.HLg && this.HLg.FormationRoleViewList[this.HLg.DragItemPosition - 1].GamePadRelease()
    }
    static GetPositionInRange(t) {
        var o, a, r, i;
        return !(!this.HLg || (o = t.GetLGUISpaceAbsolutePosition(), r = t.GetWidth() / 2, i = o.X + r, r = o.X - r, (a = this.HLg.DragRoleItem.GetRootItem().GetLGUISpaceAbsolutePosition()).X < r) || a.X > i || (r = t.GetHeight() / 2, i = o.Y + r, t = o.Y - r, a.Y < t) || a.Y > i)
    }
    static SetGamePadSelectPosition(o) {
        if (this.HLg) {
            if (this.GamePadSelectModel) this.gPg = o;
            else {
                this.HLg.DragItemPosition = o;
                for (const t of this.HLg.FormationRoleViewList) t.GamePadUp()
            }
            if (this.y6g = this.HLg.FormationRoleViewList[o - 1].GetRootItem().GetUIWorldPosition(), this.y6g.Set(this.y6g.X + 30, this.y6g.Y, this.y6g.Z - 50), this.HLg.DragRoleItem?.GetRootItem().SetUIWorldLocation(this.y6g), this.HLg.DragRoleItem.GetRootItem().IsUIActiveSelf())
                for (let t = 0; t < this.HLg.FormationRoleViewList.length; t++) {
                    var a = this.HLg.FormationRoleViewList[t];
                    t === o - 1 ? a.ShowOtherItemUpState() : a.EndShowDragItem()
                }
        }
    }
    static SetGamePadSelectModel(t) {
        this.GamePadSelectModel = t, this.HLg && (this.GamePadSelectModel ? this.gPg = this.HLg.DragItemPosition : this.HLg.DragItemPosition = this.gPg, ModelManager_1.ModelManager.UiNavigationModel.CustomShieldHotKeyComponent(this.HLg.CustomShieldHotKeyComponentSet, !this.GamePadSelectModel))
    }
    static GetDragItemUiActive() {
        return this.HLg?.DragRoleItem?.GetRootItem().IsUIActiveSelf() ?? !1
    }
}
exports.FormationDragController = FormationDragController, (_a = FormationDragController).HLg = void 0, FormationDragController.Oze = !1, FormationDragController.XBo = () => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "Formation-InputControllerChange"), _a.Oze !== Info_1.Info.IsInGamepad() && (_a.Oze ? _a.CancelDrag() : _a.HLg?.FormationRoleViewList[_a.HLg?.DragItemPosition - 1]?.MouseCancelDrag()), _a.Oze = Info_1.Info.IsInGamepad()
}, FormationDragController.OnFormationRoleViewPointDown = (t, o, a, r) => {
    if (_a.HLg && t) {
        var i = _a.HLg;
        LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition, i.LastDragPos), i.TempPointerPosition.Set(i.LastDragPos.X, 0, i.LastDragPos.Y), i.DragRoleItem?.GetRootItem().SetUIWorldLocation(i.TempPointerPosition.ToUeVectorOld()), i.DragRoleItem?.RefreshRoleIcon(o, a), i.DragItemPosition = r;
        for (const e of i.FormationRoleViewList) i.FormationRoleViewList.indexOf(e) + 1 !== i.DragItemPosition && e.EndShowDragItem()
    }
}, FormationDragController.OnFormationRoleViewGamePadDown = (t, o, a, r) => {
    if (_a.HLg) {
        var i = _a.HLg;
        _a.y6g = t.GetUIWorldPosition(), _a.y6g.Set(_a.y6g.X + 30, _a.y6g.Y, _a.y6g.Z - 50), i.DragRoleItem?.RefreshRoleIcon(o, a), i.DragItemPosition = r;
        for (const t of i.FormationRoleViewList) i.FormationRoleViewList.indexOf(t) + 1 !== i.DragItemPosition && t.EndShowDragItem()
    }
}, FormationDragController.OnFormationRoleViewEndDrag = a => {
    if (_a.HLg) {
        for (const e of _a.HLg?.FormationRoleViewList ?? []) e.RefreshLockItemState(!1);
        var r = _a.HLg;
        r.DragRoleItem?.GetRootItem().SetUIActive(!1);
        let t = -1,
            o = 0;
        var i = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        for (const n of r.FormationRoleViewList) n.GetPlayerId() === i && _a.GetPositionInRange(n.GetRootItem()) && (t = r.FormationRoleViewList.indexOf(n) + 1, o = n.GetConfigId() ?? 0), n.EndShowDragItem();
        t <= 0 || o <= 0 || t === r.DragItemPosition || a || (a = r.FormationRoleViewList[r.DragItemPosition - 1].GetConfigId() ?? 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "编队角色更换-拖拽"), r.ExchangeRoleCallBack?.(t, r.DragItemPosition, a, o))
    }
}, FormationDragController.OnFormationRoleViewMoveDrag = t => {
    if (_a.HLg && t) {
        var o = _a.HLg,
            t = (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition, o.CurDragPos), Vector2D_1.Vector2D.Create(o.CurDragPos.X, o.CurDragPos.Y).SubtractionEqual(o.LastDragPos));
        if (!t.IsNearlyZero(0)) {
            var t = o.CurDragPos.X - o.LastDragPos.X,
                a = o.CurDragPos.Y - o.LastDragPos.Y;
            o.TempAnchorOffset.FromUeVector2D(o.DragRoleItem.GetRootItem().GetAnchorOffset()), o.TempAnchorOffset.X += t, o.TempAnchorOffset.Y += a, o.DragRoleItem.GetRootItem().SetAnchorOffset(o.TempAnchorOffset.ToUeVector2D()), o.LastDragPos.DeepCopy(o.CurDragPos);
            for (const r of o.FormationRoleViewList) 0 < (r.GetConfigId() ?? 0) && _a.GetPositionInRange(r.GetRootItem()) ? r.ShowOtherItemUpState() : r.EndShowDragItem()
        }
    }
}, FormationDragController.DraggingIndex = 0, FormationDragController.DragStartMoveFirstRelease = !1, FormationDragController.OnFormationRoleViewStartDrag = () => {
    _a.HLg?.DragRoleItem?.GetRootItem().SetUIActive(!0);
    for (const t of _a.HLg?.FormationRoleViewList ?? []) t.RefreshLockItemState(!0);
    UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey(), Info_1.Info.IsInGamepad() && (_a.DragStartMoveFirstRelease = !0, _a.SetGamePadSelectModel(!0))
}, FormationDragController.gPg = 0, FormationDragController.y6g = new UE.Vector, FormationDragController.GamePadSelectModel = !1, FormationDragController.DragConfirm = () => {
    _a.HLg && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "Formation-GamePad-DragConfirm"), _a.HLg.FormationRoleViewList[_a.HLg.DragItemPosition - 1].GamePadUp(), _a.SetGamePadSelectModel(!1))
}, FormationDragController.CancelDrag = () => {
    _a.HLg && _a.GamePadSelectModel && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "Formation-GamePad-CancelDrag"), _a.HLg.FormationRoleViewList[_a.HLg.DragItemPosition - 1].GamePadUp(!0), _a.SetGamePadSelectModel(!1))
};
class FormationDragData {
    constructor() {
        this.FormationRoleViewList = [], this.DragRoleItem = void 0, this.CustomShieldHotKeyComponentSet = new Set, this.ExchangeRoleCallBack = void 0, this.DragItemPosition = 0, this.CurDragPos = Vector2D_1.Vector2D.Create(), this.LastDragPos = Vector2D_1.Vector2D.Create(), this.TempAnchorOffset = Vector2D_1.Vector2D.Create(), this.TempPointerPosition = Vector_1.Vector.Create()
    }
    ClearData() {
        this.DragRoleItem = void 0;
        for (const t of this.FormationRoleViewList) t.Reset();
        this.FormationRoleViewList = [], this.CustomShieldHotKeyComponentSet.clear()
    }
}
exports.FormationDragData = FormationDragData;
//# sourceMappingURL=FormationDragController.js.map