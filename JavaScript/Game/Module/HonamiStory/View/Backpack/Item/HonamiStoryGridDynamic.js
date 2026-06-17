"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.HonamiStoryItemSweepItem = exports.HonamiStoryDragItemFrameItem = exports
    .HonamiStoryItemGridPlacementItem = exports.HonamiStoryItemSellValueItem = exports.HonamiStoryItemSellAllItem =
    exports.HonamiStoryItemLockStateItem = exports.HonamiStorySlotLockStateItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil");
class HonamiStorySlotLockStateItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Rjt = void 0, this.lhm = void 0, this.owe = void 0, this.SPe = void 0, this
            .kpm = !1, this.Dlu = e => {
                "Hide" === e ? this.SetUiActive(!1) : "Show" === e && this.kpm && (this.kpm = !1, this.SPe
                    ?.PlayLevelSequenceByName("Tips_Square"))
            }, this.qpm = e => {
                "EmptyGridUnlock" === e && this.SPe.IsPlayingSequence("Show") && (e = ConfigManager_1
                    .ConfigManager.UiResourceConfig.GetResourcePath("SP_GridIconAdd"), this.SetSpriteByPath(
                        e, this.GetSprite(0), !1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UINiagara]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.Dlu)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.qpm)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.qpm)
    }
    RefreshState(e, t, i) {
        e && (this.RootItem?.SetUIActive(e), i && i !== this.owe && t ? void 0 === this.lhm || this.lhm ? this
            .SPe.IsPlayingSequence("Tips_Square") || this.SPe?.PlayLevelSequenceByName("Tips_Square") : this
            .kpm = !0 : i || this.GetUiNiagara(1)
            ?.SetUIActive(!1), this.owe = i && t), e || !0 !== this.Rjt ? this.RefreshUnlockState(t) : (this
            .GetUiNiagara(1)
            ?.SetUIActive(!1), this.SPe.IsPlayingSequence("Hide") || this.SPe?.PlayLevelSequenceByName(
                "Hide")), this.Rjt = e
    }
    RefreshUnlockState(e = !1) {
        var t;
        void 0 !== this.lhm && !this.lhm && e ? this.SPe.IsPlayingSequence("Show") || this.SPe
            ?.PlayLevelSequenceByName("Show") : (t = e ? "SP_GridIconAdd" : "SP_GridIconLock", t =
                ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), this.SetSpriteByPath(t, this
                    .GetSprite(0), !1)), this.lhm = e
    }
}
exports.HonamiStorySlotLockStateItem = HonamiStorySlotLockStateItem;
class HonamiStoryItemLockStateItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    RefreshMask(e, t, i) {
        var s;
        this.GetSprite(0)
            ?.SetUIActive(e), e && (e = this.RootItem, s = ModelManager_1.ModelManager.HonamiStoryModel, i =
                HonamiStoryDefine_1.HonamiBackpackTypeMap.get(i), s = s.GetBackPackData(i), i = t
            .GetGridWidth(), t = t.GetGridHeight(), i = s.GetCellWidth() * i + (i - 1) * s
                .GetCellHorizontalInterval(), t = s.GetCellHeight() * t + (t - 1) * s.GetCellVerticalInterval(),
                e.SetWidth(i), e.SetHeight(t))
    }
}
exports.HonamiStoryItemLockStateItem = HonamiStoryItemLockStateItem;
class HonamiStoryItemSellAllItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    SetSelected(e) {
        this.GetSprite(0)
            ?.SetUIActive(e)
    }
}
exports.HonamiStoryItemSellAllItem = HonamiStoryItemSellAllItem;
class HonamiStoryItemSellValueItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId,
            e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(e)
            .OutCoinItemId;
        this.SetItemIcon(this.GetTexture(0), e)
    }
    Refresh(e) {
        e = e.GetSellPrice();
        this.GetText(1)
            ?.SetText(HonamiStoryUtil_1.HonamiStoryUtil.GetPriceNumFormat(e))
    }
}
exports.HonamiStoryItemSellValueItem = HonamiStoryItemSellValueItem;
class HonamiStoryItemGridPlacementItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite]
        ]
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        2 !== e && 6 !== e || (this.GetItem(0)
            ?.SetUIActive(2 === e), this.GetSprite(1)
            ?.SetUIActive(6 === e))
    }
}
exports.HonamiStoryItemGridPlacementItem = HonamiStoryItemGridPlacementItem;
class HonamiStoryDragItemFrameItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.SPe.IsPlayingSequence("Loop") || this.SPe.PlayLevelSequenceByName("Loop")
    }
}
exports.HonamiStoryDragItemFrameItem = HonamiStoryDragItemFrameItem;
class HonamiStoryItemSweepItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.ZTm = void 0, this.Dlu = e => {
            this.ZTm?.(e), this.cQm(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.Dlu)
    }
    BindSeqEndCb(e) {
        this.ZTm = e
    }
    SetData(i, s) {
        if (i) {
            var o = ModelManager_1.ModelManager.HonamiStoryModel,
                n = i.GetIsCross(),
                r = i.GetBaseGridWidth(n),
                i = i.GetBaseGridHeight(n);
            let e = 0,
                t = 0;
            t = 3 !== s ? (n = HonamiStoryDefine_1.HonamiBackpackTypeMap.get(s), s = o.GetBackPackData(n), e = s
                .GetCellWidth() * r + (r - 1) * s.GetCellHorizontalInterval(), s.GetCellHeight() * i + (i -
                    1) * s.GetCellVerticalInterval()) : (n = o.GetPlayerBackpackData(), e = n
            .GetCellWidth() * r + (r - 1) * n.GetCellHorizontalInterval(), n.GetCellHeight() * i + (i - 1) *
                n.GetCellVerticalInterval()), this.RootItem?.SetWidth(e), this.RootItem?.SetHeight(t)
        }
    }
    PlaySequenceByNamePurely(e) {
        this.cQm(!0), this.SPe?.PlaySequencePurely(e)
    }
    ClearSequence() {
        this.SPe?.StopCurrentSequence(!1, !0), this.cQm(!1), this.dQm(!1)
    }
    cQm(e) {
        this.GetTexture(0)
            ?.SetUIActive(e), this.GetTexture(1)
            ?.SetUIActive(e)
    }
    dQm(e) {
        this.GetTexture(2)
            ?.SetUIActive(e)
    }
    OnBeforeShow() {
        this.cQm(!1)
    }
    OnBeforeHide() {
        this.cQm(!1)
    }
}
exports.HonamiStoryItemSweepItem = HonamiStoryItemSweepItem;
//# sourceMappingURL=HonamiStoryGridDynamic.js.map
