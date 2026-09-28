"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationSlotBase = void 0;
const Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
SlotExtensionRegistry_1 = require("../../Extension/Slot/SlotExtensionRegistry");
FormationDefine_1 = require("../../FormationDefine");
class FormationSlotBase extends UiPanelBase_1.UiPanelBase
{
    constructor(t, i)
    {
        super();
        this.Position = t;
        this.Provider = i;
        this.OnPointDown = void 0;
        this.OnGamePadDown = void 0;
        this.CanStartDrag = void 0;
        this.OnDragStart = void 0;
        this.OnDragMove = void 0;
        this.OnDragEnd = void 0;
        this.IsDragDisabled = !1;
        this.OnSelectRole = void 0;
        this.ConfigId = void 0;
        this.SkinId = void 0;
        this.PlayerInternal = void 0;
        this.OnlineIndex = void 0;
        this.IsSelfSlot = !1;
        this.IsThirdPartyVisibleInternal = !1;
        this.Extensions = [];
        this._fe = !1;
        this.StartDrag = !1;
        this.HLg = 0;
        this.scC = !1;
        this.OnClickChooseButton = () =>
        {
            this.HLg > FormationDefine_1.FORMATION_DRAG_START_SHOW_TIME_MS || ControllerHolder_1.ControllerHolder.FormationViewDragController.DraggingIndex || this.OnSelectRole?.(this.Position)
        };
        this.GFo = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-OnPointerUp");
            ControllerHolder_1.ControllerHolder.FormationViewDragController.DraggingIndex === this.Position && (ControllerHolder_1.ControllerHolder.FormationViewDragController.DraggingIndex = 0; this._fe = !1; this.EndShowDragItem(); this.jLg())
        };
        this.Ngo = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-OnPointerDown");
            this.HLg = 0;
            this.ConfigId && this.IsSelfSlot && (this.IsDragDisabled || (ControllerHolder_1.ControllerHolder.FormationViewDragController.DraggingIndex ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110; this.LogTag + "-CanDragStart-false") : (ControllerHolder_1.ControllerHolder.FormationViewDragController.DraggingIndex = this.Position; this._fe = !0; this.OnPointDown?.(t; this.ConfigId ?? 0; this.SkinId ?? 0; this.Position))))
        };
        this.vKe = t =>
        {
            t && this.StartDrag && this.OnDragMove?.(t)
        };
        this.GamePadPress = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-GamePadPress");
            this.HLg = 0;
            this.ConfigId && this.IsSelfSlot && (this.IsDragDisabled || (this._fe = !0; this.OnGamePadDown?.(this.RootItem; this.ConfigId ?? 0; this.SkinId ?? 0; this.Position)))
        };
        this.GamePadRelease = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-GamePadRelease");
            this.StartDrag ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-GamePad-DragLogic") : (this.HLg <= FormationDefine_1.FORMATION_DRAG_START_SHOW_TIME_MS && this.OnSelectRole?.(this.Position); this.GamePadUp())
        };
        this.GamePadUp = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-GamePadUp");
            this.ConfigId && (this._fe = !1; this.EndShowDragItem(); this.jLg(t))
        };
        this.rAt = (t, i) =>
        {
            this.StartDrag && t && !Info_1.Info.IsInGamepad() && this.MouseCancelDrag()
        }
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey; this.rAt)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey; this.rAt)
    }
    OnBeforeDestroy()
    {
        SlotExtensionRegistry_1.SlotExtensionRegistry.DetachAll(this.Extensions);
        this.Extensions = []
    }
    BindOnSelectRole(t)
    {
        this.OnSelectRole = t
    }
    GetConfigId()
    {
        return this.ConfigId
    }
    GetPlayer()
    {
        return this.PlayerInternal
    }
    GetPlayerId()
    {
        return this.PlayerInternal ?? 0
    }
    GetOnlineIndex()
    {
        return this.OnlineIndex
    }
    BindDragCallbacks(t)
    {
        t.OnPointerCancelCallBack.Bind(this.GFo), t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerDownCallBack.Bind(this.Ngo), t.OnPointerDragCallBack.Bind(this.vKe)
    }
    MouseCancelDrag()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-MouseCancelDrag");
        this.ConfigId && (ControllerHolder_1.ControllerHolder.FormationViewDragController.DraggingIndex = 0; this._fe = !1; this.EndShowDragItem(); this.jLg(!0))
    }
    OnTick(t)
    {
        this._fe && (this.HLg += t; this.HLg > FormationDefine_1.FORMATION_DRAG_START_MOVE_TIME_MS ? this.$Lg() : this.HLg > FormationDefine_1.FORMATION_DRAG_START_SHOW_TIME_MS && this.WLg())
    }
    WLg()
    {
        this.scC || (ControllerHolder_1.ControllerHolder.FormationViewDragController.SetCustomShield(!1); this.scC = !0);
        this.OnDragShowProgress((this.HLg - FormationDefine_1.FORMATION_DRAG_START_SHOW_TIME_MS) / (FormationDefine_1.FORMATION_DRAG_START_MOVE_TIME_MS - FormationDefine_1.FORMATION_DRAG_START_SHOW_TIME_MS))
    }
    EndShowDragItem()
    {
        this.scC && (ControllerHolder_1.ControllerHolder.FormationViewDragController.SetCustomShield(!0); this.scC = !1);
        this.OnDragShowEnd()
    }
    $Lg()
    {
        this.StartDrag || this.CanStartDrag && !this.CanStartDrag() || (this.StartDrag = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-StartMove"), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeStartMove(this.Extensions); this.EndShowDragItem(); this.OnDragStart?.(); this.OnEnterMoveState())
    }
    jLg(t)
    {
        this.ConfigId && this.StartDrag && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110; this.LogTag + "-StopMove"); this.StartDrag = !1; this.OnExitMoveState(), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeStopMove(this.Extensions); this.OnDragEnd?.(t))
    }
    OnEnterMoveState()
    {}
    OnExitMoveState()
    {}
    RefreshName(t)
    {
        var i = this.GetNameText();
        i && ("" === t ? i.SetUIActive(!1) : (i.SetUIActive(!0); i.SetText(t)))
    }
    RefreshLevel(t)
    {
        this.GetLevelArtText()?.SetText(t.toString())
    }
    RefreshPing(t)
    {
        let i = void 0;
        switch (t)
        {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                i = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                i = "SP_SignalPoor"
        }
        var e;
        t = this.GetPingSprite();
        i ? (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i); this.SetSpriteByPath(e, t, !1); t.SetUIActive(!0)) : t.SetUIActive(!1)
    }
    Reset()
    {
        this.OnSelectRole = void 0;
        this.ResetRole()
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        return SlotExtensionRegistry_1.SlotExtensionRegistry.QueryGuideItem(this.Extensions, t)
    }
    GetPanelRoleItemOwner()
    {
        return this.GetRoleItemOwner()
    }
    GetProvider()
    {
        return this.Provider
    }
}
exports.FormationSlotBase = FormationSlotBase;
//# sourceMappingURL=FormationSlotBase.js.map
