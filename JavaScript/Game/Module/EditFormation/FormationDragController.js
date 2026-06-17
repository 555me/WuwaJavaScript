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
        this.FLg = t, this.Oze = Info_1.Info.IsInGamepad(), this.DraggingIndex = 0, this.GamePadSelectModel = !1
    }
    static SetCustomShield(t) {
        ModelManager_1.ModelManager.UiNavigationModel.CustomShieldHotKeyComponent(this.FLg
            .CustomShieldHotKeyComponentSet, t)
    }
    static AddCustomShieldHotKeyComponentSetData(t) {
        this.FLg?.CustomShieldHotKeyComponentSet.add(t)
    }
    static ClearDragData() {
        this.FLg?.ClearData(), this.FLg = void 0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo)
    }
    static OnGamePadPress() {
        this.FLg && this.FLg.FormationRoleViewList[this.FLg.DragItemPosition - 1].GamePadPress()
    }
    static OnGamePadRelease() {
        this.FLg && this.FLg.FormationRoleViewList[this.FLg.DragItemPosition - 1].GamePadRelease()
    }
    static GetPositionInRange(t) {
        var o, a, r, i;
        return !(!this.FLg || (o = t.GetLGUISpaceAbsolutePosition(), r = t.GetWidth() / 2, i = o.X + r, r = o
            .X - r, (a = this.FLg.DragRoleItem.GetRootItem()
                .GetLGUISpaceAbsolutePosition())
            .X < r) || a.X > i || (r = t.GetHeight() / 2, i = o.Y + r, t = o.Y - r, a.Y < t) || a.Y > i)
    }
    static SetGamePadSelectPosition(o) {
        if (this.FLg) {
            if (this.GamePadSelectModel) this.SPg = o;
            else {
                this.FLg.DragItemPosition = o;
                for (const t of this.FLg.FormationRoleViewList) t.GamePadUp()
            }
            if (this.rHg = this.FLg.FormationRoleViewList[o - 1].GetRootItem()
                .GetUIWorldPosition(), this.rHg.Set(this.rHg.X + 30, this.rHg.Y, this.rHg.Z - 50), this.FLg
                .DragRoleItem?.GetRootItem()
                .SetUIWorldLocation(this.rHg), this.FLg.DragRoleItem.GetRootItem()
                .IsUIActiveSelf())
                for (let t = 0; t < this.FLg.FormationRoleViewList.length; t++) {
                    var a = this.FLg.FormationRoleViewList[t];
                    t === o - 1 ? a.ShowOtherItemUpState() : a.EndShowDragItem()
                }
        }
    }
    static SetGamePadSelectModel(t) {
        this.GamePadSelectModel = t, this.FLg && (this.GamePadSelectModel ? this.SPg = this.FLg
            .DragItemPosition : this.FLg.DragItemPosition = this.SPg, ModelManager_1.ModelManager
            .UiNavigationModel.CustomShieldHotKeyComponent(this.FLg.CustomShieldHotKeyComponentSet, !this
                .GamePadSelectModel))
    }
    static GetDragItemUiActive() {
        return this.FLg?.DragRoleItem?.GetRootItem()
            .IsUIActiveSelf() ?? !1
    }
}
exports.FormationDragController = FormationDragController, (_a = FormationDragController)
    .FLg = void 0, FormationDragController.Oze = !1, FormationDragController.XBo = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "Formation-InputControllerChange"), _a.Oze !== Info_1
            .Info.IsInGamepad() && (_a.Oze ? _a.CancelDrag() : _a.FLg?.FormationRoleViewList[_a.FLg?.DragItemPosition -
                1]?.MouseCancelDrag()), _a.Oze = Info_1.Info.IsInGamepad()
    }, FormationDragController.OnFormationRoleViewPointDown = (t, o, a, r) => {
        if (_a.FLg && t) {
            var i = _a.FLg;
            LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition, i.LastDragPos), i
                .TempPointerPosition.Set(i.LastDragPos.X, 0, i.LastDragPos.Y), i.DragRoleItem?.GetRootItem()
                .SetUIWorldLocation(i.TempPointerPosition.ToUeVectorOld()), i.DragRoleItem?.RefreshRoleIcon(o, a), i
                .DragItemPosition = r;
            for (const e of i.FormationRoleViewList) i.FormationRoleViewList.indexOf(e) + 1 !== i.DragItemPosition && e
                .EndShowDragItem()
        }
    }, FormationDragController.OnFormationRoleViewGamePadDown = (t, o, a, r) => {
        if (_a.FLg) {
            var i = _a.FLg;
            _a.rHg = t.GetUIWorldPosition(), _a.rHg.Set(_a.rHg.X + 30, _a.rHg.Y, _a.rHg.Z - 50), i.DragRoleItem
                ?.RefreshRoleIcon(o, a), i.DragItemPosition = r;
            for (const t of i.FormationRoleViewList) i.FormationRoleViewList.indexOf(t) + 1 !== i.DragItemPosition && t
                .EndShowDragItem()
        }
    }, FormationDragController.OnFormationRoleViewEndDrag = a => {
        if (_a.FLg) {
            for (const e of _a.FLg?.FormationRoleViewList ?? []) e.RefreshLockItemState(!1);
            var r = _a.FLg;
            r.DragRoleItem?.GetRootItem()
                .SetUIActive(!1);
            let t = -1,
                o = 0;
            var i = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            for (const n of r.FormationRoleViewList) n.GetPlayerId() === i && _a.GetPositionInRange(n.GetRootItem()) &&
                (t = r.FormationRoleViewList.indexOf(n) + 1, o = n.GetConfigId() ?? 0), n.EndShowDragItem();
            t <= 0 || o <= 0 || t === r.DragItemPosition || a || (a = r.FormationRoleViewList[r.DragItemPosition - 1]
                .GetConfigId() ?? 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "编队角色更换-拖拽"), r
                .ExchangeRoleCallBack?.(t, r.DragItemPosition, a, o))
        }
    }, FormationDragController.OnFormationRoleViewMoveDrag = t => {
        if (_a.FLg && t) {
            var o = _a.FLg,
                t = (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t.pointerPosition, o.CurDragPos),
                    Vector2D_1.Vector2D.Create(o.CurDragPos.X, o.CurDragPos.Y)
                    .SubtractionEqual(o.LastDragPos));
            if (!t.IsNearlyZero(0)) {
                var t = o.CurDragPos.X - o.LastDragPos.X,
                    a = o.CurDragPos.Y - o.LastDragPos.Y;
                o.TempAnchorOffset.FromUeVector2D(o.DragRoleItem.GetRootItem()
                        .GetAnchorOffset()), o.TempAnchorOffset.X += t, o.TempAnchorOffset.Y += a, o.DragRoleItem
                    .GetRootItem()
                    .SetAnchorOffset(o.TempAnchorOffset.ToUeVector2D()), o.LastDragPos.DeepCopy(o.CurDragPos);
                for (const r of o.FormationRoleViewList) 0 < (r.GetConfigId() ?? 0) && _a.GetPositionInRange(r
                    .GetRootItem()) ? r.ShowOtherItemUpState() : r.EndShowDragItem()
            }
        }
    }, FormationDragController.DraggingIndex = 0, FormationDragController.DragStartMoveFirstRelease = !1,
    FormationDragController.OnFormationRoleViewStartDrag = () => {
        _a.FLg?.DragRoleItem?.GetRootItem()
            .SetUIActive(!0);
        for (const t of _a.FLg?.FormationRoleViewList ?? []) t.RefreshLockItemState(!0);
        UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey(), Info_1.Info.IsInGamepad() && (_a
            .DragStartMoveFirstRelease = !0, _a.SetGamePadSelectModel(!0))
    }, FormationDragController.SPg = 0, FormationDragController.rHg = new UE.Vector, FormationDragController
    .GamePadSelectModel = !1, FormationDragController.DragConfirm = () => {
        _a.FLg && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "Formation-GamePad-DragConfirm"), _a.FLg
            .FormationRoleViewList[_a.FLg.DragItemPosition - 1].GamePadUp(), _a.SetGamePadSelectModel(!1))
    }, FormationDragController.CancelDrag = () => {
        _a.FLg && _a.GamePadSelectModel && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5,
                "Formation-GamePad-CancelDrag"), _a.FLg.FormationRoleViewList[_a.FLg.DragItemPosition - 1]
            .GamePadUp(!0), _a.SetGamePadSelectModel(!1))
    };
class FormationDragData {
    constructor() {
        this.FormationRoleViewList = [], this.DragRoleItem = void 0, this.CustomShieldHotKeyComponentSet = new Set,
            this.ExchangeRoleCallBack = void 0, this.DragItemPosition = 0, this.CurDragPos = Vector2D_1.Vector2D
            .Create(), this.LastDragPos = Vector2D_1.Vector2D.Create(), this.TempAnchorOffset = Vector2D_1.Vector2D
            .Create(), this.TempPointerPosition = Vector_1.Vector.Create()
    }
    ClearData() {
        this.DragRoleItem = void 0;
        for (const t of this.FormationRoleViewList) t.Reset();
        this.FormationRoleViewList = [], this.CustomShieldHotKeyComponentSet.clear()
    }
}
exports.FormationDragData = FormationDragData;
//# sourceMappingURL=FormationDragController.js.map
